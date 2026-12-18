import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Bell, Search, FileText, RefreshCw } from "lucide-react";
import { PageBanner } from "@/components/page-banner";
import { SubtextBar } from "@/components/subtext-bar";
import { MediaSplit } from "@/components/media-split";
import { CoreServices } from "@/components/offerings";
import { SectionHeading } from "@/components/section";
import { CtaBanner } from "@/components/cta";
import { LeadForm } from "@/components/lead-form";
import type { ServiceOffering } from "@/lib/types";
import { pageName } from "@/lib/page-names";

export const metadata: Metadata = {
  title: pageName("/compliance", "Compliance Solutions"),
  description:
    "Pass audits and stay compliant every month: HIPAA, SOC 2, ISO 27001, PCI DSS, NIST and CMMC, plus alerts when the rules change.",
};

const heroImage =
  "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=80";

const features = [
  "Reduce risk and close compliance gaps",
  "Build the documentation auditors require",
  "Put in place the security controls each standard asks for",
  "Prepare for certification without expensive consultants",
  "Get an alert when a rule changes, so nothing slips through",
  "Stay compliant all year, not just at audit time",
];

const compliancePrograms: ServiceOffering[] = [
  {
    title: "HIPAA Readiness",
    description: "Protect patient data and improve healthcare information security.",
    bullets: [
      "Risk analysis and gap assessment",
      "Privacy and security policy development",
      "Technical safeguards implementation",
    ],
  },
  {
    title: "SOC 2 Readiness",
    description: "Show large customers your security is real.",
    bullets: [
      "Gap check against the SOC 2 criteria",
      "Control design and implementation",
      "Evidence collection and audit prep",
    ],
  },
  {
    title: "ISO 27001",
    description: "Build an information security system (ISMS) that earns certification.",
    bullets: [
      "ISMS design and documentation",
      "Risk treatment planning",
      "Internal audit readiness",
    ],
  },
  {
    title: "PCI DSS Readiness",
    description: "Protect payment card data and secure your payment environment.",
    bullets: [
      "Find which systems handle card data",
      "Control gap assessment",
      "Fixes and help preparing for the assessor (QSA)",
    ],
  },
  {
    title: "NIST Cybersecurity Framework",
    description: "A security program built on a proven standard.",
    bullets: [
      "Where you stand today",
      "The core security controls put in place",
      "A plan to keep improving",
    ],
  },
  {
    title: "CMMC Readiness",
    description: "Prepare for DoD cybersecurity requirements for defense contractors.",
    bullets: [
      "CMMC level scoping and gap analysis",
      "Required practices put in place",
      "Ready for the official assessor (C3PAO)",
    ],
  },
];

const automationServices = [
  {
    icon: Bell,
    name: "Regulation alerts",
    desc: "We watch the regulators that matter to you around the clock and alert you the moment a change affects your business, with a plain-English summary and risk rating.",
    href: "/landing/ai-compliance",
    cta: "Learn more",
  },
  {
    icon: Search,
    name: "Security Assessments",
    desc: "A full review of your systems and operations, with a risk summary, the gaps we found and a plan to fix them in order.",
    href: "/landing/security-assessments",
    cta: "Learn more",
  },
  {
    icon: FileText,
    name: "Policy & Documentation",
    desc: "We write the policies and procedures your standard requires and help put them into practice, ready for the auditor.",
    href: "/landing/policy-documentation",
    cta: "Learn more",
  },
  {
    icon: RefreshCw,
    name: "Ongoing Compliance Support",
    desc: "Monitoring, security improvements and document updates every month, so you stay compliant after the audit.",
    href: "/landing/ongoing-compliance-support",
    cta: "Learn more",
  },
];

const steps = [
  {
    n: "01",
    title: "Review",
    body: "We review your environment, systems, policies, and operations.",
    delivers: ["Risk summary", "Gap analysis", "Recommended roadmap"],
  },
  {
    n: "02",
    title: "Fix",
    body: "We put the required controls, documents and technical fixes in place.",
    delivers: ["MFA & identity management", "Access controls & logging", "Encryption & backups"],
  },
  {
    n: "03",
    title: "Check before the audit",
    body: "Before the audit, we check you are ready and close the last gaps.",
    delivers: ["Pre-audit checklist", "Evidence package", "Gap closure plan"],
  },
  {
    n: "04",
    title: "Keep it up every month",
    body: "Compliance doesn't stop after the audit. We keep it up and improve it over time.",
    delivers: ["Monthly monitoring", "Policy updates", "Quarterly reviews"],
  },
];

const faqs = [
  {
    q: "Can you certify our compliance?",
    a: "No. Certification is performed by authorized auditors, assessors, or certification bodies. We help organizations prepare for those processes.",
  },
  {
    q: "How long does compliance readiness take?",
    a: "It depends on your size, how complex your systems are and where you start. Most projects make major progress within 30 to 90 days.",
  },
  {
    q: "Do we need expensive compliance software?",
    a: "Not always. Many organizations achieve significant improvements using existing technology combined with process improvements.",
  },
  {
    q: "Can you help after certification?",
    a: "Yes. We provide ongoing monitoring, security improvements, documentation maintenance, and compliance support services.",
  },
];

