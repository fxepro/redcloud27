import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/section";
import { IndustryCard, PostCard } from "@/components/cards";
import { CtaBanner } from "@/components/cta";
import { Reviews } from "@/components/reviews";
import { Icon } from "@/components/icon";
import { getIndustries, getPosts } from "@/lib/api";
import { reviews, reviewSummary } from "@/lib/reviews";
import { plans } from "@/lib/plans";
import { CampaignHero } from "@/components/decorative";
import { StepGrid } from "@/components/step-grid";

/** Illustration only: the kind of work agents do on a plan. No real customer data. */
const agentDay = [
  { icon: "Globe", text: "Website checked, backed up and updated" },
  { icon: "Phone", text: "After-hours calls answered and booked" },
  { icon: "ShieldCheck", text: "Laptops and email scanned for threats" },
  { icon: "Cloud", text: "Cloud cost spike flagged before the bill" },
  { icon: "BadgeCheck", text: "Compliance evidence collected" },
];

const steps = [
  { n: "01", title: "Pick a plan", body: "Choose what you want taken care of: your website, calls, security, cloud, AI or compliance." },
  { n: "02", title: "Connect your tools", body: "Give secure, limited access to the systems the plan covers. You do this once." },
  { n: "03", title: "The daily work gets done", body: "Our systems check, answer, fix and report around the clock, using only the access you gave." },
  { n: "04", title: "People stay accountable", body: "Our engineers review the work, approve anything important and send you a report every month." },
];

const safeguards = [
  { title: "Limited, secure access", body: "We reach only the tools your plan needs, and you can switch any connection off." },
  { title: "Nothing important without a person", body: "Emails to your customers, changes to your systems and anything you'd want to know about wait for approval." },
  { title: "Everything on record", body: "Every action is logged, and you see what was done in your monthly report." },
];

const projects = [
  { icon: "Code2", title: "Software built for how you work", href: "/services/custom-software-development" },
  { icon: "Settings", title: "Business systems (ERP)", href: "/services/erp-implementation" },
  { icon: "RefreshCw", title: "Replace outdated systems", href: "/landing/legacy" },
  { icon: "Cpu", title: "Custom AI", href: "/ai-development" },
  { icon: "Rocket", title: "Launch a startup product", href: "/landing/startup-mvp" },
  { icon: "ClipboardList", title: "Project management", href: "/services/project-management" },
];

