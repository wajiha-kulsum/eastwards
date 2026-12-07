"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import { onScrollFrame, progressThrough } from "@/lib/motion";

/* A statement whose words light up one by one as it scrolls through the
   viewport. Two-tone like the site's headings: the lead ends in ink, the
   rest in grey. The shared scroll frame writes --progress on the paragraph
   and CSS turns it into each word's opacity (globals.css, "Motion").
   Without scripts, or with reduced motion, it is fully lit. */
export function ScrollReveal({ lead, rest, className }: { lead: string; rest?: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = [
    ...lead.split(" ").map((word) => ({ word, tone: "text-ink" })),
    ...(rest ? rest.split(" ").map((word) => ({ word, tone: "text-body" })) : []),
  ];

  useEffect(() => {
    const el = ref.current;
    if (!el || !document.documentElement.hasAttribute("data-motion")) return;
    return onScrollFrame(() => {
      const p = progressThrough(el, 0.85, 0.5);
      return () => el.style.setProperty("--progress", p.toFixed(3));
    });
  }, []);

  return (
    <p ref={ref} data-slot="scroll-reveal" style={{ "--n": words.length } as CSSProperties} className={className}>
      {words.map(({ word, tone }, i) => (
        <Fragment key={i}>
          <span data-seg="" style={{ "--i": i } as CSSProperties} className={tone}>
            {word}
          </span>{" "}
        </Fragment>
      ))}
    </p>
  );
}
