import type { ServiceOffering } from "./types";

export interface ComplianceProgram {
  slug: string;
  icon: string;
  title: string;
  tagline: string;
  subtext: string;
  heroImage: string;
  whoWeHelp: string;
  challenges: string[];
  services: ServiceOffering[];
  benefits: string[];
  ctaLabel: string;
}

export const compliancePrograms: ComplianceProgram[] = [
  {
    slug: "hipaa",
    icon: "HeartPulse",
    title: "HIPAA Readiness",
    tagline: "Protect patient data, reduce risk and be ready when the auditor calls.",
    subtext:
      "For healthcare providers, clinics, telehealth, medical billing and health-tech companies: we put the technical and day-to-day safeguards HIPAA expects in place.",
    heroImage:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    whoWeHelp:
      "Healthcare organizations are under growing pressure to protect patient information as the rules keep changing. We help you close the gaps before an audit or a breach forces your hand.",
    challenges: [
      "Unsecured email communications",
      "Weak access controls and missing MFA",
      "Missing or incomplete audit logs",
      "Inadequate backup and disaster recovery",
      "Unvetted vendor and Business Associate agreements",
      "Lack of documented policies and procedures",
    ],
    services: [
      {
        title: "Find your HIPAA gaps",
        description:
          "Identify where your organization falls short of HIPAA requirements.",
        bullets: [
          "Evaluate technical, administrative, and physical safeguards",
          "Prioritized findings and remediation roadmap",
          "Benchmarked against OCR audit protocol",
        ],
      },
      {
        title: "Security risk analysis",
        description: "A full assessment of risks to patient data — required by the HIPAA Security Rule.",
        bullets: [
          "Identify, assess, and document vulnerabilities",
          "Probability and impact scoring",
          "Practical risk management plan",
        ],
      },
      {
        title: "Secure, HIPAA-compliant email",
        description: "Secure email and messaging that protects every patient communication.",
        bullets: [
          "Encrypted email platform setup",
          "BAA-ready vendor selection",
          "Staff training on secure messaging",
        ],
      },
      {
        title: "Access control and sign-in checks (MFA)",
        description: "Limit access to patient data based on role and need.",
        bullets: [
          "Role-based access controls (RBAC)",
          "Multi-factor authentication deployment",
          "Privileged access reviews",
        ],
      },
      {
        title: "Encryption and data protection",
        description: "Protect patient data at rest and in transit across every system.",
        bullets: [
          "Full-disk and database encryption",
          "Secure data transmission protocols",
          "Key management good practice",
        ],
      },
      {
        title: "Activity logs and monitoring",
        description: "Detect unauthorized access and policy violations before they escalate.",
        bullets: [
          "SIEM and log aggregation setup",
          "Real-time alerts on suspicious activity",
          "Audit trail ready for OCR investigations",
        ],
      },
      {
        title: "Vendor checks",
        description: "Ensure your Business Associates meet HIPAA requirements.",
        bullets: [
          "BAA review and execution",
          "Vendor security questionnaires",
          "Third-party risk scoring",
        ],
      },
      {
        title: "Policies and documents",
        description: "Develop the policies and procedures HIPAA demands.",
        bullets: [
          "Privacy, security, and breach notification policies",
          "Staff training materials and sign-off tracking",
          "Incident response plan",
        ],
      },
    ],
    benefits: [
      "Patient data protected across every system",
      "Less risk of fines and disruption",
      "More confidence when auditors (OCR) review you",
      "Patients who trust you and stay",
    ],
    ctaLabel: "Book a HIPAA review",
  },
  {
    slug: "soc2",
    icon: "BadgeCheck",
    title: "SOC 2 Readiness",
    tagline: "Show large customers your security is real, and close deals faster.",
    subtext:
      "For software, cloud and technology companies: we get you ready for a SOC 2 Type I or Type II audit, so the audit is a formality, not a fire drill.",
    heroImage:
      "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=1200&q=80",
    whoWeHelp:
      "More and more large buyers ask for a SOC 2 report before they sign. We help you put the controls in place, collect the evidence to pass, and keep it up every month.",
    challenges: [
      "No formal security policies or control documentation",
      "Inadequate access management and offboarding",
      "Missing vendor risk management processes",
      "Lack of incident response and change management plans",
      "Inconsistent logging and monitoring",
      "No continuous compliance monitoring in place",
    ],
    services: [
      {
        title: "Readiness check",
        description: "Evaluate your current controls against SOC 2 Trust Service Criteria.",
        bullets: [
          "Gap analysis across all five Trust Service Categories",
          "Control mapping and remediation roadmap",
          "Realistic timeline to audit-ready",
        ],
      },
      {
        title: "Policies written for you",
        description: "Build the documented policies auditors expect to see.",
        bullets: [
          "Information security and acceptable use policies",
          "Change management and SDLC procedures",
          "Incident response and business continuity plans",
        ],
      },
      {
        title: "Who can access what",
        description: "Enforce least-privilege access across your entire stack.",
        bullets: [
          "Access provisioning and de-provisioning workflows",
          "MFA and SSO enforcement",
          "Quarterly access reviews",
        ],
      },
      {
        title: "Vendor checks",
        description: "Track and assess third-party risk systematically.",
        bullets: [
          "Vendor inventory and criticality tiers",
          "Security questionnaires and contract reviews",
          "Ongoing vendor risk monitoring",
        ],
      },
      {
        title: "Activity logs and monitoring",
        description: "Create the evidence trail auditors need.",
        bullets: [
          "SIEM setup and log retention policies",
          "Alerting on security-relevant events",
          "Evidence collection automation",
        ],
      },
      {
        title: "Audit coordination",
        description: "Manage the auditor relationship and evidence submission.",
        bullets: [
          "Auditor liaison and scheduling",
          "Evidence package preparation",
          "Management response to findings",
        ],
      },
    ],
    benefits: [
      "A SOC 2 Type I or Type II report in hand",
      "Large deals no longer stuck in security review",
      "Security controls that run the same way every time",
      "Compliance kept up all year, not just at audit time",
    ],
    ctaLabel: "Book a SOC 2 review",
  },
  {
    slug: "iso27001",
    icon: "Globe",
    title: "ISO 27001",
    tagline: "An information security system that grows with you and earns certification.",
    subtext:
      "We design and set up your Information Security Management System (ISMS) to the ISO 27001 standard, from deciding what's covered to the certification audit.",
    heroImage:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
    whoWeHelp:
      "ISO 27001 is the worldwide standard for information security. Whether you want certification to win international contracts or to strengthen your own security, we build your ISMS the right way from the start.",
    challenges: [
      "No formal ISMS or risk treatment process",
      "Undocumented assets and data flows",
      "Inconsistent security controls across teams",
      "No internal audit program",
      "Leadership buy-in without a clear business case",
      "Scope uncertainty before certification",
    ],
    services: [
      {
        title: "Scope and gap check for your ISMS",
        description: "Define the boundaries of your ISMS and identify what needs to be built.",
        bullets: [
          "Asset inventory and data flow mapping",
          "Gap analysis against Annex A controls",
          "Implementation roadmap and resourcing plan",
        ],
      },
      {
        title: "Risks found and fixed",
        description: "Identify information security risks and select appropriate controls.",
        bullets: [
          "ISO 27001-aligned risk methodology",
          "Risk register development",
          "Risk treatment plan and Statement of Applicability",
        ],
      },
      {
        title: "Policies and controls put in place",
        description: "Build the documentation and controls your ISMS requires.",
        bullets: [
          "Core ISMS policies and procedures",
          "Annex A control implementation",
          "Evidence-collection workflows",
        ],
      },
      {
        title: "Internal audits",
        description: "Prepare your team to self-assess and continuously improve.",
        bullets: [
          "Internal audit schedule and methodology",
          "Audit checklist and report templates",
          "Corrective action tracking",
        ],
      },
      {
        title: "Management reviews",
        description: "Facilitate leadership engagement required by the standard.",
        bullets: [
          "Management review agenda and inputs",
          "KPI reporting for security performance",
          "Continual improvement planning",
        ],
      },
      {
        title: "Help through the certification audit",
        description: "Guide you through Stage 1 and Stage 2 certification audits.",
        bullets: [
          "Auditor liaison and document submission",
          "Nonconformity response management",
          "Post-certification surveillance planning",
        ],
      },
    ],
    benefits: [
      "A security certification recognised worldwide",
      "Risk managed the same way across the business",
      "An edge when bidding for international work",
      "A base for improving security every year",
    ],
    ctaLabel: "Book an ISO 27001 review",
  },
  {
    slug: "pci-dss",
    icon: "CreditCard",
    title: "PCI DSS Readiness",
    tagline: "Take card payments safely, with fewer systems to protect.",
    subtext:
      "For merchants, payment processors and service providers: we help you become PCI DSS compliant and stay that way, with fewer systems in scope, stronger controls and help preparing for the assessor (QSA).",
    heroImage:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    whoWeHelp:
      "Any business that stores, processes or sends card data must meet PCI DSS. We help you work out which systems handle card data, put the required controls in place and get through the assessment.",
    challenges: [
      "Unclear cardholder data environment (CDE) scope",
      "Unencrypted storage or transmission of card data",
      "Weak network segmentation",
      "Missing vulnerability management processes",
      "Inadequate access controls and monitoring",
      "Incomplete incident response for card data breaches",
    ],
    services: [
      {
        title: "Find which systems handle card data",
        description: "Define your cardholder data environment and identify control gaps.",
        bullets: [
          "Data flow mapping for card data",
          "Scope reduction strategies",
          "Gap analysis against PCI DSS v4.0",
        ],
      },
      {
        title: "Card systems kept separate",
        description: "Isolate the CDE to reduce compliance burden and attack surface.",
        bullets: [
          "Firewall rule review and hardening",
          "Segmentation testing methodology",
          "Network topology documentation",
        ],
      },
      {
        title: "Card data encrypted or replaced with tokens",
        description: "Protect card data at rest and in transit.",
        bullets: [
          "Point-to-point encryption (P2PE) guidance",
          "Tokenization implementation",
          "Key management procedures",
        ],
      },
      {
        title: "Weak spots found and fixed",
        description: "Identify and remediate vulnerabilities before attackers do.",
        bullets: [
          "Quarterly internal and external scans",
          "Annual penetration testing",
          "Patch management policy",
        ],
      },
      {
        title: "Access control and monitoring",
        description: "Restrict and track access to cardholder data.",
        bullets: [
          "Least-privilege access controls",
          "MFA for all CDE access",
          "Log monitoring and alerting",
        ],
      },
      {
        title: "Ready for the questionnaire (SAQ) or assessor (QSA)",
        description: "Prepare documentation and evidence for your annual assessment.",
        bullets: [
          "SAQ selection and completion",
          "Evidence package preparation",
          "QSA liaison and audit support",
        ],
      },
    ],
    benefits: [
      "Confirmed PCI DSS compliance",
      "Fewer systems in scope and less compliance work",
      "Lower risk of card data breaches and fines",
      "More trust from card brands and banks",
    ],
    ctaLabel: "Book a PCI DSS review",
  },
  {
    slug: "nist",
    icon: "Lock",
    title: "NIST Framework",
    tagline: "A security program built on a proven standard, so you recover fast when something goes wrong.",
    subtext:
      "We help you adopt the NIST Cybersecurity Framework (CSF) and NIST SP 800-53 controls, building a security program around your real risks.",
    heroImage:
      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1200&q=80",
    whoWeHelp:
      "The NIST framework is used by federal contractors, critical infrastructure and businesses that want a clear way to manage cyber risk. We turn the framework into practical security controls your team can run.",
    challenges: [
      "No formal cybersecurity risk management process",
      "Disconnected security tools without a governing framework",
      "Gaps in asset visibility and inventory",
      "Reactive security — responding to incidents, not preventing them",
      "Hard to show customers and partners how strong your security is",
      "Preparing for FedRAMP or CMMC without a NIST foundation",
    ],
    services: [
      {
        title: "Where you stand today",
        description: "Measure your current security against the NIST CSF core functions.",
        bullets: [
          "A score for each area: Identify, Protect, Detect, Respond, Recover",
          "Heat map of gaps and priorities",
          "Target state definition",
        ],
      },
      {
        title: "Managing risk",
        description: "Build a structured, repeatable approach to managing cyber risk.",
        bullets: [
          "Risk register and risk tolerance definition",
          "Control selection from NIST SP 800-53",
          "Risk treatment and acceptance workflows",
        ],
      },
      {
        title: "A list of every system and device",
        description: "Know what you have before you can protect it.",
        bullets: [
          "Hardware and software asset inventory",
          "Data classification program",
          "Shadow IT discovery",
        ],
      },
      {
        title: "Spot and respond to attacks",
        description: "Build the monitoring and response capabilities the framework requires.",
        bullets: [
          "SIEM and threat detection setup",
          "Incident response plan and playbooks",
          "Tabletop exercises and IR drills",
        ],
      },
      {
        title: "Recovery planning",
        description: "Ensure your organization can recover from cyber events quickly.",
        bullets: [
          "Business continuity and DR planning",
          "Backup and recovery testing",
          "Recovery time and point objectives",
        ],
      },
      {
        title: "Plan and progress reports",
        description: "Show leadership, customers and partners how security is improving.",
        bullets: [
          "Executive dashboard and KPI reporting",
          "Annual framework review cadence",
          "Board-level cybersecurity briefings",
        ],
      },
    ],
    benefits: [
      "A clear security program based on your risks",
      "A full view of where you could be attacked",
      "Faster, calmer response when something happens",
      "Ready for FedRAMP, CMMC and other frameworks built on NIST",
    ],
    ctaLabel: "Book a NIST review",
  },
  {
    slug: "cmmc",
    icon: "Building2",
    title: "CMMC Readiness",
    tagline: "Meet Department of Defense security rules and keep winning defense contracts.",
    subtext:
      "For defense contractors, subcontractors and suppliers: we prepare you for CMMC 2.0 certification, protecting Controlled Unclassified Information (CUI) so you qualify for DoD contracts.",
    heroImage:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
    whoWeHelp:
      "CMMC 2.0 is now written into defense contracts at every level of the supply chain. If you handle CUI or want DoD work, we help you reach the right CMMC level and keep it.",
    challenges: [
      "Unclear scope — what is CUI and where does it live?",
      "Gaps in NIST SP 800-171 implementation",
      "No System Security Plan (SSP) or Plan of Action & Milestones (POA&M)",
      "Inadequate access controls for CUI systems",
      "Subcontractor and supply chain risk exposure",
      "Uncertainty around C3PAO assessment process",
    ],
    services: [
      {
        title: "Find where CUI lives",
        description: "Identify where CUI flows in your organization and define your assessment boundary.",
        bullets: [
          "CUI inventory and data flow mapping",
          "Enclave design to reduce scope",
          "CUI marking and handling procedures",
        ],
      },
      {
        title: "NIST SP 800-171 gap check",
        description: "Evaluate your current controls against all 110 NIST 800-171 practices.",
        bullets: [
          "Control-by-control assessment",
          "SPRS score calculation",
          "Prioritized remediation roadmap",
        ],
      },
      {
        title: "Security plan (SSP) and fix-it plan (POA&M)",
        description: "Build the core documentation CMMC assessors require.",
        bullets: [
          "System Security Plan (SSP) authoring",
          "Plan of Action & Milestones (POA&M)",
          "Supporting artifacts and evidence library",
        ],
      },
      {
        title: "Security controls put in place",
        description: "Implement the security controls required by your CMMC level.",
        bullets: [
          "Access control and MFA enforcement",
          "Endpoint detection and response (EDR)",
          "Audit logging and SIEM for CUI systems",
        ],
      },
      {
        title: "Supplier risk",
        description: "Extend CMMC requirements to your subcontractors and suppliers.",
        bullets: [
          "Subcontractor CUI flow assessment",
          "Contractual flow-down requirements",
          "Supplier security questionnaires",
        ],
      },
      {
        title: "Ready for the official assessor (C3PAO)",
        description: "Prepare your team and documentation for the third-party assessment.",
        bullets: [
          "Mock assessment and walkthrough",
          "Evidence package organization",
          "Assessor liaison and scheduling",
        ],
      },
    ],
    benefits: [
      "CMMC Level 2 or Level 3 certification",
      "Able to bid on DoD contracts that involve CUI",
      "Your security documented, with an SPRS score",
      "Less supply chain risk for the prime contractor you work for",
    ],
    ctaLabel: "Book a CMMC review",
  },
];

export function getComplianceProgram(slug: string): ComplianceProgram | undefined {
  return compliancePrograms.find((p) => p.slug === slug);
}
