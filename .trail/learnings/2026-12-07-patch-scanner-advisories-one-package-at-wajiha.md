---
title: "Patch scanner advisories one package at a time, and never merge Dependabot major upgrades unreviewed"
author: Wajiha-kulsum
date: 2026-12-07
branch: fix/flatted
cost: { minutes: 27, tokens: 342103 }
id: l-c5a9e2ec
scope: repo
status: active
src: agent
touches:
  - package-lock.json
  - ".github/dependabot.yml"
  - components/services/DataSecurityPage.tsx
  - lib/data-security.ts
  - public/downloads/eastwards-data-security-whitepaper.pdf
  - "app/services/[slug]/page.tsx"
  - components/services/AiSecurityPage.tsx
  - components/services/PhotoHero.tsx
  - components/services/RecordJourney.tsx
  - components/ui/framed.tsx
---

## Decided
- The client's vulnerability scanner reads a newer advisory feed than npm audit, GitHub advisories and OSV. Its flatted 3.4.4 findings were in none of them, so "npm audit: 0" does not mean the scanner is clean. Fix each package it names, using the version it says to upgrade to.
- Patch with `npm update <pkg>` so the lockfile moves inside the existing semver range. Every advisory so far (cross-spawn, minimatch, js-yaml, undici, flatted) came in through dev tools (eslint, typescript-eslint, shadcn), not the live server.
- Dependabot alerts and security update PRs are on for wajiha-kulsum/eastwards (repo settings), plus a weekly grouped minor/patch version update.

## Tried and ruled out
- A full `npm update` to clear everything at once: it moved 243 packages, including motion 14.1 to 14.14 and lucide-react 1.58 to 1.88, which risks visible animation and icon changes. Reverted.
- An `ignore` rule for semver-major updates in the Dependabot config: GitHub's docs only say `update-types` skips security updates for `allow`, not for `ignore`, so it might block security fixes. Not added.

## Watch out
- Dependabot opens major upgrade PRs (TypeScript 7, ESLint 10, @types/node 26). Close them, don't merge: Hostinger builds and runs on Node 22, so Node 26 types allow code that fails there. Passing checks (Vercel build) do not prove the site looks right.
- Branch protection on main (no deletion, no force push) is a ruleset on wajiha-kulsum/eastwards. The eastwards-tech/eastwards-website copy can't have rules on the free plan, and Hostinger does not deploy from it.

In the code: package-lock.json, .github/dependabot.yml; Hostinger deploys from wajiha-kulsum/eastwards branch main (hosting_get-deployment).
