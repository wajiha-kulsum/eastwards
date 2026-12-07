---
title: "Every photo on the site is a licensed 123RF photo, used once"
author: Wajiha-kulsum
date: 2026-11-25
branch: feat/ai-security-page
cost: { minutes: 121, tokens: 2384498 }
id: l-c7a14b06
scope: repo
status: active
src: agent
touches:
  - GLOSSARY.md
  - app/globals.css
  - app/page.tsx
  - "app/services/[slug]/page.tsx"
  - app/services/page.tsx
  - components/services/AiSecurityInteractive.tsx
  - components/services/AiSecurityPage.tsx
  - components/services/ServicePage.tsx
  - lib/ai-security.ts
---

## Decided
- The client has a 123RF PLUS subscription (unlimited standard licence downloads) and wants every photo on the site to come from it, with no photo used twice anywhere. Each spot gets its own file named after the spot (about-cloud.jpg, csr-inclusion.jpg and so on), so a repeat is easy to spot.
- Brand graphics that are not photos stay as they are: the logo, the home hero tile artwork, the partner logos and the three core value renders.
- The home "features" list of six service cards with images was never rendered, so it was deleted along with its images instead of being given new photos.

## Tried and ruled out
- Calling 123RF's download endpoint directly to batch the downloads: it is private and their terms may not allow it, so each file went through the normal page flow.

## Watch out
- In the built in browser pane, finished downloads can sit as .tmp files and get renamed later, so a file that arrives after the next click can be the previous photo. Check the downloaded image's dimensions against the size the page lists before filing it.
- Next.js serves photos through /_next/image with the path URL encoded, so a check for "/images/" in img src finds nothing unless the URL is decoded first.
- An SVG export from the design tool can hide a raster photo inside it (data:image/jpeg). The old partners strip (partnerhip.svg) did, and it was not from 123RF; it is now partners-strip.jpg (123RF 251699917). When auditing, grep SVGs for data:image too.
- The 123RF download modal sometimes picks the largest size (8192px) even after a size click; resize to about 2500px with sharp before committing.

In the code: public/images/*.jpg, lib/about.ts, lib/careers.ts, lib/responsibility.ts, lib/legal.ts, lib/content.ts (contact), lib/ai-security.ts.
