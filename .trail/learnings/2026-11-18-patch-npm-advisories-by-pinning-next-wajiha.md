---
title: "Patch npm advisories by pinning Next and scoping one override, not by downgrading the CLI"
author: Wajiha-kulsum
date: 2026-11-18
branch: chore/npm-advisories-on-main
cost: { minutes: 489, tokens: 5238006 }
id: l-b4c098ff
scope: repo
status: active
src: agent
touches:
  - package-lock.json
  - package.json
  - app/api/csr/route.ts
  - app/globals.css
  - app/page.tsx
  - app/services/page.tsx
  - components/DotHero.tsx
  - components/about/AboutPage.tsx
  - components/careers/CareersPage.tsx
  - components/contact/ContactPage.tsx
---

## Decided
Fix the npm advisories by pinning next to the patched 16.4.6 release and adding one minimatch override scoped to @ts-morph/common. Leave the shadcn CLI at 4.22.1. The site never imports shadcn, so its dev-tool chain is the only place these packages sit. Why: the audit's suggested fix (npm audit fix --force) downgrades shadcn to 1.0.0, and a global minimatch override would move eslint's minimatch 3 users to a major version.
In the code: package.json "next" pinned exact at 16.4.6; package.json "overrides" maps "@ts-morph/common" to minimatch "^11.0.1".

## Tried and ruled out
- npm audit fix --force: proposes the shadcn 1.0.0 downgrade, which is not a real fix.
- shadcn 4.23.0: still flagged by the ts-morph advisory, so the bump was reverted.

## Watch out
- minimatch 11 needs Node 20 or newer. Check the Node version the Hostinger build uses.
- The fix was verified with npm audit, typecheck, lint and the production build, not in a browser.
- A build failed once earlier in the same session and its cause was not captured. Later builds passed with the same package.json.
