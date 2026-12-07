---
title: "Application Security is its own page built from the Data Security parts, and never claims company certifications"
author: Wajiha-kulsum
date: 2026-12-07
branch: feat/data-security-whitepaper
cost: { minutes: 14, tokens: 252260 }
id: l-7ed6dc76
scope: repo
status: active
src: agent
touches:
  - components/services/DataSecurityPage.tsx
  - lib/data-security.ts
  - public/downloads/eastwards-data-security-whitepaper.pdf
  - "app/services/[slug]/page.tsx"
  - components/services/AiSecurityPage.tsx
  - components/services/PhotoHero.tsx
  - components/services/RecordJourney.tsx
  - components/ui/framed.tsx
  - lib/content.ts
  - lib/service-groups.ts
---

## Decided
- The Application Security & DevSecOps service page is its own page (like AI Security and Data Security), not the shared plain service template. It reuses the Data Security parts: the photo hero, the section bar, the three step cards and the "example beside the services" panel, here an example release instead of a customer record.
- The step cards and the example panel were made shared components so both pages stay identical in look; the panel now takes its items and label as props and shows optional bullet points.
- The client's brief forbids company certification claims (ISO 27001, SOC 2, CSA marks) and badge placeholders. Trust comes from OWASP, NIST and CIS practice, NDA handling and the evidence handed over. Eastwards is described as an engineering partner, never an auditor or certifying body.
- Regulatory dates (CII Code of Practice from 29 July 2026, duties by 29 July 2027, MAS AI guidelines from 7 October 2027, PDPA 3 calendar days) come from the sources cited in the Application Security whitepaper.
## Tried and ruled out
- Keeping the old copy: it used the retired DREAD model, "CD/CD", "false detections", an offshore assets line and an ISO 27001 / SOC Type 2 facility claim, all removed at the client's request.
## Watch out
- With bullet points the capability rows grow past their minimum height, so they need their own vertical padding on wide screens or they run together.
- "Shift left" may appear at most twice on the page; it is used once.
In the code: components/services/ApplicationSecurityPage.tsx, lib/application-security.ts, components/services/ProcessSteps.tsx, components/services/RecordJourney.tsx.
