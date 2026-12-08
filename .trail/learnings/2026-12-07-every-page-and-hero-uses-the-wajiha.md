---
title: "Every page and hero uses the same calm motion, built on CSS and one small vanilla module"
author: Wajiha-kulsum
date: 2026-12-07
branch: feat/application-security-page
cost: { minutes: 23, tokens: 181055 }
id: l-febd76d9
scope: repo
status: active
replaces: l-34994968
src: agent
touches:
  - app/globals.css
  - app/layout.tsx
  - components/MotionEngine.tsx
  - components/Navbar.tsx
  - components/about/AboutPage.tsx
  - components/about/CapabilityStack.tsx
  - components/careers/CareersPage.tsx
  - components/responsibility/PillarNav.tsx
  - components/responsibility/ResponsibilityPage.tsx
---

## Decided
- Motion is plain CSS plus one small vanilla module, on every page. `motion` (Framer) and `lenis` were removed: Framer kept content hidden until hydration, and Lenis replaced native scrolling.
- One curve everywhere, `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`. Hovers take 200ms, entrances 800ms, and the hero wipe 1000ms on `--ease-in-out`.
- Every hero has the opening moment, the home hero included (the client asked for it site wide). The photo or dot field is drawn in eastward, then the headline words rise, then the lede and actions.
- Dot field heroes (Partners, the services index, template service pages) use `.hero-wipe`, which wipes without zooming. The logo mark fades without moving, because the lattice snap measures its position on mount.
- Hidden states all depend on `<html data-motion>`, set by a head script unless reduced motion is on. Without JS, with reduced motion on, or in print, pages show their final state.

In the code: lib/motion.ts, lib/reveal.ts (`reveal(i, step)`), components/ui/Words.tsx (`TwoToneWords`), app/globals.css "Motion" block, app/layout.tsx `MOTION_ON`.
- Hostinger builds eastwards.co from `wajiha-kulsum/eastwards` (the `origin` remote), branch `main`, through its GitHub auto-deployment. This settles which remote the 19 November learning left open. `eastwards-tech/eastwards-website` main is still pushed to match, to keep the two in step.
- Merging a PR into `origin` main is what starts the build. A deploy takes about a minute: npm install, `next build --webpack`, publish, restart.

In the code: git remotes `origin` and `eastwards`. Hostinger operations `hosting_get-deployment` (domain eastwards.co) and `hosting_deploy` (git wajiha-kulsum/eastwards, branch main, type nodejs).

## Tried and ruled out
- Starting the reveal watcher straight from a root useEffect: it marked `data-shown` before page segments hydrated, which caused hydration mismatches. It now waits for requestIdleCallback.
- Wrapping a group in `reveal()` when its paragraphs are already InkText: the nested travel doubles to 48px.
- Judging a deploy from the live page alone. A push build can fail at "Failed to clone the repository", before any compiling, and the site just keeps serving the old build with no sign of why. Redeploying the same branch with `hosting_deploy` builds and publishes it in about a minute.

## Watch out
- Put `key` before `{...reveal(i)}` in lists.
- First-screen content should use `data-reveal="load"`, not `"view"`, or it waits for the idle watcher.
- To test reveals in the hidden preview pane, scroll each element into view and wait: frames there are throttled, so a fast scroll skips elements.
- The Hostinger connector can now see the site (it once said "No website found"). After a merge, read the build state with `hosting_get-deployment` instead of guessing from the page.
- A clone failure right after a merge looks transient. Redeploy the same branch before changing anything.
