import type { CSSProperties } from "react";

/** Props that make an element settle into place the first time it is
 *  reached (app/globals.css, "Motion"; lib/motion watches for them). Pass
 *  the item's place in its group for a short stagger, 60ms apart by
 *  default. Server-safe: no hooks. */
export function reveal(index = 0, step = 60) {
  return {
    "data-reveal": "view",
    style: { "--reveal-delay": `${index * step}ms` } as CSSProperties,
  };
}
