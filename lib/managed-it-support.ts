/* Copy for /services/managed-it-digital-workplace-support, from the client's
   2027 Managed IT & Digital Workplace Support brief. Plain words, no dashes,
   no prices and no vendor partnerships. Coverage as the brief frames it:
   led from Singapore, 24/7 remote support, response times set in an SLA; no
   worldwide locations and no instant resolution. Offer named a review, not an
   audit, since Eastwards is never an auditor. */

const REVIEW = "/contact?requirement=Managed%20IT%20%26%20Support";

export const managedItSupport = {
  hero: {
    title: "IT support that keeps up.",
    highlight: "Wherever your people work.",
    lede: "Vendor neutral managed IT and service desk support for Singapore SMEs and mid market firms. AI self service clears routine requests, our engineers fix the rest remotely, and device monitoring catches problems before your staff lose time.",
    primary: { label: "Book a support review", href: REVIEW },
    secondary: { label: "See the five capabilities", href: "#approach" },
    aside:
      "Led from Singapore, with 24/7 remote support for hybrid and distributed teams across APAC and beyond, and response times set out in a written service level agreement (SLA).",
    // 123RF image 184708542, Standard licence
    image: {
      src: "/images/managed-it-hero.jpg",
      width: 2508,
      height: 1672,
      alt: "",
      position: "object-[72%_40%] md:h-[672px] lg:h-auto lg:object-[50%_30%]",
    },
    scrim:
      "from-black/90 via-black/55 via-45% to-transparent sm:via-black/65 sm:via-55% lg:from-black/85 lg:via-black/60 lg:via-55% lg:to-transparent lg:to-90%",
  },

  overview: {
    lead: "Support built for",
    rest: "the way people work now.",
    points: [
      {
        title: "Break and fix is too late",
        body: "By the time someone raises a ticket, they have already lost time. We watch device health, failing patches and app crashes, fix what we can before anyone notices, and let governed AI self service handle routine requests straight away.",
      },
      {
        title: "Your tools stay yours",
        body: "We are not partnered with any vendor, so we support and improve what you already run: Microsoft 365, Google Workspace, Jira or your service management platform. No rip and replace project, no licence markups and no lock in.",
      },
    ],
    // 123RF image 195807972, Standard licence
    image: {
      src: "/images/managed-it-overview.jpg",
      alt: "",
      position: "object-[50%_50%]",
    },
  },

  nav: {
    label: "On this page",
    items: [
      { id: "approach", label: "Capabilities" },
      { id: "steps", label: "Support model" },
      { id: "benefits", label: "Benefits" },
      { id: "review", label: "Support review" },
    ],
    action: { label: "Book a review", href: REVIEW },
  },

  /* Five capabilities. Each carries what one part of an example company
     looks like once that capability is in place; `on` marks what changed. */
  approach: {
    lead: "Five capabilities, on the tools you run.",
    rest: "Follow one company as each one is put in place.",
    example: "Example company",
    items: [
      {
        id: "dex",
        title: "Proactive digital employee experience (DEX) monitoring",
        outcome: "Slow devices and failed updates are fixed before staff notice.",
        body: "Each managed device reports its health, performance and patch status. We spot slowdowns, failed updates and crashing apps early and fix them remotely, often before anyone raises a ticket.",
        points: [
          "Health and performance monitoring for every managed device",
          "Patch status tracked, with failed updates retried or fixed",
          "App crashes and slowdowns traced to their cause",
          "Monthly experience reports by team and device type",
        ],
        record: {
          title: "A sales laptop",
          rows: [
            { label: "Disk space", value: "Cleared remotely", on: true },
            { label: "Failed update", value: "Reinstalled", on: true },
            { label: "Crashing app", value: "Traced and fixed", on: true },
            { label: "Ticket raised", value: "Not needed", on: false },
          ],
          note: "Fixed before it cost anyone a morning.",
        },
      },
      {
        id: "ai",
        title: "End user AI and workplace support",
        outcome: "Staff get help with their AI tools, not only laptops and networks.",
        body: "Your people now need help with Microsoft 365 Copilot, AI workflows that misbehave and safe prompt habits, as well as devices and passwords. Our engineers support the AI tools you have approved and coach staff to use them safely.",
        points: [
          "Day to day help with Microsoft 365 Copilot and approved AI tools",
          "Troubleshooting for AI workflows and automations",
          "Guidance on safe prompts and which data never goes into AI",
          "Everyday support for devices, apps, accounts and networks",
        ],
        record: {
          title: "A Copilot request",
          rows: [
            { label: "Copilot access", value: "Working", on: true },
            { label: "Data shared with AI", value: "Within policy", on: true },
            { label: "Safe prompts", value: "Coached", on: true },
            { label: "Tools", value: "Approved ones only", on: false },
          ],
          note: "AI help from people who know your setup.",
        },
      },
      {
        id: "channels",
        title: "Omnichannel and multilingual support",
        outcome: "Staff reach support the way they already work.",
        body: "Staff raise requests in Microsoft Teams, Slack, a self service portal, email or by phone, and every channel lands in one queue with one history. Multilingual support for Singapore and regional teams is agreed in your SLA.",
        points: [
          "Requests from Teams, Slack, the portal, email or phone",
          "One queue and one history, whichever channel is used",
          "Multilingual support for Singapore and regional teams",
          "Updates sent back on the channel the request came from",
        ],
        record: {
          title: "A request from Teams",
          rows: [
            { label: "Channel", value: "Microsoft Teams", on: true },
            { label: "Logged in", value: "The one queue", on: true },
            { label: "Updates", value: "Back in Teams", on: true },
            { label: "Language", value: "As agreed in the SLA", on: false },
          ],
          note: "No new portal to learn, no email lost.",
        },
      },
      {
        id: "resolution",
        title: "First contact resolution and remote fixes",
        outcome: "More issues are solved on the first contact, without a desk visit.",
        body: "AI self service passes its full diagnostic notes to our engineers, so nobody explains a problem twice. We fix issues remotely wherever we can, and keep deskside visits for the jobs that truly need hands on a device.",
        points: [
          "Full context passed from AI self service to engineers",
          "Remote tools that fix devices without a site visit",
          "Knowledge articles updated after every new fix",
          "Escalation to specialists within your SLA response times",
        ],
        record: {
          title: "A VPN problem",
          rows: [
            { label: "Context", value: "Passed from Tier 0", on: true },
            { label: "Fixed", value: "On the first contact", on: true },
            { label: "Deskside visit", value: "Not needed", on: true },
            { label: "Knowledge article", value: "Updated", on: false },
          ],
          note: "Nobody explains the problem twice.",
        },
      },
      {
        id: "governance",
        title: "Security first help desk governance",
        outcome: "No password or access change happens without proof of identity.",
        body: "Help desks are a favourite target for social engineering. We verify identity with multi factor authentication (MFA) before any credential or access change, give engineers only the rights each task needs and log every change, in line with the PDPA.",
        points: [
          "MFA identity checks before resets and access changes",
          "Least privilege rights for engineers, granted per task",
          "Every change logged and open to review",
          "Personal data handled in line with the PDPA",
        ],
        record: {
          title: "A password reset",
          rows: [
            { label: "Caller", value: "Verified with MFA", on: true },
            { label: "Engineer rights", value: "For this task only", on: true },
            { label: "Change", value: "Logged", on: true },
            { label: "NRIC used to verify", value: "Never", on: false },
          ],
          note: "A convincing voice is not enough.",
        },
      },
    ],
  },

  steps: {
    lead: "Three tiers of support.",
    rest: "Each one hands over the full story.",
    resultLabel: "Handles",
    items: [
      {
        title: "Tier 0: AI self service",
        body: "Governed AI and automation handle routine requests straight away, through chat or the portal, within the rules and approvals you set.",
        result: "Password resets, access requests and standard setups",
      },
      {
        title: "Tier 1: Service desk triage",
        body: "Our 24/7 service desk picks up what automation cannot, with the AI’s diagnostic notes already on the ticket, and fixes or routes it.",
        result: "Everyday issues with devices, apps and accounts",
      },
      {
        title: "Tier 2: Specialist resolution",
        body: "Senior engineers take complex problems and escalations remotely, work with your vendors where needed and record each fix for next time.",
        result: "Complex faults, escalations and vendor cases",
      },
    ],
  },

  benefits: {
    lead: "Key benefits for your business.",
    rest: "Fewer interruptions, safer support.",
    // 123RF image 189832538, Standard licence
    image: {
      src: "/images/managed-it-benefits.jpg",
      alt: "",
      position: "object-[50%_30%]",
    },
    items: [
      {
        title: "Less time lost to IT",
        body: "Proactive fixes and self service for routine requests keep staff working instead of waiting on a ticket.",
      },
      {
        title: "Higher first contact resolution",
        body: "Full context at every tier means more issues are fixed the first time, and nobody repeats their problem.",
      },
      {
        title: "Fewer deskside visits",
        body: "Remote tools and device monitoring fix issues without anyone travelling to a desk, saving time on both sides.",
      },
      {
        title: "A help desk attackers cannot talk round",
        body: "Identity checks before every credential change close the social engineering route, and support you as you prepare for CSA’s Cyber Essentials or Cyber Trust mark. We never promise compliance.",
      },
      {
        title: "Clear service levels",
        body: "Response targets, support hours and languages are written into your SLA and reported monthly, with a quote scoped to your headcount.",
      },
    ],
    link: { label: "See Modern Device Management", href: "/services/modern-device-management" },
  },

  cta: {
    title: "See where your support can improve.",
    body: "Book a Support and Digital Workplace Review: a 30 minute call on your service desk, devices, AI tools and help desk security. We then scope support to your headcount and the service levels you need.",
    action: { label: "Book your support review", href: REVIEW },
    // 123RF image 184081959, Standard licence
    image: {
      src: "/images/managed-it-cta.jpg",
      alt: "",
      position: "object-[70%_30%]",
    },
  },
} as const;
