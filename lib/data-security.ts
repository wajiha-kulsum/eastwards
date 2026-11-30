/* Copy for /services/data-security, from the client's brief. Plain words, no
   dashes, no prices. Licence dependent features say so, and the NRIC and AI
   wording follows the PDPC's own pages, so it holds before and after
   1 January 2027. Microsoft is named as a technology, never as a partner. */

const ASSESSMENT = "/contact?requirement=Cybersecurity";

export const dataSecurity = {
  hero: {
    title: "Know where your data goes.",
    highlight: "Keep it where it belongs.",
    lede: "We help small and medium enterprises in Singapore find, protect and control sensitive data across cloud apps, devices and AI tools. The controls are practical, sized for your team and mapped to the Personal Data Protection Act (PDPA).",
    primary: { label: "Book a readiness assessment", href: ASSESSMENT },
    secondary: { label: "See the seven services", href: "#services" },
    aside:
      "Hands on specialists in Microsoft Purview, working with the cloud apps, identity provider and devices you already have.",
    // 123RF image 177212942, Standard licence
    image: {
      src: "/images/data-security-hero.jpg",
      width: 2508,
      height: 1672,
      alt: "A woman working at a laptop in a dimly lit cafe",
    },
  },

  challenge: {
    lead: "Your data moves faster now.",
    rest: "Your controls should keep up.",
    body: "Customer information now sits in more cloud apps than anyone planned for, and staff paste it into AI tools to save time. The rules are moving too. From 1 January 2027 Singapore’s data protection regulator, the PDPC, is stepping up enforcement against organisations that use NRIC numbers to authenticate people. Its July 2026 advisory guidelines say a business that uses a generative AI system bears primary responsibility for making sure it can meet PDPA obligations. Practical controls, put in place now, mean you are ready for both.",
    // 123RF image 189512226, Standard licence
    image: {
      src: "/images/data-security-challenge.jpg",
      alt: "Two colleagues talking beside a computer screen",
    },
  },

  nav: {
    label: "On this page",
    items: [
      { id: "services", label: "Services" },
      { id: "why", label: "Why Eastwards" },
      { id: "process", label: "How it works" },
      { id: "assessment", label: "Assessment" },
    ],
    action: { label: "Book an assessment", href: ASSESSMENT },
  },

  /* Seven services. Each carries what the example record beside them looks
     like once that service is in place; `on` marks what the control did. */
  services: {
    lead: "Seven services, one customer record.",
    rest: "Follow it down the page and see what each one changes.",
    example: "Example record",
    items: [
      {
        id: "discovery",
        title: "Data risk assessment and discovery",
        outcome: "You know what you hold and who can reach it.",
        body: "We locate personal and sensitive data across cloud apps, devices and AI tools, then rank the risks that matter most.",
        record: {
          title: "Where this record lives",
          rows: [
            { label: "Shared drive", value: "Found", on: true },
            { label: "Email attachment", value: "Found", on: true },
            { label: "Accounting app", value: "Found", on: true },
            { label: "AI assistant history", value: "Found", on: true },
          ],
          note: "One customer, four copies.",
        },
      },
      {
        id: "classification",
        title: "Classification and data loss prevention",
        outcome: "Accidental sharing is caught before it leaves.",
        body: "Microsoft Purview Information Protection labels mark what is sensitive, automatically where your licence allows. Data loss prevention rules then warn about or block risky sharing, including into AI tools where your plan supports it.",
        record: {
          title: "Labelled Confidential",
          rows: [
            { label: "Send within the team", value: "Allowed", on: false },
            { label: "Email to a supplier", value: "Warned", on: true },
            { label: "Public share link", value: "Blocked", on: true },
            { label: "Paste into an AI tool", value: "Blocked", on: true },
          ],
          note: "The label stays with the file.",
        },
      },
      {
        id: "encryption",
        title: "Encryption and key management",
        outcome: "Lost or stolen files stay unreadable.",
        body: "Data is encrypted where it is stored and as it travels, with clear ownership of the keys and a tested way to recover them.",
        record: {
          title: "If the file is stolen",
          rows: [
            { label: "Name", value: "9f4c a1e7 02bd", on: false },
            { label: "Mobile", value: "77d0 3ec8 b419", on: false },
            { label: "Address", value: "c52a 08f1 6e3d", on: false },
            { label: "Key", value: "Held safely", on: true },
          ],
          note: "Unreadable without the key.",
        },
      },
      {
        id: "masking",
        title: "Data masking and tokenisation",
        outcome: "Teams do their work without seeing real details.",
        body: "Real values are hidden, or swapped for stand ins called tokens, in testing, analytics and the files you share with vendors.",
        record: {
          title: "What the test system sees",
          rows: [
            { label: "Name", value: "Customer 0481", on: true },
            { label: "Mobile", value: "•••• ••21", on: true },
            { label: "Address", value: "Token 7K2Q", on: true },
            { label: "Order history", value: "Unchanged", on: false },
          ],
          note: "Useful to the team, meaningless to anyone else.",
        },
      },
      {
        id: "access",
        title: "Modern access control",
        outcome: "Only the right people get in.",
        body: "People reach only what their job needs and sign in with a second proof of identity. NRIC numbers give way to a safer method.",
        record: {
          title: "Who can open it",
          rows: [
            { label: "Account manager", value: "Can open", on: true },
            { label: "Finance", value: "Can open", on: true },
            { label: "Former employee", value: "Removed", on: false },
            { label: "Everyone else", value: "No access", on: false },
          ],
          note: "Never unlocked with an NRIC number.",
        },
      },
      {
        id: "containment",
        title: "Incident containment and recovery support",
        outcome: "Damage is limited and work resumes sooner.",
        body: "If a breach happens, we help isolate the affected accounts and devices quickly, then support the restoration of your data and systems.",
        record: {
          title: "After an incident",
          rows: [
            { label: "Affected account", value: "Isolated", on: true },
            { label: "Affected laptop", value: "Isolated", on: true },
            { label: "Customer record", value: "Restored", on: true },
            { label: "What happened", value: "Recorded", on: true },
          ],
          note: "Contained first, then restored.",
        },
      },
      {
        id: "compliance",
        title: "PDPA and compliance readiness",
        outcome: "You can show that you took care.",
        body: "Practical technical controls mapped to your PDPA obligations, with the records to support them.",
        record: {
          title: "Evidence on file",
          rows: [
            { label: "Protection", value: "Documented", on: true },
            { label: "Retention", value: "Documented", on: true },
            { label: "Vendors", value: "Documented", on: true },
            { label: "Breach response", value: "Rehearsed", on: true },
          ],
          note: "Ready when someone asks.",
        },
      },
    ],
  },

  why: {
    lead: "Why Eastwards.",
    rest: "Specialists who fit in with what you run.",
    // 123RF image 154608798, Standard licence
    image: {
      src: "/images/data-security-why.jpg",
      alt: "Two people discussing work over a laptop in a warehouse",
    },
    items: [
      {
        title: "Microsoft Purview expertise",
        body: "We work hands on with sensitivity labels, data loss prevention, and the controls for insider risk and AI.",
      },
      {
        title: "Sized for SMEs",
        body: "Scoped for small teams and real budgets. We start with what your licence already covers, and tell you before anything needs a higher plan.",
      },
      {
        title: "Fits what you already run",
        body: "Purview is set up to work alongside your cloud apps, identity provider and devices, rather than replacing them.",
      },
      {
        title: "Covers the full lifecycle",
        body: "From the moment data is created to when it is shared, stored and safely retired.",
      },
      {
        title: "Lower operational and regulatory risk",
        body: "Fewer gaps that can interrupt work, and clearer evidence of the care you take under the PDPA.",
      },
    ],
  },

  process: {
    lead: "Three steps, at your pace.",
    rest: "You always know what comes next.",
    resultLabel: "You get",
    steps: [
      {
        title: "Discover and assess",
        body: "We map your sensitive data, your NRIC and AI use, and who can reach what. Then we agree what to fix first.",
        result: "A prioritised action plan",
      },
      {
        title: "Implement and integrate",
        body: "We configure labels, policies, encryption and access in stages, around your working day and your existing systems.",
        result: "Controls tested with your team",
      },
      {
        title: "Monitor and refine",
        body: "We tune policies, review access and rehearse your response as your business and the rules change.",
        result: "Regular reviews and a clear record",
      },
    ],
  },

  cta: {
    title: "Find out where you stand.",
    body: "Book a Data Security and PDPA Readiness Assessment. You will see where your sensitive data is, which gaps matter most and what to do first.",
    action: { label: "Book your assessment", href: ASSESSMENT },
    whitepaper: {
      label: "Download the whitepaper",
      href: "/downloads/eastwards-data-security-whitepaper.pdf",
    },
    // 123RF image 135362191, Standard licence
    image: {
      src: "/images/data-security-cta.jpg",
      alt: "A woman smiling in conversation across a table",
    },
  },

  trademark:
    "Microsoft and Microsoft Purview are trademarks of the Microsoft group of companies.",
} as const;
