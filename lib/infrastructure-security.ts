/* Copy for /services/infrastructure-security, from the client's 2027 brief.
   Plain words, no dashes, no prices and no company certifications or vendor
   partnerships. Penetration testing and managed SOC monitoring need a CSA
   licence, so the page offers configuration reviews, vulnerability scanning
   and patch supervision instead, and points to a licensed provider. MDM sits
   under endpoints and ZTNA, VPN and WAF under the network, as the brief asks. */

const REVIEW = "/contact?requirement=Cybersecurity";

export const infrastructureSecurity = {
  hero: {
    title: "Secure the foundations.",
    highlight: "Work safely from anywhere.",
    lede: "Vendor neutral infrastructure security for Singapore SMBs. We harden your laptops, networks, email, browsers and backups with the tools you already own or choose, so hybrid and AI enabled work stays safe and the business keeps running.",
    primary: { label: "Book a posture review", href: REVIEW },
    secondary: { label: "See the six capabilities", href: "#approach" },
    aside:
      "Right sized for SMB budgets. We have no hardware or licences to sell, so we start with what you already pay for and agree a clear quote before work begins.",
    // 123RF image 177517172, Standard licence
    image: {
      src: "/images/infrastructure-security-hero.jpg",
      width: 2508,
      height: 1672,
      alt: "An engineer checking a tablet in a server room",
      position: "object-[60%_40%] md:h-[672px] lg:h-auto lg:object-[50%_18%]",
    },
    scrim:
      "from-black/90 via-black/55 via-45% to-transparent sm:via-black/65 sm:via-55% lg:from-black/85 lg:via-black/50 lg:via-35% lg:to-transparent lg:to-75%",
  },

  overview: {
    lead: "A stronger foundation",
    rest: "for hybrid and AI enabled work.",
    points: [
      {
        title: "Most attacks still land on a laptop or an inbox",
        body: "AI now writes spear phishing and fake invoice emails that read like your own suppliers. Browser extensions and desktop AI tools can quietly read company files, and old VPNs and flat office networks let one infected laptop reach everything. These are everyday gaps, not exotic ones.",
      },
      {
        title: "Hardened, patched and backed up",
        body: "You do not need new hardware or a large IT team. We set secure baselines on the devices, networks and email you already have, keep patches moving and make sure there is always a clean copy to restore from, so security supports hybrid work instead of slowing it down.",
      },
    ],
    // 123RF image 152956509, Standard licence
    image: {
      src: "/images/infrastructure-security-overview.jpg",
      alt: "A woman working on her laptop from home",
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

  /* Six capabilities. Each carries what one part of an example office looks
     like once that capability is in place; `on` marks what it changed. */
  approach: {
    lead: "Vendor neutral and practical.",
    rest: "Follow one office as each capability is put in place.",
    example: "Example office",
    items: [
      {
        id: "endpoint",
        title: "Endpoint and device protection",
        outcome: "Every laptop is encrypted, managed and watched.",
        body: "Laptops and phones are where work happens, and where most attacks land. We set up endpoint detection and response (EDR) and mobile device management (MDM) on the tools you choose, encrypt every disk and block software nobody approved.",
        points: [
          "EDR configured on every laptop and server, with alerts that reach your team",
          "MDM for company laptops and the personal phones staff use for work",
          "Full disk encryption, so a lost laptop is not a data breach",
          "Application allowlisting and secure baselines that stop unapproved software",
        ],
        record: {
          title: "A staff laptop",
          rows: [
            { label: "Disk", value: "Encrypted", on: true },
            { label: "EDR", value: "Running", on: true },
            { label: "Unapproved apps", value: "Blocked", on: true },
            { label: "If lost", value: "Wiped remotely", on: false },
          ],
          note: "A lost laptop is an inconvenience, not a breach.",
        },
      },
      {
        id: "patching",
        title: "Risk based vulnerability and patch management",
        outcome: "The flaws attackers use first are fixed first.",
        body: "New software flaws are now turned into attacks within days, sometimes hours. We find every device and app you run, scan for known weaknesses, rank them by real risk and supervise patching until the urgent ones are closed.",
        points: [
          "An up to date list of devices, servers and software",
          "Regular vulnerability scans, ranked by how likely each flaw is to be used",
          "Critical operating system and app patches supervised to a set deadline",
          "Fixes tracked to closure, with a monthly report",
        ],
        record: {
          title: "Patch status",
          rows: [
            { label: "Critical updates", value: "Installed", on: true },
            { label: "Unknown devices", value: "None", on: true },
            { label: "Unsupported software", value: "Replaced", on: true },
            { label: "Next scan", value: "Scheduled", on: false },
          ],
          note: "The doors attackers try first are already shut.",
        },
      },
      {
        id: "network",
        title: "Network and perimeter protection",
        outcome: "Staff connect safely, and one bad device cannot reach everything.",
        body: "Old VPNs and flat office networks give anyone who gets in a clear path to everything. We manage your firewalls, replace exposed VPNs with Zero Trust Network Access (ZTNA), separate the network into zones and protect your public web apps.",
        points: [
          "Firewall rules reviewed, with admin access closed to the internet",
          "ZTNA or a secured VPN, so staff reach only the apps they need",
          "Segmentation that keeps guests, printers and servers apart",
          "A web application firewall (WAF) and protection from distributed denial of service (DDoS) attacks for public sites",
        ],
        record: {
          title: "Connecting in",
          rows: [
            { label: "Remote access", value: "ZTNA, not the old VPN", on: true },
            { label: "Guest network", value: "Kept separate", on: true },
            { label: "Firewall admin", value: "Off the internet", on: true },
            { label: "Company website", value: "Behind a WAF", on: false },
          ],
          note: "Getting in no longer means getting everywhere.",
        },
      },
      {
        id: "email",
        title: "Email and collaboration security",
        outcome: "Fake invoices and lookalike senders are stopped before anyone clicks.",
        body: "Email is still the main way in, and AI now writes the messages. We enforce DMARC, DKIM and SPF so no one can send as your domain, filter phishing and business email compromise, and open risky attachments in a sandbox first.",
        points: [
          "DMARC, DKIM and SPF set up and moved to enforcement",
          "Filtering tuned for AI written phishing and fake invoice requests",
          "Attachments and links checked in a sandbox before they reach staff",
          "Outbound rules that stop customer data being emailed out by mistake",
        ],
        record: {
          title: "Incoming email",
          rows: [
            { label: "Spoofed sender", value: "Rejected", on: true },
            { label: "Attachment", value: "Checked in a sandbox", on: true },
            { label: "Lookalike domain", value: "Flagged", on: true },
            { label: "Chat and file sharing", value: "Same rules", on: false },
          ],
          note: "The fake invoice never reaches the finance team.",
        },
      },
      {
        id: "browser",
        title: "Secure web and browser governance",
        outcome: "Browsers and AI tools only see what they should.",
        body: "Much of the working day happens in a browser, and so do many new risks: extensions that read every page, AI plugins that copy company files and sites built to steal passwords. We filter risky sites, control which extensions and AI tools can run and set safe browsing policies.",
        points: [
          "DNS and web filtering that blocks known malicious and phishing sites",
          "An approved list of browser extensions, with the rest blocked",
          "Rules for desktop AI tools and AI plugins that touch company files",
          "Browser settings managed centrally, on office and home laptops",
        ],
        record: {
          title: "The browser",
          rows: [
            { label: "Unknown extensions", value: "Blocked", on: true },
            { label: "Phishing sites", value: "Filtered", on: true },
            { label: "AI tools", value: "Approved list only", on: true },
            { label: "Home laptops", value: "Same policy", on: false },
          ],
          note: "Unapproved AI tools stay out of company files.",
        },
      },
      {
        id: "backup",
        title: "Backup and infrastructure resilience",
        outcome: "There is always a clean copy, and you know it restores.",
        body: "Ransomware goes after backups first. We keep immutable, isolated copies of your important systems and data, harden the servers they depend on and test recovery, so getting back to work is a routine, not a gamble.",
        points: [
          "Immutable backups that cannot be changed or deleted, even by an admin",
          "An offline or isolated copy kept apart from your main accounts",
          "Disaster recovery steps written down and tested on a schedule",
          "Core servers and network devices hardened to a secure baseline",
        ],
        record: {
          title: "Backups",
          rows: [
            { label: "Server backups", value: "Immutable", on: true },
            { label: "Offline copy", value: "Kept apart", on: true },
            { label: "Restore test", value: "Passed this quarter", on: true },
            { label: "Recovery steps", value: "Written down", on: false },
          ],
          note: "Recovery is a routine, not a gamble.",
        },
      },
    ],
  },

  steps: {
    lead: "Three steps, at your pace.",
    rest: "Each one leaves your setup stronger.",
    resultLabel: "You get",
    items: [
      {
        title: "Assess and baseline",
        body: "We list your devices, networks, email and backups, compare each with a secure baseline and rank the gaps by business risk, not by how technical they sound.",
        result: "A baseline report and a prioritised plan",
      },
      {
        title: "Harden endpoints, networks and email",
        body: "We switch on and configure the controls in the right order, quick wins first, and document every change for your team.",
        result: "Hardened systems and a record of each change",
      },
      {
        title: "Supervise patching and resilience",
        body: "We supervise patching, review settings every quarter, test restores and help you answer customer security questionnaires with evidence.",
        result: "Ongoing protection and evidence on request",
      },
    ],
  },

  benefits: {
    lead: "Key benefits for your business.",
    rest: "Stable systems, fewer surprises.",
    // 123RF image 187928531, Standard licence
    image: {
      src: "/images/infrastructure-security-benefits.jpg",
      alt: "A team lead standing in front of colleagues at work",
      position: "object-[35%_30%]",
    },
    items: [
      {
        title: "Fewer disruptions",
        body: "Patched, hardened devices and networks stop the most common attacks early, and tested backups get you running again quickly if one gets through.",
      },
      {
        title: "Ready for the PDPA",
        body: "Encryption, patching and backups that support the Protection Obligation. We help you prepare; we never promise compliance.",
      },
      {
        title: "Safe hybrid work",
        body: "Your team works securely from the office, from home or on the road, on devices you manage.",
      },
      {
        title: "Ready for larger contracts",
        body: "Preparation for CSA’s Cyber Essentials or Cyber Trust mark, which enterprise and government buyers increasingly expect from their suppliers.",
      },
      {
        title: "Independent advice",
        body: "We are not partnered with any security or hardware vendor, so our advice fits your setup and budget. We do not offer penetration testing; where you need it, we help you choose a CSA licensed provider.",
      },
    ],
    link: { label: "See Threat Monitoring", href: "/services/threat-monitoring-incident-response" },
  },

  cta: {
    title: "Know how strong your foundations are.",
    body: "Book an Infrastructure Posture Review: a 30 minute call on your devices, networks, email and backups. We then show you the few changes that will protect you most.",
    action: { label: "Book your posture review", href: REVIEW },
    whitepaper: {
      label: "Download the whitepaper",
      href: "/downloads/eastwards-infrastructure-security-whitepaper.pdf",
    },
    // 123RF image 189651983, Standard licence
    image: {
      src: "/images/infrastructure-security-cta.jpg",
      alt: "Two colleagues reviewing a report together",
      position: "object-[70%_15%]",
    },
  },
} as const;
