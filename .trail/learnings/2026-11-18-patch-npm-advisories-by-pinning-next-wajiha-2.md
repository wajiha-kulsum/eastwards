---
title: "Patch npm advisories by pinning Next and scoping one override, not by downgrading the CLI"
author: Wajiha-kulsum
date: 2026-11-18
branch: chore/npm-advisories-on-main
cost: { minutes: 119, tokens: 1624800 }
id: l-1621e7f1
scope: repo
status: active
replaces: l-b4c098ff
src: agent
touches:
  - package.json
  - package-lock.json
  - components/about/AboutPage.tsx
  - lib/about.ts
  - components/careers/CareersPage.tsx
  - collateral/eastwards-ai-security-brochure.html
  - app/globals.css
  - app/layout.tsx
  - app/fonts/InterDisplay-Bold.woff2
  - public/images/logo.svg
---

## Decided
Fix the npm advisories by pinning next to the patched 16.4.6 release, letting the shadcn CLI resolve to 4.23.0 inside its existing ^4.22.1 range, and adding one minimatch override scoped to @ts-morph/common. The site never imports shadcn, so its dev-tool chain is where most of the flagged packages sit. shadcn 4.23.0 drops @modelcontextprotocol/sdk, which removes hono, @hono/node-server and body-parser from the tree. Why scoped: a global minimatch override would move eslint's minimatch 3 users to a major version.
In the code: package.json "next" pinned exact at 16.4.6; package.json "overrides" maps "@ts-morph/common" to minimatch "^11.0.1"; package-lock.json resolves fast-uri 3.1.9 and shadcn 4.23.0.
Brochures and other client collateral use the website's own brand: brand blue #2868FF, ink #1E1E1E, the dark band #15161A, Inter Display Bold for headlines and Instrument Sans for body, and the "Eastwards" wordmark followed by the blue triangle mark. Shapes in layouts are built from that east-pointing triangle, never another company's motif, even when the client hands over a reference brochure to follow. Use the reference for structure (page sequence, light and bold two-weight headings, photos cut into shapes, thin line patterns, a colour band page, a dark closing page), not its shapes or colours. Photos come from the site's own licensed set in public/images.
In the code: colour tokens at the top of app/globals.css; fonts in app/layout.tsx (app/fonts/InterDisplay-Bold.woff2, Instrument Sans from Google Fonts); logo in public/images/logo.svg and components/ui/Logo.tsx.
- The client asked for the blog section removed everywhere, so the blog showcase, its post data and the five insight images were deleted rather than hidden. Don't re-add a blog strip to home, the services index or service pages unless the client asks.
- AI Security is built as its own page on the shared framed look (two-tone headings, soft grey panels, the logo's arrow marker) because the brief needed a hero with two actions, four lifecycle services, a trust list and a Quick-Scan offer that the generic service template can't express. Its entry in the service list stays (with empty blocks) so menus, the services index and metadata keep working.
- The footer's closing call to action is hidden on AI Security because the page ends on its own Quick-Scan offer.
- Keyframes that grow a bar from zero must animate `scale` (for example `from { scale: 0 1 }`), or set the size with an inline `transform` instead of a Tailwind class. In Tailwind v4, `scale-x-0` and friends set the separate CSS `scale` property, not `transform`, so a keyframe on `transform: scaleX()` runs but the bar stays at zero.
- The AI Security attack map is driven by page scroll on wide screens (pinned under the header and section bar, one stretch of scroll per surface), the same pattern as the About capabilities scroll; phones and tablets tap through instead because there is no room to pin.
- The client wants the Quick-Scan report sample to look like a real report page: muted severity bands (low, medium, high, critical) are the one place the page uses colours beyond the brand blue, and every band is also named in text.

## Tried and ruled out
- npm audit fix --force: proposes a shadcn 1.0.0 downgrade, which is not a real fix.
- shadcn 4.23.0 on its own: still flagged through ts-morph's minimatch until the scoped override is added.
- Trail's brand profile for this team is empty, and its default palette (teal and orange) is not Eastwards'. Do not use it.
- A tri-fold built on the Design canvas: the client then asked for a multi-page landscape PDF like their reference, so the canvas version was set aside.
- Extending the shared service template with hero buttons, bullet lists in cards and an offer box: it worked but still looked like the plain template, so those additions were removed again.
- A timer that cycled the attack map every few seconds: the client asked for it to change on scroll instead.
- A tilted "paper sheet" heatmap: the client asked for something more professional.

## Watch out
- minimatch 11 needs Node 20 or newer. Check the Node version the Hostinger build uses.
- The fix was verified with npm audit, typecheck, lint and the production build, not in a browser.
- A build failed once earlier in the same session and its cause was not captured. Later builds passed with the same package.json.
- Keep collateral out of git: it lives in collateral/, which is listed in .git/info/exclude (local only).
- Export with headless Chrome: chrome --headless=new --no-pdf-header-footer --virtual-time-budget=8000 --print-to-pdf=<out.pdf> <file.html>, with @page size 1280px 720px. Check for text running into the footer line before exporting.
- On a blue band the blue triangle logo disappears: draw the triangle in white there.
- House copy rules apply: no em or en dashes, no slashes, British spelling, and no invented statistics.
- The hero headline is sized to its column so "Keep your data safe." stays on one line from 1024 up; longer copy there will wrap to three lines.
- No years in framework names on this page, so it stays accurate through 2027.

In the code: components/services/AiSecurityPage.tsx, lib/ai-security.ts, app/services/[slug]/page.tsx (slug branch), lib/content.ts footer.cta.hideOn.
- The pinned map's sticky top is 136px (72px header plus the 64px section bar); change both together.
- Heatmap band colours use `light-dark()`, which relies on next-themes setting `color-scheme` on the html element.

In the code: components/services/AiSecurityInteractive.tsx (AttackMap, PIN_TOP, BAND_FILL), app/globals.css (ew-flow, ew-rise keyframes).
