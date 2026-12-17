/* Copy for /services/cloud-security, from the client's 2027 brief.
   Plain words, no dashes, no prices and no company certifications or vendor
   partnerships: Eastwards is independent and vendor neutral, and helps
   clients prepare for the PDPA and CSA's marks without guaranteeing either.
   PDPA timing (3 calendar days after assessing a breach as notifiable) and
   the national strategy's line on AI matching attackers' speed and scale come
   from the sources cited in the Cloud Security whitepaper. */

const REVIEW = "/contact?requirement=Cybersecurity";

export const cloudSecurity = {
  hero: {
    title: "Grow in the cloud.",
    highlight: "Keep your data safe.",
    lede: "Vendor neutral cloud security for Singapore SMBs. We secure sign ins, settings and data across Microsoft 365, Google Workspace, Azure, AWS and Google Cloud, so your team can work from anywhere and the business keeps running.",
    primary: { label: "Book a posture review", href: REVIEW },
    secondary: { label: "See the four pillars", href: "#approach" },
    aside:
      "Right sized for SMB budgets. We have no licences to sell, so we start with the security your plans already include and agree a clear quote before work begins.",
    // 123RF image 155352840, Standard licence
    image: {
      src: "/images/cloud-security-hero.jpg",
      width: 2511,
      height: 1671,
      alt: "A businesswoman working on her laptop in a bright office",
      position: "object-[66%_50%] md:h-[672px] lg:h-auto lg:object-[50%_42%]",
    },
    scrim:
      "from-black/90 via-black/55 via-45% to-transparent sm:via-black/65 sm:via-55% lg:from-black/85 lg:via-black/50 lg:via-35% lg:to-transparent lg:to-75%",
  },

  overview: {
    lead: "Enterprise grade cloud security,",
    rest: "right sized for SMBs.",
    points: [
      {
        title: "Most attacks now start with a login",
        body: "Ransomware crews go after growing businesses, AI writes convincing phishing and fake invoice emails, and automated tools try stolen passwords against cloud accounts around the clock. Singapore’s national Cybersecurity Strategy warns that AI lets attackers work at greater speed and scale. One reused password or one public sharing link can stop a business for days.",
      },
      {
        title: "Big company protection, without the big company bill",
        body: "You do not need a large security team or new hardware. Most of what an SMB needs is already built into the cloud platforms you pay for, often switched off or half configured. We turn it on in the right order, prove it works and keep it working, so security helps hybrid work and growth instead of slowing them down.",
      },
    ],
    // 123RF image 189997239, Standard licence
    image: {
      src: "/images/cloud-security-overview.jpg",
      alt: "A man working on his laptop from home",
      position: "object-[40%_50%]",
    },
  },

  nav: {
    label: "On this page",
    items: [
      { id: "approach", label: "Our approach" },
      { id: "steps", label: "How we work" },
      { id: "benefits", label: "Benefits" },
      { id: "review", label: "Posture review" },
    ],
    action: { label: "Book a review", href: REVIEW },
  },

  /* Four pillars. Each carries what one example cloud account looks like
     once that pillar is in place; `on` marks what the control changed. */
  approach: {
    lead: "Vendor neutral and data first.",
    rest: "Follow one cloud account as each pillar is put in place.",
    example: "Example cloud account",
    items: [
      {
        id: "identity",
        title: "Identity first Zero Trust",
        outcome: "Every sign in proves who it is before it gets in.",
        body: "Following NIST SP 800-207, nothing is trusted just because it is inside your network. We verify every user and device, and give each person only the access their job needs, without expensive new hardware.",
        points: [
          "Phishing resistant MFA with security keys or passkeys, starting with admins and finance",
          "Conditional access that checks the user, the device and the location",
          "Least privilege roles, with admin rights granted only when needed",
          "Device checks, so an unmanaged laptop cannot open company data",
        ],
        record: {
          title: "Signing in",
          rows: [
            { label: "Password alone", value: "Not enough", on: true },
            { label: "Security key or passkey", value: "Required", on: true },
            { label: "Admin rights", value: "When needed", on: true },
            { label: "Office network", value: "Not trusted by default", on: false },
          ],
          note: "A stolen password no longer opens the door.",
        },
      },
      {
        id: "hardening",
        title: "Cloud and SaaS hardening",
        outcome: "The settings attackers look for are closed first.",
        body: "Most cloud breaches use a setting, not a software flaw. We compare your email, file sharing, storage and admin consoles with each platform’s own security baseline, fix the gaps and check them again on a schedule.",
        points: [
          "Secure baselines for Microsoft 365, Google Workspace, Azure, AWS and Google Cloud",
          "No public storage or “anyone with the link” sharing for business data",
          "Logging switched on and kept long enough to investigate",
          "A quick review before any new SaaS app or AI tool connects to company data",
        ],
        record: {
          title: "Account settings",
          rows: [
            { label: "Public sharing links", value: "Off", on: true },
            { label: "Storage buckets", value: "Private", on: true },
            { label: "Connected apps", value: "Reviewed", on: true },
            { label: "Activity logs", value: "Kept for a year", on: false },
          ],
          note: "Closed before anyone goes looking.",
        },
      },
      {
        id: "data",
        title: "Data protection and backup resilience",
        outcome: "Your records stay yours, and you can always get them back.",
        body: "We protect the data itself: customer records, financial files and intellectual property, wherever they sit across cloud storage and SaaS apps.",
        points: [
          "Sensitive files classified and encrypted at rest and in transit",
          "Access governance that removes sharing which has outlived its purpose",
          "Immutable backups kept apart from your main accounts",
          "Restores tested on a schedule, so recovery is proven, not assumed",
        ],
        record: {
          title: "Your files",
          rows: [
            { label: "Customer records", value: "Encrypted", on: true },
            { label: "Old shared folders", value: "Access removed", on: true },
            { label: "Backup copy", value: "Immutable", on: true },
            { label: "Last restore test", value: "Passed", on: false },
          ],
          note: "Ransomware cannot touch the copy you restore from.",
        },
      },
      {
        id: "monitoring",
        title: "Continuous threat monitoring",
        outcome: "Someone sees the warning signs, and knows what to do.",
        body: "We watch for the signals that come before an incident and keep a plan ready, so a problem is contained early instead of found weeks later, and downtime stays short.",
        points: [
          "Alerts for risky sign ins, mass downloads and new email forwarding rules",
          "Triage by an engineer, with clear steps to lock an account",
          "A breach plan built around the PDPA’s 3 calendar day notification window",
          "A yearly tabletop drill with your team",
        ],
        record: {
          title: "When something happens",
          rows: [
            { label: "Risky sign in", value: "Flagged", on: true },
            { label: "Affected account", value: "Locked", on: true },
            { label: "PDPC decision", value: "On time", on: true },
            { label: "Lessons learned", value: "Written up", on: false },
          ],
          note: "Contained early, with the records in order.",
        },
      },
    ],
  },

  steps: {
    lead: "Three steps, at your pace.",
    rest: "Each one ends with something your team can use.",
    resultLabel: "You get",
    items: [
      {
        title: "Assess and prioritise",
        body: "We review your cloud accounts, sign ins, sharing, backups and connected apps, then rank the gaps by business risk, not by how technical they sound.",
        result: "A prioritised plan in plain language",
      },
      {
        title: "Harden and protect",
        body: "We switch on and configure the controls in the right order, quick wins first, and document every change for your team.",
        result: "Secured accounts and a record of each change",
      },
      {
        title: "Monitor and support",
        body: "We keep watch, review access and settings every quarter, and help you answer customer security questionnaires with evidence.",
        result: "Ongoing protection and evidence on request",
      },
    ],
  },

  benefits: {
    lead: "Key benefits for your business.",
    rest: "Security that keeps work moving.",
    // 123RF image 199856531, Standard licence
    image: {
      src: "/images/cloud-security-benefits.jpg",
      alt: "A manager advising two colleagues in an office",
      position: "object-[50%_12%]",
    },
    items: [
      {
        title: "Less downtime",
        body: "Identity first controls and tested backups stop the most common attacks early, and get you running again quickly if one gets through.",
      },
      {
        title: "Ready for the PDPA",
        body: "Controls that support the Protection Obligation, and a plan to assess a breach quickly and notify the PDPC within 3 calendar days when required. We help you prepare; we never promise compliance.",
      },
      {
        title: "Safe hybrid work",
        body: "Your team signs in securely from the office, from home or from a client’s site, on devices you trust.",
      },
      {
        title: "Ready for larger contracts",
        body: "Preparation for CSA’s Cyber Essentials or Cyber Trust mark, which enterprise and government buyers increasingly expect from their suppliers.",
      },
      {
        title: "Independent advice",
        body: "We are not partnered with Microsoft, AWS or Google. Our advice fits your setup and budget, with a predictable investment agreed up front.",
      },
    ],
    link: { label: "See Data Security", href: "/services/data-security" },
  },

  cta: {
    title: "Know where your cloud stands.",
    body: "Book a Cloud Security Posture Review. We look at your sign ins, settings, data and backups, then show you the few changes that will protect you most.",
    action: { label: "Book your posture review", href: REVIEW },
    whitepaper: {
      label: "Download the whitepaper",
      href: "/downloads/eastwards-cloud-security-whitepaper.pdf",
    },
    // 123RF image 192512886, Standard licence
    image: {
      src: "/images/cloud-security-cta.jpg",
      alt: "Two colleagues working on a laptop together",
      position: "object-[75%_35%]",
    },
  },
} as const;
