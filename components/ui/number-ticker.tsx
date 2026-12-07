// Number Ticker from Blank by Craftwork
// Copyright (c) 2026 Craftwork. Craftwork License, use in your projects, no resale: https://craftwork.design/license#components
// Source: https://github.com/craftwork-design/blank-new (f6d6614), via craftwork.design

// Adapted from Magic UI (MIT, © Magic UI) — https://magicui.design/docs/components/number-ticker
"use client";

import * as React from "react";
import { onFirstSeen } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Counts up to `value` the first time it is reached, on the site's curve
 * (a fast start, a long soft landing). It renders the final value, so
 * without scripts or with reduced motion it simply shows it; digits are
 * tabular and the width is held, so nothing beside it shifts.
 */
function NumberTicker({
  value,
  startValue = 0,
  delay = 0,
  className,
  style,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { value: number; startValue?: number; delay?: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.hasAttribute("data-motion")) return;
    let frame = 0;
    el.textContent = String(startValue);
    const stop = onFirstSeen(el, () => {
      const start = performance.now() + delay * 1000;
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / 1000));
        // easeOutQuint, the JS twin of cubic-bezier(0.22, 1, 0.36, 1)
        el.textContent = String(Math.round(startValue + (value - startValue) * (1 - (1 - t) ** 5)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    return () => {
      stop();
      cancelAnimationFrame(frame);
      el.textContent = String(value);
    };
  }, [value, startValue, delay]);

  return (
    <span
      ref={ref}
      data-slot="number-ticker"
      style={{ minWidth: `${String(value).length}ch`, ...style }}
      className={cn("inline-block tabular-nums", className)}
      {...props}
    >
      {value}
    </span>
  );
}

export { NumberTicker };
