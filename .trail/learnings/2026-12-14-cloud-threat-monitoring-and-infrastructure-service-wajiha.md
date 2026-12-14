---
title: "Cloud, Threat Monitoring and Infrastructure service pages share one component, with copy and photo crops kept as data"
author: Wajiha-kulsum
date: 2026-12-14
branch: feat/threat-infrastructure-pages
cost: { minutes: 146, tokens: 2186199 }
id: l-7f34e90e
scope: repo
status: active
src: agent
touches:
  - "app/services/[slug]/page.tsx"
  - components/services/CloudSecurityPage.tsx
  - lib/cloud-security.ts
  - lib/content.ts
  - public/images/cloud-security-benefits.jpg
  - public/images/cloud-security-cta.jpg
  - public/images/cloud-security-hero.jpg
  - public/images/cloud-security-overview.jpg
  - collateral/work/identity-security/body.html
  - collateral/work/grc-ai-governance/body.html
---

## Decided
- The Cloud Security, Threat Monitoring and Infrastructure Security pages render through one shared component. Each page differs only in its copy file: hero, overview, the example record items, steps, benefits, call to action, and the Tailwind photo crop classes and hero scrim. Why: the three pages have the same structure, and a copied component per service would drift apart.
- The Threat Monitoring and Infrastructure pages offer no managed SOC monitoring and no penetration testing, because both need a CSA licence. They say Eastwards helps clients choose a CSA licensed provider. The briefs' grace period date (30 June 2027) is wrong, so the pages cite no date.
- Following the Cloud page, the call to action drops "complimentary" and "free" ("Book a readiness review", "Book a posture review").

## Watch out
- Crop classes such as object-[70%_15%] now live in lib/*.ts. Tailwind finds them there only as complete literal strings, so never build one from parts.
- The example record is reused by every page: a fifth or sixth item works (Infrastructure has six), but keep three rows marked `on` and one unmarked, as Cloud does.

In the code: components/services/PillarPage.tsx (shared page, PillarPageContent type), lib/cloud-security.ts, lib/threat-monitoring.ts, lib/infrastructure-security.ts, OWN_PAGE in app/services/[slug]/page.tsx. components/services/CloudSecurityPage.tsx was deleted.
