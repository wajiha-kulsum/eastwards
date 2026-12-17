/* Copy for /services/governance-risk-and-compliance, from the client's 2027
   GRC brief. Plain words, no dashes, no prices, no GRC software or vendor
   partnerships, and no penetration testing or managed SOC (both need a CSA
   licence). Eastwards is an implementation partner, never an auditor or
   certifying body, and never promises compliance. NRIC, IMDA, MAS and Cyber
   Trust (SS 712) wording as checked for the GRC and AI Governance whitepaper. */

const REVIEW = "/contact?requirement=Cybersecurity";

export const governanceRiskCompliance = {
  hero: {
    title: "Close bigger deals.",
    highlight: "Prove you can be trusted.",
    lede: "Vendor neutral governance, risk and compliance for Singapore SMBs. We turn the PDPA, CSA’s Cyber Essentials and Cyber Trust marks and AI governance into practical policies and controls, with the evidence your customers and auditors ask for.",
    primary: { label: "Book a readiness review", href: REVIEW },
    secondary: { label: "See the seven capabilities", href: "#approach" },
    aside:
      "Right sized for SMBs. We have no GRC software to sell, so we build on Microsoft 365, Google Workspace and the tools you already use, and agree a clear quote before work begins.",
    // 123RF image 186369538, Standard licence
    image: {
      src: "/images/grc-hero.jpg",
      width: 2508,
      height: 1672,
      alt: "",
      position: "object-[60%_40%] md:h-[672px] lg:h-auto lg:object-[50%_30%]",
    },
    scrim:
      "from-black/90 via-black/55 via-45% to-transparent sm:via-black/65 sm:via-55% lg:from-black/85 lg:via-black/50 lg:via-35% lg:to-transparent lg:to-75%",
  },

  overview: {
    lead: "Right sized governance",
    rest: "for the AI era.",
    points: [
      {
        title: "Customers now ask for proof",
        body: "Larger customers and government buyers send security questionnaires before they sign, and increasingly expect suppliers to hold CSA’s Cyber Essentials or Cyber Trust mark. Staff are using AI copilots, chatbots and agents, often without rules, and from 1 January 2027 the PDPC is stepping up enforcement against NRIC based logins.",
      },
      {
        title: "Governance without the red tape",
        body: "You do not need a compliance department. We set up light policies, registers and routines that fit how your business already works, so you can adopt AI safely, answer questionnaires quickly and pass audits with evidence instead of a last minute scramble.",
      },
    ],
    // 123RF image 143214971, Standard licence
    image: {
      src: "/images/grc-overview.jpg",
      alt: "",
      position: "object-[50%_50%]",
    },
  },

  nav: {
    label: "On this page",
    items: [
      { id: "approach", label: "Our approach" },
      { id: "steps", label: "How we work" },
      { id: "benefits", label: "Benefits" },
      { id: "review", label: "Readiness review" },
    ],
    action: { label: "Book a review", href: REVIEW },
  },

  /* Seven capabilities. Each carries one page of an example evidence file,
     the record a buyer or auditor asks to see; `on` marks what changed. */
  approach: {
    lead: "Vendor neutral and evidence first.",
    rest: "Follow one evidence file as each capability is put in place.",
    example: "Example evidence file",
    items: [
      {
        id: "strategy",
        title: "Cybersecurity strategy and roadmap",
        outcome: "Security spend goes to the risks that matter most.",
        body: "We look at where your business is exposed, what your customers expect and what you already have, then turn it into a roadmap your leadership can fund and follow.",
        points: [
          "A current state review across people, process and technology",
          "Risks ranked by business impact, not by how technical they sound",
          "A roadmap with clear owners and a budget",
          "Plain language updates for leadership every quarter",
        ],
        record: {
          title: "Security roadmap",
          rows: [
            { label: "Top risks", value: "Ranked by impact", on: true },
            { label: "Owners", value: "Named", on: true },
            { label: "Budget", value: "Agreed for the year", on: true },
            { label: "Next leadership update", value: "This quarter", on: false },
          ],
          note: "Leadership knows what is being fixed, and why.",
        },
      },
      {
        id: "ai",
        title: "AI and agentic AI governance",
        outcome: "AI speeds up work without leaking data or acting alone.",
        body: "Copilots, chatbots and AI agents are already at work in most businesses. In line with IMDA’s Model AI Governance Framework for Agentic AI, we set clear rules for which tools staff can use, what data they can see and where a person must approve before an agent acts. Financial institutions also get a mapping to MAS’s guidelines on AI risk management.",
        points: [
          "An acceptable AI use policy staff can actually follow",
          "An AI risk register covering every tool and agent in use",
          "Scoped permissions, so each agent can reach only what its task needs",
          "Human checkpoints before high impact actions, such as payments or deletions",
        ],
        record: {
          title: "AI use",
          rows: [
            { label: "AI use policy", value: "Published", on: true },
            { label: "AI tools register", value: "Complete", on: true },
            { label: "High impact actions", value: "Need human approval", on: true },
            { label: "Agent permissions", value: "Scoped", on: false },
          ],
          note: "AI helps, and a person still decides.",
        },
      },
      {
        id: "readiness",
        title: "Regulatory and certification readiness",
        outcome: "You know where you stand, and what is left to close.",
        body: "We assess you against the PDPA and CSA’s Cyber Essentials and Cyber Trust (SS 712) marks and, where customers or regulators ask, ISO/IEC 27001 and MAS’s Technology Risk Management guidelines. Then we help you close the gaps with evidence. We are an implementation partner, never the auditor or certifying body.",
        points: [
          "Gap assessments against the PDPA, Cyber Essentials and Cyber Trust",
          "ISO/IEC 27001 and MAS TRM alignment for growing or regulated firms",
          "NRIC based logins and identity checks found and replaced",
          "Evidence organised for the certifier or auditor you choose",
        ],
        record: {
          title: "Certification readiness",
          rows: [
            { label: "PDPA", value: "DPO named, NRIC logins gone", on: true },
            { label: "Cyber Essentials", value: "Controls in place", on: true },
            { label: "Cyber Trust", value: "Gaps closing", on: true },
            { label: "ISO/IEC 27001", value: "Mapped if customers ask", on: false },
          ],
          note: "Ready for the certifier, with the evidence to hand.",
        },
      },
      {
        id: "policies",
        title: "Policy development and staff awareness",
        outcome: "Staff know the rules, and the rules fit how you work.",
        body: "Long policies nobody reads protect no one. We write short, plain language policies and train staff on the risks they actually meet, including phishing, deepfakes and safe AI use.",
        points: [
          "Core security and data protection policies in plain language",
          "Security and AI awareness training for every role",
          "Phishing simulations, with follow up for anyone who clicks",
          "A yearly review, so policies keep pace with the business",
        ],
        record: {
          title: "Policies and training",
          rows: [
            { label: "Core policies", value: "Short and signed", on: true },
            { label: "Staff training", value: "Includes AI use", on: true },
            { label: "Phishing simulation", value: "Every quarter", on: true },
            { label: "Policy owner", value: "Named", on: false },
          ],
          note: "Rules people read, and follow.",
        },
      },
      {
        id: "risk",
        title: "IT risk management and business resilience",
        outcome: "You know your biggest risks, and how you would recover.",
        body: "We build a risk register your leadership can use, assess what each key system means to the business and check that you could keep running, and recover, if one failed.",
        points: [
          "A risk register with owners, ratings and treatments",
          "A business impact analysis for your key systems",
          "Continuity and recovery plans, tested with your team",
          "Reviews twice a year, as the business changes",
        ],
        record: {
          title: "Risk register",
          rows: [
            { label: "Top risks", value: "Owners assigned", on: true },
            { label: "Business impact", value: "Assessed", on: true },
            { label: "Recovery plan", value: "Tested", on: true },
            { label: "Next review", value: "In six months", on: false },
          ],
          note: "No surprises when something fails.",
        },
      },
      {
        id: "suppliers",
        title: "Third party and supply chain risk management",
        outcome: "You can outsource the system, but not the responsibility.",
        body: "Your suppliers and SaaS apps hold your data and your access, and larger customers will ask how you manage them. We help you manage your own suppliers, and pass the questionnaires and audits your customers send you.",
        points: [
          "A supplier register ranked by the data and access each one holds",
          "Vendor access reviews, removing what is no longer needed",
          "Security and breach reporting clauses for contracts",
          "Help answering customer security questionnaires and vendor audits",
        ],
        record: {
          title: "Suppliers",
          rows: [
            { label: "Supplier register", value: "Ranked by risk", on: true },
            { label: "Vendor access", value: "Reviewed", on: true },
            { label: "Contracts", value: "Security clauses added", on: true },
            { label: "Customer questionnaires", value: "Answered with evidence", on: false },
          ],
          note: "Every supplier known, and held to account.",
        },
      },
      {
        id: "leadership",
        title: "Fractional CISO and DPO as a service",
        outcome: "Senior security and data protection leadership, without a full time hire.",
        body: "Many SMBs need someone senior to own security and the PDPA but cannot justify a full time executive. We provide a part time chief information security officer (CISO) and data protection officer (DPO) support, on a schedule that fits the business.",
        points: [
          "A named security lead who reports to your leadership",
          "DPO support, with business contact details published as the PDPA requires",
          "Board and investor reporting in plain language",
          "Support in customer meetings and audits",
        ],
        record: {
          title: "Leadership",
          rows: [
            { label: "Security lead", value: "Fractional CISO", on: true },
            { label: "Data protection officer", value: "Named and published", on: true },
            { label: "Board reporting", value: "Every quarter", on: true },
            { label: "Full time hire", value: "When the business needs one", on: false },
          ],
          note: "Senior judgement, part time.",
        },
      },
    ],
  },

  steps: {
    lead: "Three steps, at your pace.",
    rest: "Each one leaves evidence you can show.",
    resultLabel: "You get",
    items: [
      {
        title: "Assess and benchmark",
        body: "We review your policies, controls, AI use, suppliers and PDPA duties against the standards your customers expect, and rank the gaps by business risk.",
        result: "A gap report and a prioritised plan",
      },
      {
        title: "Build practical policies and controls",
        body: "We write the policies, set up the registers and put the controls in place, quick wins first, with your team involved at each step.",
        result: "Working policies, registers and controls",
      },
      {
        title: "Operate and stay audit ready",
        body: "We run the reviews, keep the evidence current and support you through customer questionnaires, certification and audits.",
        result: "Evidence on request, all year",
      },
    ],
  },

  benefits: {
    lead: "Key benefits for your business.",
    rest: "Governance that helps you grow.",
    // 123RF image 155835399, Standard licence
    image: {
      src: "/images/grc-benefits.jpg",
      alt: "",
      position: "object-[50%_30%]",
    },
    items: [
      {
        title: "Win larger contracts",
        body: "Answer security questionnaires quickly and prepare for CSA’s Cyber Essentials or Cyber Trust mark, which enterprise and government buyers increasingly expect from their suppliers.",
      },
      {
        title: "Adopt AI safely",
        body: "Clear rules and human checkpoints let teams use AI without leaking data or letting an agent act on its own.",
      },
      {
        title: "Ready for the PDPA",
        body: "A named DPO, NRIC free logins and a breach process built for the PDPC’s 3 calendar day notification window. We help you prepare; we never promise compliance.",
      },
      {
        title: "Senior leadership, part time",
        body: "CISO and DPO guidance when you need it, without the cost of full time executives.",
      },
      {
        title: "Independent advice",
        body: "We are not partnered with any GRC software vendor or cloud provider, and we do not offer penetration testing or managed SOC services. Our advice fits your setup and budget.",
      },
    ],
    link: { label: "See Identity Security", href: "/services/identity-security" },
  },

  cta: {
    title: "Know where you stand.",
    body: "Book a GRC and AI Readiness Review: a 30 minute call on your AI use, PDPA duties and what your customers are asking for. We then show you the few changes that will matter most.",
    action: { label: "Book your readiness review", href: REVIEW },
    whitepaper: {
      label: "Download the whitepaper",
      href: "/downloads/eastwards-grc-ai-governance-whitepaper.pdf",
    },
    // 123RF image 186731786, Standard licence
    image: {
      src: "/images/grc-cta-desk.jpg",
      alt: "",
      position: "object-[80%_8%]",
    },
  },
} as const;
