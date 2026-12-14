---
title: "Service page hero and closing photos need the person in the right third, checked at 1024 as well as 1440"
author: Wajiha-kulsum
date: 2026-12-14
branch: feat/identity-grc-pages
cost: { minutes: 1, tokens: 2826 }
id: l-565c85ef
scope: repo
status: active
src: agent
touches:
  - components/services/PillarPage.tsx
  - lib/identity-security.ts
  - lib/governance-risk-compliance.ts
---

## Decided
- On the shared service pages the hero headline covers about the left 72% of the photo and the closing band text about the left 50% at 1440. At 1280 and 1024 the text takes a larger share, so a photo that clears at 1440 can put the headline across a face at 1024.
- Pick hero and closing photos whose person sits in the right third of the full photo, then check every page at 1440, 1280, 1024 and 375 before calling it done.
- A replaced photo gets a new file name, so the change shows straight away.

## Tried and ruled out
- Judging placement from 123RF thumbnails: they are cover crops, and one that looked right weighted was centred in the full photo. Open the photo page preview instead.
- Overwriting a photo under the same name: the dev server kept serving its cached optimised copy, and clearing `.next/dev/cache/images` needs a removal that is blocked here.

## Watch out
- Four photos were swapped on the Identity Security and GRC pages for this reason (two closing bands passed at 1440 and failed at 1024).
- The closing band button needs `px-5` on phones: "Book your readiness review" wrapped to two lines at 375 with `px-7`.

In the code: components/services/PillarPage.tsx (hero and `#review` band, closing button padding), `image.position` crop classes in lib/identity-security.ts and lib/governance-risk-compliance.ts.
