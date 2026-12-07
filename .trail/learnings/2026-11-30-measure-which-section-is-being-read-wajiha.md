---
title: Measure which section is being read on scroll instead of observing it
author: Wajiha-kulsum
date: 2026-11-30
branch: fix/remove-microsoft-partner-claim
cost: { minutes: 235, tokens: 1840933 }
id: l-0b9fc210
scope: repo
status: active
src: agent
touches:
  - lib/ai-security.ts
  - public/downloads/eastwards-ai-security-whitepaper.pdf
  - app/partners/page.tsx
  - components/Hero.tsx
  - components/legal/LegalPage.tsx
  - components/responsibility/PillarNav.tsx
  - components/services/AiSecurityInteractive.tsx
  - components/services/AiSecurityPage.tsx
  - lib/about.ts
  - lib/careers.ts
---

## Decided
- The sticky section bar and the customer record on Data Security pick the last section whose top has passed a line on the screen, measured on every scroll and resize, because that gives the right answer however the visitor got there.
  In the code: `components/responsibility/PillarNav.tsx` (line at 30% of the viewport) and `components/services/RecordJourney.tsx` (50%).
## Tried and ruled out
- IntersectionObserver with a thin reading band: a jump, the End key or a fast scroll skips sections without ever entering the band, so the old section stayed marked. It was wrong in 23 of 196 checks across Data Security, AI Security and CSR.
## Watch out
- Slow scrolling alone hides this fault on desktop. Test with the End and Home keys and with direct jumps as well.
