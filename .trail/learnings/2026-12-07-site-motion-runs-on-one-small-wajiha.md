---
title: Site motion runs on one small CSS and vanilla JS engine with no animation libraries
author: Wajiha-kulsum
date: 2026-12-07
branch: feat/application-security-page
cost: { minutes: 1, tokens: 4485 }
id: l-34994968
scope: repo
status: active
src: agent
touches:
  - app/globals.css
  - app/layout.tsx
---

## Decided
- Motion stays in plain CSS plus one small vanilla module, so the site can feel calm and smooth. `motion` (Framer) and `lenis` were uninstalled: Lenis took over scrolling, which broke the brief's rule of native scrolling, and every Framer entrance ran from JS, so content stayed hidden until hydration.
- One curve everywhere: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, with `--ease-in-out` kept for the big hero wipe only. Hovers take 200ms, entrances 800ms and scene moves 1000ms. Tailwind's `ease-out` and the bare `transition` are remapped in @theme, so the utilities follow automatically.
- Every hidden state depends on `<html data-motion>`. An inline script at the top of body sets it before first paint, and skips it when reduced motion is on. So without JS, or with reduced motion on, the page renders its final state, with nothing to undo.
- There is one memorable moment per page: the hero photo wipes in eastward, then the arrow, the headline words and the lede follow in turn. After that, sections reveal once on reach, with a 20 to 80ms stagger.
- The home hero stays static on purpose, because an earlier reveal there washed out the text.

In the code: lib/motion.ts (one shared IntersectionObserver, `startReveals`, `onScrollFrame` as the only rAF-throttled scroll listener), lib/reveal.ts (`reveal(i)` props helper), components/ui/Words.tsx (word spans, server safe), app/globals.css "Motion" block, app/layout.tsx `MOTION_ON`.

## Tried and ruled out
- Starting the reveal watcher straight from a root useEffect. It marked `data-shown` on page segments that had not hydrated yet, which caused React hydration mismatches. It now waits for requestIdleCallback (timeout 1000ms).
- Animating the CapabilityStack progress line with `height`. It now scales on the Y axis, because the brief allows only transform and opacity.

## Watch out
- The head script removes `data-motion` after 4s unless `window.__ewMotion` was set by lib/motion. A very slow first dev compile can trip it; reload once.
- Put `key` before `{...reveal(i)}` in lists, or React warns about keys.
- Scroll-linked effects must return their write from `onScrollFrame(read)` rather than call setState on every frame. Write CSS variables (`--progress`, `--within`) and let CSS move things.
