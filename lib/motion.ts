import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

/* The site's motion engine, in plain DOM. Components register here and CSS
   does the moving (app/globals.css, "Motion").
   - One IntersectionObserver for every entrance: an element is marked
     data-shown the first time it is reached, once.
   - One passive scroll listener, throttled to one run per animation frame,
     for every scroll-linked effect. Each effect reads layout first and
     returns its writes (usually a CSS variable), so reads and writes never
     interleave across effects.
   A script in the root layout sets <html data-motion> before first paint,
   unless the visitor prefers reduced motion; nothing is hidden without it.
   This flag tells that script the engine loaded, so it keeps the attribute. */
if (typeof window !== "undefined") (window as Window & { __ewMotion?: boolean }).__ewMotion = true;

/* ---------- Entrances ---------- */

let seen: IntersectionObserver | undefined;
const onSeen = new Map<Element, () => void>();

/** Calls `cb` the first time `el` scrolls into view. Returns a cleanup. */
export function onFirstSeen(el: Element, cb: () => void) {
  seen ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        seen!.unobserve(entry.target);
        onSeen.get(entry.target)?.();
        onSeen.delete(entry.target);
      }
    },
    // reached = its top is a tenth of the way up the screen
    { rootMargin: "0px 0px -10% 0px" },
  );
  onSeen.set(el, cb);
  seen.observe(el);
  return () => {
    seen!.unobserve(el);
    onSeen.delete(el);
  };
}

const WAITING = '[data-reveal="view"]:not([data-shown]), [data-words="view"]:not([data-shown])';
const show = (el: Element) => onFirstSeen(el, () => el.setAttribute("data-shown", ""));

/** Watches every element marked data-reveal="view" or data-words="view",
 *  now and as pages render later (client navigation), and marks each
 *  data-shown the first time it is reached. Any component, server ones
 *  included, opts in with the attribute alone. Run once, from the layout. */
export function startReveals() {
  const added = new MutationObserver((records) => {
    for (const record of records)
      for (const node of record.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches(WAITING)) show(node);
        node.querySelectorAll(WAITING).forEach(show);
      }
  });
  const start = () => {
    added.observe(document.body, { childList: true, subtree: true });
    document.querySelectorAll(WAITING).forEach(show);
  };
  // Wait until the browser is idle, which is after React has hydrated the
  // page: marking an element before then is a hydration mismatch.
  // shortcut: idle is a heuristic for "hydrated"; React gives no signal.
  const idle = window.requestIdleCallback?.(start, { timeout: 1000 }) ?? window.setTimeout(start, 200);
  return () => {
    window.cancelIdleCallback?.(idle);
    window.clearTimeout(idle);
    added.disconnect();
  };
}

/** True once the element has been reached (for effects that run in script). */
export function useSeen(ref: RefObject<Element | null>) {
  const [isSeen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return onFirstSeen(el, () => setSeen(true));
  }, [ref]);
  return isSeen;
}

/* ---------- Scroll ---------- */

type Write = () => void;
const effects = new Set<() => Write | void>();
let frame = 0;

function run() {
  frame = 0;
  const writes: Write[] = [];
  for (const read of effects) {
    const write = read();
    if (write) writes.push(write);
  }
  for (const write of writes) write();
}
const schedule = () => {
  if (!frame) frame = requestAnimationFrame(run);
};

/** Runs `read` once per frame while the page scrolls or resizes, and once
 *  now. Read layout in it; return a function that does the writes. */
export function onScrollFrame(read: () => Write | void) {
  if (!effects.size) {
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
  }
  effects.add(read);
  schedule();
  return () => {
    effects.delete(read);
    if (effects.size) return;
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

/** How far `el` has travelled between two viewport lines, 0 to 1: 0 when its
 *  top is at `start` (a fraction of the viewport height), 1 when its bottom
 *  is at `end`. */
export function progressThrough(el: Element, start: number, end: number) {
  const { top, height } = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const travel = start * vh - (end * vh - height);
  return Math.min(1, Math.max(0, (start * vh - top) / (travel || 1)));
}

/* ---------- Reduced motion ---------- */

const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (cb: () => void) => {
  const query = window.matchMedia(REDUCE);
  query.addEventListener("change", cb);
  return () => query.removeEventListener("change", cb);
};

/** The visitor's reduced-motion setting, live. False on the server. */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReduce,
    () => window.matchMedia(REDUCE).matches,
    () => false,
  );
}
