---
title: eastwards.co deploys from Hostinger when main is pushed to both GitHub remotes
author: Wajiha-kulsum
date: 2026-11-19
branch: chore/npm-advisories-on-main
cost: { minutes: 20, tokens: 306105 }
id: l-2a1794c1
scope: repo
status: active
src: agent
touches:
  - components/about/AboutPage.tsx
  - components/careers/CareersPage.tsx
  - lib/about.ts
  - scripts/vercel-deploy-wizard.sh
  - components/ui/text-animate.tsx
---

## Decided
- eastwards.co is a Node.js (Next.js) site on Hostinger, served through Hostinger's CDN (response headers `platform: hostinger`, `server: hcdn`). It goes live by pushing `main` to both GitHub remotes, `origin` (wajiha-kulsum/eastwards) and `eastwards` (eastwards-tech/eastwards-website); Hostinger rebuilds on the push. The About page showed the change in about 30s; Careers lagged a little longer behind the CDN cache.
- The Hostinger connector in this setup can't see the site ("No website found for domain: eastwards.co"), so the hosting account is a different one. Confirm a deploy by fetching the live page, not through the connector.
- The client set exact line breaks for the About hero: "Guiding / Enterprises Towards / Intelligent Growth." The breaks are newlines in the title string. TextAnimate keeps the whitespace between words as plain text inside a `whitespace-pre-wrap` element, so a "\n" forces a break and word-by-word animation still works.
- "Our Approach" is in brand blue (`text-primary`) and "Your Partner in Growth" sits on the next line, with no colon. The client asked for the second line in "white". It uses `text-ink`, which is white in dark mode, because pure white would vanish on the light theme.

## Tried and ruled out
- `scripts/vercel-deploy-wizard.sh`: the site isn't on Vercel any more; DNS points at Hostinger.
- A `max-w-[15ch]` cap on the hero headline. It splits "Enterprises Towards" onto two lines, so it was removed.

## Watch out
- Which of the two remotes Hostinger builds from isn't confirmed; both have been pushed together every time. Keep them in step.

In the code: git remotes `origin` and `eastwards`, `scripts/vercel-deploy-wizard.sh`.
- On phones (375px) the display-size headline still breaks between "Enterprises" and "Towards". Keeping them together there would need a much smaller headline.

In the code: lib/about.ts (hero.title with \n, approach.title + approach.tagline), components/about/AboutPage.tsx (hero h1, approach h2 with two TextAnimate spans), components/ui/text-animate.tsx.
