---
title: "Check a 123RF photo's licence type before downloading it, because editorial photos come in two types"
author: Wajiha-kulsum
date: 2026-12-07
branch: feat/data-security-whitepaper
cost: { minutes: 1, tokens: 3161 }
id: l-497e0728
scope: repo
status: active
src: agent
touches:
  - lib/data-security.ts
  - lib/ai-security.ts
  - lib/about.ts
---

## Decided
- Only commercial 123RF photos go on the site or in collateral. Read `props.pageProps.media.file_type` from the photo page's `__NEXT_DATA__`: 20 and 0 are commercial, 21 and 4 are editorial and must not be used. 21 was confirmed on 126848887, whose page shows "For Editorial Use Only"; 0 was confirmed commercial on 301129412, which is on the site.
- Read the photo title too: a "Singapore" search returned a Qingdao skyline (187490621).
## Tried and ruled out
- Searching the fetched page HTML for "For Editorial Use Only": the words are in every page's markup, so every photo looks editorial. The visible label is drawn after the page loads.
- Treating only type 4 as editorial: type 21 is editorial too, and Singapore skyline searches are mostly type 21.
## Watch out
- All photo numbers used so far are type 0 or 20, except 37856061 (type 21), which is retired and must stay out.
In the code: the 123RF number sits beside each photo src, for example in lib/data-security.ts, lib/ai-security.ts and lib/about.ts.
