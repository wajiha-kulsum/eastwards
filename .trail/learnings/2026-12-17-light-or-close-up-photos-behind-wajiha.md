---
title: "Light or close-up photos behind service page text get a deeper scrim per page, and the closing text narrows at 1024"
author: Wajiha-kulsum
date: 2026-12-17
branch: feat/consulting-managed-it-pages
cost: { minutes: 59, tokens: 1036203 }
id: l-562124cc
scope: repo
status: active
src: agent
touches:
  - components/services/ApplicationSecurityPage.tsx
  - components/services/PillarPage.tsx
  - lib/application-security.ts
  - lib/cloud-security.ts
  - lib/governance-risk-compliance.ts
  - lib/identity-security.ts
  - lib/infrastructure-security.ts
  - lib/threat-monitoring.ts
  - public/downloads/eastwards-application-security-whitepaper.pdf
  - public/downloads/eastwards-cloud-security-whitepaper.pdf
---

## Decided
- A hero photo that is lighter than usual gets a deeper scrim in its own copy file (the `hero.scrim` string), not a change to the shared default, so the other pages keep their look. Consulting and Managed IT both needed it: the last words of the headline sat on a white shirt or a bright wall.
- The closing band paragraph is capped narrower between 1024 and 1279 (`lg:max-xl:max-w-[38ch]`), because at 1024 the 46ch line ran into the face of a person placed in the right half of the photo.
- Four phase cards sit side by side only from 1280; at 1024 four columns are too narrow for the "You get" box, so they stack like three do below 1024.

## Tried and ruled out
- A close-up face (123RF 159645860) as the consulting hero: at 1440 the headline crossed the face. It became the closing band photo, where the text sits left of the face, and the laptop shot (191939878) became the hero. Swapped photos get new file names, because the dev server caches optimised images by URL.

## Watch out
- Check the hero at 1440 and the closing band at 1024 and 375 after any photo change: the closing band text covers more of the photo at 1024 than at 1440.

In the code: lib/strategic-consulting.ts and lib/managed-it-support.ts (hero.scrim), components/services/PillarPage.tsx (#review paragraph), components/services/ProcessSteps.tsx (COLUMNS).
