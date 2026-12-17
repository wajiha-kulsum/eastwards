/* Copy for /services/identity-security, from the client's 2027
   Identity Security brief. Plain words, no dashes, no prices and no company
   certifications or vendor partnerships. Microsoft Entra ID, never its retired
   name. NRIC wording (PDPC stepping up enforcement from 1 January 2027) and
   IMDA's agentic AI framework as checked for the Identity Security whitepaper. */

const REVIEW = "/contact?requirement=Cybersecurity";

export const identitySecurity = {
  hero: {
    title: "Know who signs in.",
    highlight: "People and AI agents alike.",
    lede: "Vendor neutral identity security for Singapore SMBs. We set up passwordless sign ins, remove standing admin rights, govern the accounts your AI tools use and replace NRIC based logins, across Microsoft Entra ID, Google Workspace, Okta and the tools you already run.",
    primary: { label: "Book a posture review", href: REVIEW },
    secondary: { label: "See the five capabilities", href: "#approach" },
    aside:
      "Right sized for SMB budgets. We have no licences to sell, so we start with the identity features your plans already include and agree a clear quote before work begins.",
    // 123RF image 188347652, Standard licence
    image: {
      src: "/images/identity-security-hero-phone.jpg",
      width: 2508,
      height: 1672,
      alt: "",
      position: "object-[72%_40%] md:h-[672px] lg:h-auto lg:object-[50%_30%]",
    },
    scrim:
      "from-black/90 via-black/55 via-45% to-transparent sm:via-black/65 sm:via-55% lg:from-black/85 lg:via-black/50 lg:via-35% lg:to-transparent lg:to-75%",
  },

  overview: {
    lead: "Secure every identity",
    rest: "without slowing anyone down.",
    points: [
      {
        title: "Attackers sign in rather than break in",
        body: "Most attacks now start with a stolen password, a phished session or a leaked API key. AI writes the phishing, clones voices for fake help desk calls and tries stolen logins at machine speed. And your business runs on more than staff accounts: service accounts, API keys, app connections and AI agents all hold access, often with no one in charge of them.",
      },
      {
        title: "NRIC logins are on their way out",
        body: "From 1 January 2027 the PDPC is stepping up enforcement against using NRIC numbers to log in or to verify who someone is. We find every place that still does, replace it with a safer method and set up identity so new staff are productive on day one and leavers lose access the same day.",
      },
    ],
    // 123RF image 137308874, Standard licence
    image: {
      src: "/images/identity-security-overview.jpg",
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
      { id: "review", label: "Posture review" },
    ],
    action: { label: "Book a review", href: REVIEW },
  },

  /* Five capabilities. Each carries what one part of an example company
     looks like once that capability is in place; `on` marks what changed. */
  approach: {
    lead: "Vendor neutral and identity first.",
    rest: "Follow one company as each capability is put in place.",
    example: "Example company",
    items: [
      {
        id: "lifecycle",
        title: "Workforce IAM and lifecycle governance",
        outcome: "The right people have the right access, from the first day to the last.",
        body: "Access drifts as people join, change roles and leave. We connect your HR records and business apps to one identity platform, so access follows the role automatically and is removed the day someone leaves.",
        points: [
          "Joiner, mover and leaver workflows, driven by HR records",
          "Role based access control (RBAC), so permissions follow the job",
          "SaaS apps connected through single sign on and automatic account setup",
          "Access reviews every quarter, signed off by each app’s owner",
        ],
        record: {
          title: "Staff accounts",
          rows: [
            { label: "New joiner", value: "Ready on day one", on: true },
            { label: "Access", value: "Matches the role", on: true },
            { label: "Leaver", value: "Removed the same day", on: true },
            { label: "Last access review", value: "This quarter", on: false },
          ],
          note: "No forgotten accounts, no copied permissions.",
        },
      },
      {
        id: "passwordless",
        title: "Passwordless and adaptive authentication",
        outcome: "Signing in is quicker for staff and much harder to fake.",
        body: "Passwords and text message codes are easy to phish. We move staff to passkeys and security keys (FIDO2), put every app behind single sign on (SSO) and use conditional access to check the user, the device and the risk at every sign in, as Zero Trust expects.",
        points: [
          "Passkeys or FIDO2 security keys, starting with admins and finance",
          "SSO, so staff sign in once and every business app is covered",
          "Conditional access that checks the user, device, location and risk",
          "Help desk checks that never rely on an NRIC number or a familiar voice",
        ],
        record: {
          title: "Signing in",
          rows: [
            { label: "Method", value: "Passkey", on: true },
            { label: "Unknown device", value: "Extra check", on: true },
            { label: "Text message codes", value: "Retired", on: true },
            { label: "Business apps", value: "All through SSO", on: false },
          ],
          note: "A phished password opens nothing.",
        },
      },
      {
        id: "privileged",
        title: "Privileged access management (PAM)",
        outcome: "No one holds admin rights they are not using.",
        body: "Admin accounts are what attackers want most. We find every privileged account, remove standing admin rights and grant them just in time, for one task and a set time, with each session recorded.",
        points: [
          "Discovery of every admin, service and shared privileged account",
          "Just in time (JIT) elevation, with approval and an expiry",
          "Admin sessions logged and recorded for review",
          "Emergency break glass accounts sealed and tested",
        ],
        record: {
          title: "Admin rights",
          rows: [
            { label: "Standing admins", value: "None", on: true },
            { label: "Elevation", value: "Approved, for two hours", on: true },
            { label: "Admin sessions", value: "Recorded", on: true },
            { label: "Emergency account", value: "Sealed and tested", on: false },
          ],
          note: "Admin rights exist only while the work does.",
        },
      },
      {
        id: "agents",
        title: "AI agent and non human identity security",
        outcome: "Every AI agent and API key has an owner and a limit.",
        body: "Service accounts, API keys, app connections and AI agents often outnumber staff, and they act at machine speed. In line with IMDA’s Model AI Governance Framework for Agentic AI, we give each one its own identity, a named human owner and only the access its task needs, and we rotate its secrets.",
        points: [
          "An inventory of service accounts, API keys, app connections and AI agents",
          "A named, accountable owner for each one",
          "Least privilege scopes, so an agent reads only what its task needs",
          "Secrets and tokens rotated on a schedule, and unused ones revoked",
        ],
        record: {
          title: "An AI agent",
          rows: [
            { label: "Owner", value: "A named person", on: true },
            { label: "Scope", value: "One mailbox, read only", on: true },
            { label: "API key", value: "Rotated on schedule", on: true },
            { label: "Old tokens", value: "Revoked", on: false },
          ],
          note: "The agent can do its job, and nothing more.",
        },
      },
      {
        id: "customers",
        title: "Customer IAM (CIAM) and PDPA readiness",
        outcome: "Customers sign in safely, and no NRIC number proves who they are.",
        body: "Customer portals and apps often still use NRIC numbers as user names or as proof of identity. We replace them with safer methods, add self service sign up and account recovery, and record consent and preferences in line with the PDPA.",
        points: [
          "NRIC based logins and identity checks found and replaced",
          "Unique customer IDs, with passkeys or one time codes to sign in",
          "Self service sign up, account recovery and profile updates",
          "Consent and preference records your team can show on request",
        ],
        record: {
          title: "Customer login",
          rows: [
            { label: "NRIC as user name", value: "Removed", on: true },
            { label: "Customer ID", value: "Unique, not NRIC", on: true },
            { label: "Sign in", value: "Passkey or one time code", on: true },
            { label: "Consent", value: "Recorded", on: false },
          ],
          note: "Ready for the PDPC’s NRIC enforcement.",
        },
      },
    ],
  },

  steps: {
    lead: "Three steps, at your pace.",
    rest: "Each one closes real gaps.",
    resultLabel: "You get",
    items: [
      {
        title: "Discover and audit identities",
        body: "We list every staff, admin, service and AI account, every app connection and every place NRIC numbers are used to log in, then rank the gaps by business risk.",
        result: "An identity map and a prioritised plan",
      },
      {
        title: "Harden access and automate lifecycles",
        body: "We switch on passkeys and SSO, remove standing admin rights, connect joiner and leaver workflows and replace NRIC logins, quick wins first.",
        result: "Stronger sign ins and a record of each change",
      },
      {
        title: "Monitor and govern continuously",
        body: "We review access and AI connections every quarter, keep identity threat detection and response (ITDR) alerts for risky sign ins and token use tuned, and help you answer customer questionnaires with evidence.",
        result: "Ongoing governance and evidence on request",
      },
    ],
  },

  benefits: {
    lead: "Key benefits for your business.",
    rest: "Faster for staff, harder for attackers.",
    // 123RF image 153567498, Standard licence
    image: {
      src: "/images/identity-security-benefits.jpg",
      alt: "",
      position: "object-[50%_30%]",
    },
    items: [
      {
        title: "Fewer account takeovers",
        body: "Phishing resistant sign ins and no standing admin rights close the most common way in, for staff and AI agents alike.",
      },
      {
        title: "Ready for the PDPA and CSA marks",
        body: "NRIC free logins and access controls that support the PDPA’s Protection Obligation and prepare you for CSA’s Cyber Essentials or Cyber Trust mark. We help you prepare; we never promise compliance.",
      },
      {
        title: "Faster onboarding",
        body: "New staff get the right access on day one, and leavers lose it the same day, without a chain of tickets.",
      },
      {
        title: "Safe AI adoption",
        body: "Each AI tool and agent gets its own identity and limits, so teams can use AI without handing it the keys to everything.",
      },
      {
        title: "Independent advice",
        body: "We are not partnered with Microsoft, Okta, Google or any identity vendor. Our advice fits your setup and budget, with a predictable investment agreed up front.",
      },
    ],
    link: { label: "See Cloud Security", href: "/services/cloud-security" },
  },

  cta: {
    title: "Know who can reach what.",
    body: "Book an Identity and Access Posture Review: a 30 minute call on your sign ins, admin rights, AI connections and NRIC use. We then show you the few changes that will protect you most.",
    action: { label: "Book your posture review", href: REVIEW },
    whitepaper: {
      label: "Download the whitepaper",
      href: "/downloads/eastwards-identity-security-whitepaper.pdf",
    },
    // 123RF image 171766726, Standard licence
    image: {
      src: "/images/identity-security-cta-laptop.jpg",
      alt: "",
      position: "object-[70%_30%]",
    },
  },
} as const;
