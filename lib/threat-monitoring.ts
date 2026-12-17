/* Copy for /services/threat-monitoring-incident-response, from the client's
   2027 brief. Plain words, no dashes, no prices and no company certifications
   or vendor partnerships. Managed SOC monitoring and penetration testing need
   a CSA licence, so the page offers neither: it sets up visibility, triage
   and response, and points clients to a licensed provider when they need one.
   PDPA timing (3 calendar days after assessing a breach as notifiable) as on
   the Cloud Security page. */

const REVIEW = "/contact?requirement=Cybersecurity";

export const threatMonitoring = {
  hero: {
    title: "See the warning signs.",
    highlight: "Respond with a plan.",
    lede: "Vendor neutral threat monitoring and incident response for Singapore SMBs. We set up clear visibility across your cloud, sign ins, devices and SaaS apps, cut the alert noise and rehearse a calm response, so a suspected breach is contained early.",
    primary: { label: "Book a readiness review", href: REVIEW },
    secondary: { label: "See the four capabilities", href: "#approach" },
    aside:
      "Right sized for SMB budgets. We work with the logs and tools you already have, with no vendor lock in, and agree a clear quote before work begins.",
    // 123RF image 170369972, Standard licence
    image: {
      src: "/images/threat-monitoring-hero.jpg",
      width: 2820,
      height: 1487,
      alt: "Two colleagues working together at a desktop computer late in the evening",
      position: "object-[60%_50%] md:h-[672px] lg:h-auto lg:object-[50%_40%]",
    },
    scrim:
      "from-black/90 via-black/55 via-45% to-transparent sm:via-black/65 sm:via-55% lg:from-black/85 lg:via-black/50 lg:via-35% lg:to-transparent lg:to-75%",
  },

  overview: {
    lead: "Close the blind spots",
    rest: "before attacks move at machine speed.",
    points: [
      {
        title: "Attacks now move in hours, not weeks",
        body: "Attackers use AI to scan for weak spots, turn newly disclosed software flaws into working attacks, sometimes within hours, write convincing phishing and deepfake messages, and steal session tokens that skip the password altogether. A business that first hears about it from a customer or its bank has already lost days.",
      },
      {
        title: "Clear signals and a rehearsed plan",
        body: "You do not need a security operations centre of your own. Most SMBs already have the logs that matter in Microsoft 365, Google Workspace and their cloud accounts; they are switched off, kept too briefly or never read. We turn them into a short list of alerts worth acting on, and a plan your team has practised.",
      },
    ],
    // 123RF image 168612404, Standard licence
    image: {
      src: "/images/threat-monitoring-overview.jpg",
      alt: "A man reviewing figures on his laptop and monitor at his desk",
      position: "object-[62%_50%]",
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

  /* Four capabilities. Each carries the same example incident (a finance
     mailbox taken over) once that capability is in place; `on` marks what
     the capability changed. */
  approach: {
    lead: "Vendor neutral and calm under pressure.",
    rest: "Follow one incident as each capability is put in place.",
    example: "Example incident",
    items: [
      {
        id: "visibility",
        title: "Security visibility and log telemetry",
        outcome: "You can see what happens across your accounts and devices.",
        body: "Most SMBs have blind spots they do not know about: logs switched off, kept for a week, or spread across consoles nobody opens. We map your cloud, identity, endpoint and SaaS logs, switch on what is missing and bring the important signals into one place.",
        points: [
          "Sign in, admin and email activity logged in Microsoft 365 or Google Workspace",
          "Laptop and server alerts from the endpoint protection you already run",
          "Logs kept long enough to investigate, where an attacker cannot erase them",
          "Noisy, low value alerts tuned out, so the real ones stand out",
        ],
        record: {
          title: "What you can see",
          rows: [
            { label: "Sign in logs", value: "Switched on", on: true },
            { label: "Laptop and server alerts", value: "In one place", on: true },
            { label: "Alert noise", value: "Turned down", on: true },
            { label: "Log history", value: "Twelve months", on: false },
          ],
          note: "Nothing important happens out of sight.",
        },
      },
      {
        id: "detection",
        title: "AI era threat detection and exposure triage",
        outcome: "The alerts that matter reach someone who can act.",
        body: "Attackers now sign in rather than break in. We set up detection for the signs that come first: sign ins that do not fit, stolen session tokens, sudden spikes in API use, AI agents or service accounts acting out of pattern, and company credentials found in public breach data.",
        points: [
          "Alerts for impossible travel, new devices and risky sign ins",
          "Token and API key misuse flagged, including AI agent and service accounts",
          "Checks for leaked company credentials and forgotten internet facing systems",
          "Each alert type mapped to a short triage playbook",
        ],
        record: {
          title: "The alert",
          rows: [
            { label: "Finance mailbox sign in", value: "Unknown device, overseas", on: true },
            { label: "New forwarding rule", value: "Flagged", on: true },
            { label: "Priority", value: "High", on: true },
            { label: "Routine alerts", value: "Held back", on: false },
          ],
          note: "One clear alert, not a hundred vague ones.",
        },
      },
      {
        id: "playbooks",
        title: "Incident response playbooks and tabletop drills",
        outcome: "Everyone knows their part before anything goes wrong.",
        body: "A plan nobody has practised fails at the first phone call. We write short playbooks for the incidents SMBs actually face, name who decides what, and rehearse them with your leadership and IT team until the steps feel routine.",
        points: [
          "Playbooks for ransomware, business email compromise, account takeover and lost devices",
          "An escalation list with named owners, deputies and outside contacts",
          "Tabletop drills for leadership and IT, at least once a year",
          "Insurer, bank and legal contacts kept where you can reach them offline",
        ],
        record: {
          title: "The response",
          rows: [
            { label: "Playbook", value: "Business email compromise", on: true },
            { label: "Incident lead", value: "Named, with a deputy", on: true },
            { label: "Bank and insurer", value: "Called from the list", on: true },
            { label: "Last drill", value: "Three months ago", on: false },
          ],
          note: "No one is working out the plan in the middle of the incident.",
        },
      },
      {
        id: "containment",
        title: "Containment coordination and PDPA breach readiness",
        outcome: "The damage stops early, and your records are in order.",
        body: "When something does happen, we help you contain it, recover from clean backups and find out how it started. Evidence is preserved as you go, so you can assess quickly whether personal data was affected and whether the PDPC must be told.",
        points: [
          "Structured triage, with clear steps to lock accounts and isolate devices",
          "Recovery from clean backups, coordinated with your IT provider",
          "A root cause review, and the fixes that stop a repeat",
          "Breach assessment notes ready for the PDPA’s 3 calendar day notification window",
        ],
        record: {
          title: "Contained",
          rows: [
            { label: "Affected account", value: "Locked, sessions revoked", on: true },
            { label: "Evidence", value: "Preserved", on: true },
            { label: "Notify the PDPC?", value: "Assessed, with reasons", on: true },
            { label: "Root cause", value: "Found and fixed", on: false },
          ],
          note: "Contained early, and every decision written down.",
        },
      },
    ],
  },

  steps: {
    lead: "Three steps to being ready.",
    rest: "Each one leaves your team better prepared.",
    resultLabel: "You get",
    items: [
      {
        title: "Assess visibility and build playbooks",
        body: "We review what you can see today across cloud, sign ins, devices and SaaS apps, find the blind spots and write playbooks for the incidents most likely to hit you.",
        result: "A visibility map and your first playbooks",
      },
      {
        title: "Tune telemetry and rehearse",
        body: "We switch on the missing logs, tune the alerts until they are worth reading and run a tabletop drill with your leadership and IT team.",
        result: "Alerts worth acting on, and a team that has practised",
      },
      {
        title: "Ongoing triage and incident support",
        body: "We review alerts and playbooks every quarter, help you triage anything that looks wrong and coordinate containment and recovery if an incident happens.",
        result: "Help when it matters, with records in order",
      },
    ],
  },

  benefits: {
    lead: "Key benefits for your business.",
    rest: "A calm response, not a scramble.",
    // 123RF image 173992371, Standard licence
    image: {
      src: "/images/threat-monitoring-benefits.jpg",
      alt: "A team gathered around a table, planning together",
      position: "object-[50%_30%]",
    },
    items: [
      {
        title: "Shorter disruption",
        body: "Problems are spotted early and contained with a plan, so an incident is stopped before it spreads and the business is back at work sooner.",
      },
      {
        title: "Ready for the PDPA",
        body: "Evidence preserved, and a clear process to assess a suspected breach quickly and notify the PDPC within 3 calendar days when required. We help you prepare; we never promise compliance.",
      },
      {
        title: "Fewer, better alerts",
        body: "Your team sees a short list of alerts worth acting on, instead of noise it learns to ignore.",
      },
      {
        title: "Ready for larger contracts",
        body: "Response plans and drills that align with CSA’s Cyber Essentials and Cyber Trust mark, which enterprise and government buyers increasingly expect from their suppliers.",
      },
      {
        title: "Independent advice",
        body: "We are not partnered with any security vendor, so we work with the tools you already have. We do not run a managed security operations centre or penetration tests; where you need one, we help you choose a CSA licensed provider.",
      },
    ],
    link: { label: "See Infrastructure Security", href: "/services/infrastructure-security" },
  },

  cta: {
    title: "Know your plan before you need it.",
    body: "Book an Incident Readiness Review: a 30 minute call on what you can see today and how you would respond. We then show you the few changes that will matter most.",
    action: { label: "Book your readiness review", href: REVIEW },
    whitepaper: {
      label: "Download the whitepaper",
      href: "/downloads/eastwards-threat-monitoring-incident-response-whitepaper.pdf",
    },
    // 123RF image 162076557, Standard licence
    image: {
      src: "/images/threat-monitoring-cta.jpg",
      alt: "Two colleagues discussing a plan in a bright office",
      position: "object-[65%_15%]",
    },
  },
} as const;
