// Scroll Progress from Blank by Craftwork
// Copyright (c) 2026 Craftwork. Craftwork License, use in your projects, no resale: https://craftwork.design/license#components
// Source: https://github.com/craftwork-design/blank-new (f6d6614), via craftwork.design

// Adapted from Magic UI (MIT, © Magic UI) — https://magicui.design/docs/components/scroll-progress
"use client";

import * as React from "react";
import { onScrollFrame } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * A hairline that fills as the page scrolls, pinned to the top of the
 * viewport. Eastwards: the shared scroll frame (lib/motion) writes
 * --progress and CSS scales the bar; the fill is the brand blue and it sits
 * above the sticky header. It moves only when the reader scrolls, so it has
 * no reduced-motion variant.
 */
function ScrollProgress({ className, ...props }: Omit<React.ComponentProps<"div">, "children">) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return onScrollFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      return () => el.style.setProperty("--progress", p.toFixed(4));
    });
  }, []);

  return (
    <div
      ref={ref}
      data-slot="scroll-progress"
      aria-hidden="true"
      className={cn("fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary", className)}
      {...props}
    />
  );
}

export { ScrollProgress };
