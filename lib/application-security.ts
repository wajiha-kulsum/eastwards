/* Copy for /services/application-security, from the client's 2027 brief.
   Plain words, no dashes, no prices and no company certifications: trust
   comes from process, open standards and the evidence we hand over.
   Eastwards builds and documents controls; it never audits or certifies.
   Regulatory dates match the Application Security whitepaper's sources (CSA's
   CII Code of Practice 2026, the Cybersecurity (Amendment) Act and MAS's
   Guidelines on AI Risk Management). "Shift left" is used at most twice. */

const REVIEW = "/contact?requirement=Cybersecurity";

export const applicationSecurity = {
  hero: {
    title: "Ship secure code at full speed.",
    highlight: "Hand every buyer the proof.",
    lede: "Senior security engineers build threat modelling, dependency checks and application testing into your CI/CD pipeline, then document the controls your customers and regulators ask about.",
    primary: { label: "Book a readiness review", href: REVIEW },
    secondary: { label: "See the five capabilities", href: "#capabilities" },
    aside:
      "Right sized DevSecOps for SMEs, SaaS teams, fintechs and enterprise vendors in Singapore. You work directly with senior engineers, get quick turnaround and agree a clear quote before work starts.",
    // 123RF image 122171791, Standard licence
    image: {
      src: "/images/appsec-hero.jpg",
      width: 2508,
      height: 1672,
      alt: "A developer reviewing code across two screens",
    },
  },

  challenge: {
    lead: "Basic scans no longer cover it.",
    rest: "The risk now lives in your code, your APIs and your suppliers.",
    points: [
      {
        title: "Your APIs are the front door",
        body: "Every cloud service, partner integration and mobile app adds endpoints. One missing authorisation check exposes every record behind it, and a perimeter firewall never sees the request.",
      },
      {
        title: "AI writes code faster than anyone reviews it",
        body: "Coding assistants help a lean team ship more, and pull in open source packages nobody checked. Unreviewed logic and unknown dependencies can reach production in a single merge.",
      },
      {
        title: "Buyers now ask for evidence",
        body: "CSA’s Code of Practice for Critical Information Infrastructure took effect on 29 July 2026, and CII owners stay accountable for what they outsource. Expect security clauses, questionnaires and requests for an SBOM before you sign.",
      },
    ],
    // 123RF image 163236212, Standard licence
    image: {
      src: "/images/appsec-challenge.jpg",
      alt: "Lines of pipeline code on a dark screen",
    },
  },

  nav: {
    label: "On this page",
    items: [
      { id: "approach", label: "How we work" },
      { id: "capabilities", label: "Capabilities" },
      { id: "compliance", label: "Compliance" },
      { id: "why", label: "Why Eastwards" },
      { id: "review", label: "Readiness review" },
    ],
    action: { label: "Book a review", href: REVIEW },
  },

  approach: {
    lead: "Three steps, inside your sprints.",
    rest: "Each one ends with something your team can use.",
    resultLabel: "You get",
    steps: [
      {
        title: "Assess and threat model",
        body: "We map your architecture, data flows and APIs, threat model them with your engineers using STRIDE or PASTA, and rank the risks with OWASP Risk Rating.",
        result: "A ranked risk register and fix plan",
      },
      {
        title: "Embed and automate in CI/CD",
        body: "We add tuned checks to the IDE and the pipeline: SAST, SCA, secret scanning and Infrastructure as Code checks, behind gates your developers agree to.",
        result: "Guardrails that run on every merge",
      },
      {
        title: "Validate, govern and monitor",
        body: "We test the running application and its APIs, triage every finding and keep your dashboards and evidence current as you ship.",
        result: "Audit ready reports and dashboards",
      },
    ],
  },

  /* Five capabilities. Each carries what one example release looks like once
     that capability is in place; `on` marks what the control did. */
  capabilities: {
    lead: "Five capabilities, one release.",
    rest: "Follow it down the page and see what each one catches.",
    example: "Example release",
    items: [
      {
        id: "threat-modelling",
        title: "Threat modelling and secure design",
        outcome: "Design flaws are fixed before anyone writes the code.",
        body: "We bring threat modelling into architecture reviews and sprint planning, while a security decision is still cheap to change. This is shift left done properly: early, and kept short.",
        points: [
          "STRIDE and PASTA workshops with your architects and engineers",
          "Risks rated with the OWASP Risk Rating methodology, in business terms",
          "Abuse cases and security requirements added to your backlog",
          "Secure design reviews for new features, APIs and integrations",
        ],
        record: {
          title: "Design review: payments API",
          rows: [
            { label: "Threat model", value: "Complete", on: true },
            { label: "Access per record", value: "Designed in", on: true },
            { label: "Rate limiting", value: "In the backlog", on: true },
            { label: "Risk rating", value: "Agreed", on: false },
          ],
          note: "Fixed on the whiteboard, not in production.",
        },
      },
      {
        id: "supply-chain",
        title: "Open source and supply chain security",
        outcome: "You fix the vulnerable code you actually call.",
        body: "Software composition analysis runs on every build, and reachability analysis filters out the CVEs your code never touches.",
        points: [
          "An SBOM generated automatically for every release",
          "Reachability analysis that separates exploitable CVEs from noise",
          "Licence compliance checks on every open source package",
          "Artifact signing and build provenance your customers can verify",
        ],
        record: {
          title: "Dependencies in this build",
          rows: [
            { label: "SBOM", value: "Generated", on: true },
            { label: "CVE in code you call", value: "Fix first", on: true },
            { label: "CVE in unused code", value: "Deprioritised", on: false },
            { label: "Release artifact", value: "Signed", on: true },
          ],
          note: "Fewer alerts, and the right ones.",
        },
      },
      {
        id: "testing",
        title: "Continuous code, cloud and API testing",
        outcome: "Real issues surface, and the noise stays out of the way.",
        body: "SAST, DAST and IAST run in the IDE and the CI/CD pipeline, alongside targeted web, mobile and API security testing of the running application.",
        points: [
          "SAST, DAST and IAST tuned to your languages and frameworks",
          "Secret scanning that stops credentials before they reach the repository",
          "Infrastructure as Code checks for cloud and container settings",
          "Web, mobile and API security testing, with coordinated VAPT delivery when you need it",
        ],
        record: {
          title: "Checks on this merge",
          rows: [
            { label: "Static analysis", value: "Passed", on: false },
            { label: "API key in commit", value: "Blocked", on: true },
            { label: "Public storage bucket", value: "Flagged", on: true },
            { label: "API authorisation test", value: "Passed", on: false },
          ],
          note: "Caught in review, not by a customer.",
        },
      },
      {
        id: "ai",
        title: "AI and LLM application security",
        outcome: "Your AI features do only what you intended.",
        body: "MLSecOps for the AI you build on: we secure AI assisted code, RAG pipelines, LLM integrations and AI agents against the attacks made for them.",
        points: [
          "Review of AI assisted code and the packages it suggests",
          "Testing for prompt injection, typed directly or hidden in documents",
          "Controls that stop sensitive data leaking through prompts and answers",
          "Least privilege tool and API access for agents, with approval for risky actions",
        ],
        record: {
          title: "AI support assistant",
          rows: [
            { label: "Hidden instruction", value: "Ignored", on: true },
            { label: "Customer data in reply", value: "Masked", on: true },
            { label: "Refund over the limit", value: "Needs approval", on: true },
            { label: "Database access", value: "Read only", on: false },
          ],
          note: "Tested before your customers try it.",
        },
      },
      {
        id: "vulnerability-management",
        title: "Risk based vulnerability management",
        outcome: "Every finding has an owner, a priority and a date.",
        body: "We bring every tool’s findings into one application security posture view (ASPM), then rank what is left by CVSS v4.0, exploitability and business impact.",
        points: [
          "Correlation and deduplication across scanners and tests",
          "Runtime and exploitability context on every finding",
          "False positives triaged by a senior engineer",
          "Dashboards for developers and executives, and audit ready reports",
        ],
        record: {
          title: "This week’s findings",
          rows: [
            { label: "Duplicates", value: "Merged", on: true },
            { label: "False positives", value: "Closed", on: true },
            { label: "Exploitable in production", value: "This sprint", on: true },
            { label: "Low risk", value: "Scheduled", on: false },
          ],
          note: "One list, in the order that matters.",
        },
      },
    ],
  },

  compliance: {
    lead: "Evidence for Singapore’s rules.",
    rest: "We build the controls. Your assessors judge them.",
    note: "Eastwards is an engineering partner, not an auditor or a certifying body. Here is how our deliverables support the technical evidence each framework asks for.",
    asksLabel: "What it asks for",
    deliverLabel: "What we hand you",
    items: [
      {
        name: "PDPA",
        asks: "Reasonable security arrangements for personal data, and notifying the PDPC within 3 calendar days of assessing a breach as notifiable.",
        deliver: "Secure design records, access and encryption checks in the pipeline, tested APIs and a rehearsed path from detection to notification.",
      },
      {
        name: "Cybersecurity (Amendment) Act and CII Code of Practice 2026",
        asks: "CII owners follow OWASP or equivalent guidance for web applications, verify application integrity and test regularly. They remain accountable for what they outsource, with further duties due by 29 July 2027.",
        deliver: "SBOMs, signed artifacts, testing reports mapped to OWASP and an incident runbook, ready for a CII owner’s supplier terms.",
      },
      {
        name: "Cyber Essentials and Cyber Trust mark",
        asks: "CSA’s marks for organisations, built on controls such as secure configuration, updates, access control and incident response.",
        deliver: "The technical controls and evidence behind those questions, in place before your assessment by an independent assessor.",
      },
      {
        name: "MAS TRM Guidelines and Guidelines on AI Risk Management",
        asks: "Financial institutions manage the risk in the technology and AI they buy. From 7 October 2027 that includes an inventory and risk assessment of AI inside vendor services.",
        deliver: "Secure development evidence, test results and an AI inventory with clear limits, so your bank and insurer clients can finish due diligence.",
      },
    ],
  },

  why: {
    lead: "Why Eastwards.",
    rest: "Senior engineers who work inside your stack.",
    // 123RF image 152651166, Standard licence
    image: {
      src: "/images/appsec-why.jpg",
      alt: "Two engineers bump fists beside a screen of code",
    },
    items: [
      {
        title: "Senior engineers, hands on",
        body: "The engineers who scope your work are the ones who do it, and you reach them directly.",
      },
      {
        title: "No bloated overhead",
        body: "Focused engagements, sized for lean teams, with a clear scope and quote before work starts.",
      },
      {
        title: "Fits the stack you already run",
        body: "We work in your Git platform, CI/CD tooling, cloud and issue tracker, rather than replacing them.",
      },
      {
        title: "Built on open standards",
        body: "Practice aligned with OWASP, NIST and CIS, delivered under strict NDA with careful handling of your code and data.",
      },
      {
        title: "AppSec and Data Security together",
        body: "One partner for your code, your pipeline and the data they handle.",
      },
    ],
    link: { label: "See Data Security", href: "/services/data-security" },
  },

  cta: {
    title: "Find the gaps before your next security review.",
    body: "Book an AppSec and CI/CD Readiness Review. You will see where your pipeline stands, which gaps matter most to your buyers and regulators, and what to fix first.",
    action: { label: "Book your readiness review", href: REVIEW },
    whitepaper: {
      label: "Download the whitepaper",
      href: "/downloads/eastwards-application-security-whitepaper.pdf",
    },
    // 123RF image 184886419, Standard licence
    image: {
      src: "/images/appsec-cta.jpg",
      alt: "A team planning together at laptops in a sunlit office",
    },
  },
} as const;