export default async function HomePage() {
  const [industries, posts] = await Promise.all([getIndustries(), getPosts()]);

  return (
    <>
      {/* Hero */}
      <CampaignHero gradient="mist" orbPreset="site-home">
        <div className="container relative grid items-center gap-14 py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <p className="eyebrow">Technology that runs your business</p>
            <h1 className="mt-5 text-5xl leading-[1.1] sm:text-6xl lg:text-7xl">
              Pick a plan.<br />
              We run it.<br />
              <span className="text-brand-600">You run your business.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600">
              Monthly plans that keep your website, phones, security, cloud, AI and compliance
              working every day. Our systems do the daily work; our engineers check it and stay
              accountable. Need something built? We still deliver projects.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="#plans" className="btn-primary">
                See the plans <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/appointment" className="btn-ghost">
                Book a call
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                {["bg-brand-600", "bg-accent-500", "bg-accent-800", "bg-accent-300"].map((c, i) => (
                  <span key={i} className={`h-9 w-9 rounded-full ${c} ring-2 ring-cream`} />
                ))}
              </div>
              <p className="text-sm font-medium text-ink-600">
                250+ active installations across 12 industries
              </p>
            </div>
          </div>

          {/* Right: what agents do on a plan (illustration) */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-ink-200/70 bg-white/70 p-8 shadow-lift backdrop-blur">
              <p className="eyebrow">A day on your plans</p>
              <ul className="mt-6 space-y-4">
                {agentDay.map((a) => (
                  <li key={a.text} className="flex items-center gap-4 border-b border-ink-100 pb-4 last:border-0 last:pb-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700 ring-1 ring-accent-100">
                      <Icon name={a.icon} className="h-5 w-5" />
                    </span>
                    <span className="flex-1 text-sm font-medium text-ink-800">{a.text}</span>
                    <Check className="h-5 w-5 shrink-0 text-emerald-600" />
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-ink-400">Example of the daily work. Your report shows your own.</p>
            </div>
          </div>
        </div>
      </CampaignHero>

      {/* Partner strip */}
      {(() => {
        const partners = [
          { name: "Google Cloud", file: "google-cloud.svg" },
          { name: "AWS",          file: "aws.svg" },
          { name: "Azure",        file: "azure.svg" },
          { name: "Oracle",       file: "oracle.svg" },
          { name: "OpenAI",       file: "openai.svg" },
          { name: "Anthropic",    file: "anthropic.svg" },
          { name: "NVIDIA",       file: "nvidia.svg" },
          { name: "Salesforce",   file: "salesforce.svg" },
          { name: "Cloudflare",   file: "cloudflare.svg" },
          { name: "Stripe",       file: "stripe.svg" },
        ];
        return (
          <section className="border-y border-ink-100 bg-white">
            <div className="container py-10">
              <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.18em] text-ink-400">
                We work with
              </p>
              <div className="grid grid-cols-2 items-center gap-10 md:grid-cols-5 lg:grid-cols-10">
                {partners.map(({ name, file }) => (
                  <div key={name} className="flex items-center justify-center">
                    <Image
                      src={`/logos/${file}`}
                      alt={name}
                      width={120}
                      height={32}
                      className="h-8 w-auto object-contain grayscale opacity-[0.65] transition-all duration-200 hover:brightness-[0.15] hover:opacity-100"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })()}

      {/* Plans */}
      <section id="plans" className="container scroll-mt-24 py-24">
        <SectionHeading
          eyebrow="Monthly plans"
          title="Switch on the help you need"
          description="Each plan runs every day without you chasing anyone. Start with one and add more to the same account as you grow."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="group flex flex-col rounded-2xl border border-ink-200 bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-lift"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lift">
                <Icon name={p.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl">{p.name}</h3>
              <p className="mt-1 text-sm text-ink-500">{p.forWho}</p>
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-accent-700">Every month</p>
              <ul className="mt-3 grid flex-1 grid-cols-1 gap-2 text-sm text-ink-700 sm:grid-cols-2">
                {p.monthly.map((m) => (
                  <li key={m} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    {m}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                See what&apos;s included <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-accent-950">
        <div className="container py-24">
          <SectionHeading
            eyebrow="How it works"
            title="Set up once. Taken care of every day."
            description="You choose what to hand over. The routine work runs automatically; people stay responsible for it."
            light
          />
          <StepGrid steps={steps} tone="navy" className="mt-14" />
        </div>
      </section>

      {/* Agents + people */}
      <section className="bg-mist-100 py-24">
        <div className="container grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Safe hands"
              title="Automated work. People in charge."
              description="Everything runs inside the limits you agree, and our engineers answer for the result."
            />
          </div>
          <div className="grid gap-5 lg:col-span-7">
            {safeguards.map((s) => (
              <div key={s.title} className="rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
                <h3 className="text-lg">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="container py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Projects"
              title="Need something built? We still build it."
              description="Custom software, business systems and new products, delivered by our engineers. When it's live, it moves onto a plan so it keeps running."
            />
            <Link href="/quote" className="btn-primary mt-8">
              Get a Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {projects.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="group flex items-center gap-4 rounded-2xl border border-ink-200 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 text-accent-700 ring-1 ring-accent-100">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <span className="flex-1 font-semibold text-ink-900 group-hover:text-brand-700">{p.title}</span>
                <ArrowRight className="h-4 w-4 text-ink-400 transition group-hover:translate-x-1 group-hover:text-brand-600" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="border-t border-ink-100">
        <div className="container py-24">
          <SectionHeading
            eyebrow="Industries"
            title="Plans that fit your industry"
            description="The same plans, set up for the systems, rules and customers in your sector."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((i) => (
              <IndustryCard key={i.slug} industry={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Reviews (manual — auto-hides until reviews are added) */}
      <Reviews reviews={reviews} summary={reviewSummary} />

      {/* Blog */}
      <section className="container py-24">
        <div className="flex items-end justify-between gap-4">
          <SectionHeading eyebrow="Insights" title="From the blog" />
          <Link href="/blog" className="hidden shrink-0 items-center gap-1 font-semibold text-brand-700 sm:flex">
            All posts <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