const formFields = [
  { name: "first_name",  label: "First Name",                        required: true },
  { name: "last_name",   label: "Last Name",                         required: true },
  { name: "email",       label: "Work Email",                        type: "email" as const, required: true },
  { name: "company",     label: "Company Name",                      required: true },
  { name: "framework",   label: "Target framework (HIPAA, SOC 2, etc.)", type: "text" as const },
  { name: "challenge",   label: "What is your biggest compliance challenge?", type: "textarea" as const, full: true },
];

export default function CompliancePage() {
  return (
    <>
      <PageBanner
        icon="Shield"
        title={pageName("/compliance", "Compliance Solutions")}
        tagline="Get ready for HIPAA, SOC 2, ISO 27001, PCI DSS, NIST or CMMC, then stay compliant with one monthly plan."
        breadcrumbs={[{ label: "Compliance" }]}
        cta={{ label: "Book a free review", href: "#contact", icon: <ArrowRight className="h-4 w-4" /> }}
      />

      <SubtextBar>
        Whether you handle patient data, take card payments, keep customer records or are bidding
        for large contracts, we put the security controls, policies and documents in place to pass
        audits, and keep them current every month.
      </SubtextBar>

      <MediaSplit image={heroImage} alt="Compliance and audit readiness" priority>
        <p className="eyebrow">Why it matters</p>
        <h2 className="mt-3 text-balance text-3xl sm:text-4xl">
          Compliance wins you business
        </h2>
        <div className="mt-4 space-y-4 leading-relaxed text-ink-600">
          <p>
            Businesses that take compliance seriously win faster. Customers trust them more,
            large buyers sign sooner and regulators treat them better. Most businesses know
            they need to improve; they just don&apos;t know where to start or how to do it
            without breaking the budget.
          </p>
          <p>
            We bring your technology, processes and documents into line, without needless
            complexity or expensive software.
          </p>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm font-medium text-ink-800">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              {f}
            </li>
          ))}
        </ul>
        <Link href="#contact" className="btn-primary mt-8">
          Schedule Free Assessment <ArrowRight className="h-4 w-4" />
        </Link>
      </MediaSplit>

      {/* ── Compliance Programs ── */}
      <CoreServices
        items={compliancePrograms}
        eyebrow="Compliance solutions"
        title="Pick your standard"
        action={
          <Link href="#contact" className="btn-primary">
            Book a free review
          </Link>
        }
      />

      {/* ── Compliance Automation ── */}
      <section className="container section">
        <SectionHeading
          eyebrow="Compliance automation"
          title="Stay compliant every month"
          description="Compliance doesn't end at the audit. These services keep you compliant with alerts, monitoring and up-to-date documents."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {automationServices.map((s) => (
            <div key={s.name} className="rounded-2xl border border-ink-200 bg-white p-8">
              <s.icon className="h-8 w-8 text-accent-700" />
              <h3 className="mt-4 text-xl font-semibold text-ink-900">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.desc}</p>
              <Link
                href={s.href}
                className="mt-5 flex items-center gap-1 text-sm font-semibold text-accent-700 hover:text-accent-800"
              >
                {s.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── Our Approach ── */}
      <section className="bg-ink-50 section">
        <div className="container">
          <SectionHeading
            eyebrow="Our approach"
            title="Four steps to passing, and staying compliant"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-ink-200 bg-white p-8">
                <span className="font-display text-4xl font-bold text-accent-700">{s.n}</span>
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{s.body}</p>
                <div className="mt-5 border-t border-ink-100 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">Delivers</p>
                  <ul className="mt-2 space-y-1.5">
                    {s.delivers.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-sm text-ink-600">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-600" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="container section">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <SectionHeading
            eyebrow="FAQ"
            title="Common questions"
            description="Compliance is complex. Here are the questions we hear most often."
          />
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-xl border border-ink-200 bg-white p-6">
                <p className="font-semibold text-ink-900">{f.q}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Assessment Form ── */}
      <section id="contact" className="bg-ink-50 section">
        <div className="container">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Free assessment"
                title="Book your free compliance review"
                description="See your risks, find your gaps and get a practical plan, whether you are just starting or preparing for a major audit."
              />
              <ul className="mt-10 space-y-4">
                {[
                  "Risk summary and gap analysis delivered",
                  "Framework-specific recommendations",
                  "Practical roadmap — not a sales pitch",
                  "No obligation. No pressure.",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-ink-700">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-accent-700" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-10 rounded-xl border border-accent-200 bg-accent-50 p-6">
                <p className="text-sm font-semibold text-ink-900">Need automated regulatory monitoring?</p>
                <p className="mt-1 text-sm text-ink-600">
                  See our{" "}
                  <Link href="/landing/ai-compliance" className="text-accent-700 underline">
                    Regulation alerts
                  </Link>{" "}
                  — real-time alerts when regulations change.
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-ink-200 bg-white p-10 shadow-lift lg:sticky lg:top-8">
              <h3 className="text-2xl font-semibold text-ink-900">Book a free review</h3>
              <p className="mt-1 text-sm text-ink-500">We respond within 1 business day.</p>
              <div className="mt-6">
                <LeadForm
                  formKey="compliance-assessment"
                  fields={formFields}
                  submitLabel="Schedule My Free Assessment"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
