/* Copy for /services/strategic-consulting-project-delivery, from the client's
   2027 Strategic Consulting & Project Delivery brief. Plain words, no dashes,
   no prices, no vendor partnerships (consultants' experience across AWS,
   Microsoft, Google and Cisco only) and no promise of compliance. */

const REVIEW = "/contact?requirement=Consulting%20%26%20Project%20Delivery";

export const strategicConsulting = {
  hero: {
    title: "Strategy that gets delivered.",
    highlight: "From plan to adoption.",
    lede: "Technology consulting for Singapore SMEs and mid market firms. We tie your AI, cloud, security and workplace roadmap to commercial outcomes, then run the delivery and help your people adopt the change.",
    primary: { label: "Book an assessment", href: REVIEW },
    secondary: { label: "See the six capabilities", href: "#approach" },
    aside:
      "Independent by design. We are not partnered with any vendor, so no sales quota shapes our advice. Our consultants bring hands on experience across AWS, Microsoft, Google and Cisco.",
    // 123RF image 191939878, Standard licence
    image: {
      src: "/images/strategic-consulting-hero-laptop.jpg",
      width: 2508,
      height: 1672,
      alt: "",
      position: "object-[72%_40%] md:h-[672px] lg:h-auto lg:object-[50%_30%]",
    },
    scrim:
      "from-black/90 via-black/55 via-45% to-transparent sm:via-black/65 sm:via-55% lg:from-black/85 lg:via-black/60 lg:via-45% lg:to-transparent lg:to-80%",
  },

  overview: {
    lead: "Turn technology spend",
    rest: "into results you can measure.",
    points: [
      {
        title: "AI has to earn its place",
        body: "Leaders have seen enough AI pilots that never reach production. We start with the workflows where automation saves real time, prepare the data they depend on and agree how the return will be measured before anything is built.",
      },
      {
        title: "Plans that leave the slide deck",
        body: "Roadmaps stall in the handover between the people who plan them and the people who build them. We advise, design, deliver and train under one plan, with security and PDPA requirements built in from the first day.",
      },
    ],
    // 123RF image 185593932, Standard licence
    image: {
      src: "/images/strategic-consulting-overview.jpg",
      alt: "",
      position: "object-[50%_50%]",
    },
  },

  nav: {
    label: "On this page",
    items: [
      { id: "approach", label: "Capabilities" },
      { id: "steps", label: "How we deliver" },
      { id: "benefits", label: "Project office" },
      { id: "review", label: "Readiness assessment" },
    ],
    action: { label: "Book an assessment", href: REVIEW },
  },

  /* Six capabilities. Each carries what one part of an example company
     looks like once that capability is in place; `on` marks what changed. */
  approach: {
    lead: "Six capabilities, one independent team.",
    rest: "Follow one company as each one is put in place.",
    example: "Example company",
    items: [
      {
        id: "ai",
        title: "AI readiness and workflow automation",
        outcome: "AI goes into production where it pays back.",
        body: "We find the workflows where automation saves real hours, check that the data behind them is clean and governed, and build the business case first. Pilots that prove their value move to production; the rest stop early.",
        points: [
          "A workflow review to find repetitive work worth automating",
          "Data readiness: quality, access and PDPA consent checked",
          "A business case with its measures agreed up front",
          "Pilots moved to production with monitoring and an owner",
        ],
        record: {
          title: "Invoice processing",
          rows: [
            { label: "Manual steps", value: "Automated", on: true },
            { label: "Source data", value: "Cleaned and governed", on: true },
            { label: "Return on investment", value: "Measured monthly", on: true },
            { label: "Owner", value: "Finance team", on: false },
          ],
          note: "One workflow in production beats ten pilots.",
        },
      },
      {
        id: "cloud",
        title: "Cloud modernisation and FinOps",
        outcome: "Cloud and AI costs are visible, owned and under control.",
        body: "Most businesses have already moved to the cloud. We modernise what is slow or costly, connect the systems that stay on premises and set up FinOps practices so each team sees and owns what it spends, AI usage included.",
        points: [
          "A hybrid architecture review across cloud and on premises systems",
          "Performance tuning and right sizing of compute and storage",
          "Cost tagging, budgets and alerts for cloud and AI services",
          "Data residency choices documented where sovereignty matters",
        ],
        record: {
          title: "Monthly cloud bill",
          rows: [
            { label: "Idle resources", value: "Switched off", on: true },
            { label: "Costs", value: "Tagged by team", on: true },
            { label: "AI usage", value: "Budgets and alerts", on: true },
            { label: "Cost review", value: "Every month", on: false },
          ],
          note: "No surprises on the invoice.",
        },
      },
      {
        id: "security",
        title: "Cybersecurity and Zero Trust",
        outcome: "Security and PDPA requirements are designed in, not added later.",
        body: "Every project we run starts with its security and data protection needs. We design to Zero Trust principles, keep personal data where it belongs and map controls to the PDPA and CSA’s Cyber Essentials and Cyber Trust marks.",
        points: [
          "Zero Trust designs that verify every user, device and connection",
          "Data classification and residency decided for each project",
          "Controls mapped to the PDPA and CSA’s Cyber Essentials or Cyber Trust",
          "Security sign off at every phase, not only at the end",
        ],
        record: {
          title: "A new system",
          rows: [
            { label: "Access", value: "Verified every time", on: true },
            { label: "Personal data", value: "Stored where agreed", on: true },
            { label: "PDPA requirements", value: "Mapped", on: true },
            { label: "Security sign off", value: "At every phase", on: false },
          ],
          note: "Ready for the questions before they are asked.",
        },
      },
      {
        id: "workplace",
        title: "Modern workplace and endpoint management",
        outcome: "Staff work securely on any device, managed from one place.",
        body: "We plan and deliver workplace projects on the platform you choose, Microsoft 365 or Google Workspace, with every device enrolled, patched and protected from one console. New laptops arrive ready to work.",
        points: [
          "Collaboration platform rollouts and consolidation",
          "Endpoint management: enrolment, patching and device policies",
          "Zero touch setup, so new devices arrive ready to use",
          "Safe rollout of AI assistants such as Microsoft 365 Copilot",
        ],
        record: {
          title: "A new laptop",
          rows: [
            { label: "Setup", value: "Zero touch", on: true },
            { label: "Patches", value: "Applied automatically", on: true },
            { label: "Policies", value: "Enforced centrally", on: true },
            { label: "AI assistant", value: "Rolled out with guidance", on: false },
          ],
          note: "Ready to work out of the box.",
        },
      },
      {
        id: "network",
        title: "Enterprise network optimisation",
        outcome: "Offices, cloud services and remote staff connect quickly and safely.",
        body: "A slow or fragile network holds every other project back. We review how your sites, cloud services and remote staff connect, then redesign for speed, resilience and security, with changes made outside business hours.",
        points: [
          "A network assessment across offices, cloud and remote access",
          "Secure access designs that replace ageing VPNs where it helps",
          "Wireless and wide area network performance tuning",
          "Changes planned out of hours, with a tested way back",
        ],
        record: {
          title: "Office network",
          rows: [
            { label: "Cloud apps", value: "Faster to reach", on: true },
            { label: "Remote access", value: "Checked per device", on: true },
            { label: "Single points of failure", value: "Removed", on: true },
            { label: "Changes", value: "Out of hours", on: false },
          ],
          note: "The network stops being the bottleneck.",
        },
      },
      {
        id: "itsm",
        title: "Modern IT service management (ITSM)",
        outcome: "Requests and incidents follow one clear, measured process.",
        body: "We design or tidy up IT service management on the tool you already have, with clear categories, automation for routine requests and reports that show what is improving. Your service desk works for your team, not against it.",
        points: [
          "A service catalogue and request forms staff can actually use",
          "Automation for routine requests and approvals",
          "Incident, problem and change processes sized to your business",
          "Service reports that show trends, not just ticket counts",
        ],
        record: {
          title: "Service desk",
          rows: [
            { label: "Requests", value: "One catalogue", on: true },
            { label: "Routine approvals", value: "Automated", on: true },
            { label: "Reports", value: "Monthly trends", on: true },
            { label: "Tool", value: "The one you have", on: false },
          ],
          note: "One process, measured from the first ticket.",
        },
      },
    ],
  },

  steps: {
    lead: "Four phases, one plan.",
    rest: "Your team owns the result.",
    resultLabel: "You get",
    items: [
      {
        title: "Assess",
        body: "We review your systems, costs, risks and the business goals they serve, and talk to the people who use them every day.",
        result: "A clear view of where you stand",
      },
      {
        title: "Strategise",
        body: "We rank the options by business value, cost and risk, and agree a roadmap and its measures with your leadership.",
        result: "A prioritised roadmap leadership signs off",
      },
      {
        title: "Design",
        body: "We design the target architecture, security controls and rollout plan, choosing vendors on merit with no sales quota behind the choice.",
        result: "Designs and a rollout plan ready to build",
      },
      {
        title: "Implement",
        body: "We deliver in stages with minimal downtime, then train your team and hand over the documentation so they can run it without us.",
        result: "Working systems and a team that owns them",
      },
    ],
  },

  /* The brief's project management office (PMO), in the benefits slot. */
  benefits: {
    lead: "A project office that protects the business.",
    rest: "Governance, risk and adoption, handled.",
    // 123RF image 183553287, Standard licence
    image: {
      src: "/images/strategic-consulting-benefits.jpg",
      alt: "",
      position: "object-[50%_30%]",
    },
    items: [
      {
        title: "Structured governance",
        body: "Clear owners, decisions and status reports for every project, so leadership sees progress and problems early.",
      },
      {
        title: "Risk and compliance managed",
        body: "Risks, dependencies and PDPA obligations are tracked from the first day, with security checked at every phase. We help you prepare; we never promise compliance.",
      },
      {
        title: "Minimal downtime",
        body: "Changes are planned around your business, tested first and scheduled out of hours, with a way back if something fails.",
      },
      {
        title: "People adopt the change",
        body: "Training, guides and champions in each team help staff use new AI and digital workflows safely and with confidence.",
      },
      {
        title: "Independent advice",
        body: "We are not partnered with AWS, Microsoft, Google, Cisco or any vendor. Our recommendations fit your goals and budget, with a clear quote agreed before work begins.",
      },
    ],
    link: {
      label: "See Managed IT & Digital Workplace Support",
      href: "/services/managed-it-digital-workplace-support",
    },
  },

  cta: {
    title: "Start with an honest assessment.",
    body: "Book a vendor neutral IT and AI Readiness Assessment. We look at your systems, costs, risks and AI plans with you, then show you the few changes that will return the most.",
    action: { label: "Book your assessment", href: REVIEW },
    // 123RF image 159645860, Standard licence
    image: {
      src: "/images/strategic-consulting-cta-board.jpg",
      alt: "",
      position: "object-[70%_30%]",
    },
  },
} as const;
