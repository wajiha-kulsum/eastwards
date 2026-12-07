// Text Animate from Blank by Craftwork
// Copyright (c) 2026 Craftwork. Craftwork License, use in your projects, no resale: https://craftwork.design/license#components
// Source: https://github.com/craftwork-design/blank-new (f6d6614), via craftwork.design

// Adapted from Magic UI (MIT, © Magic UI) — https://magicui.design/docs/components/text-animate
import type * as React from "react";
import { Words, wordCount } from "@/components/ui/Words";
import { cn } from "@/lib/utils";

type ElementType = "div" | "h1" | "h2" | "h3" | "h4" | "p" | "span";

/**
 * Eastwards: rebuilt on the site's motion engine (lib/motion, the "Motion"
 * rules in globals.css). A heading's words rise into place one after another
 * in reading order, opacity and a short travel. By default it plays when
 * reached, once (lib/motion watches for it); with `startOnView={false}` as
 * the page opens, in CSS. Server-safe.
 * Screen readers get the whole string once. Without scripts or with reduced
 * motion the text is simply there.
 */
function TextAnimate({
  children,
  as: Component = "p",
  delay = 0,
  duration = 0.3,
  startOnView = true,
  id,
  className,
  style,
}: {
  /** The text to animate. */
  children: string;
  /** The element to render. */
  as?: ElementType;
  /** Kept for existing call sites: words are the only split, and every reveal plays once. */
  by?: "word";
  animation?: string;
  once?: boolean;
  /** Seconds before the first word starts. */
  delay?: number;
  /** Seconds the stagger spreads across all the words (each 20 to 80ms apart). */
  duration?: number;
  /** Wait until the element scrolls into view. */
  startOnView?: boolean;
  /** An id for the element, so a section can be labelled by its heading. */
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const count = wordCount(children);
  const stagger = Math.min(80, Math.max(20, Math.round((duration * 1000) / Math.max(1, count))));

  return (
    <Component
      id={id}
      data-slot="text-animate"
      data-words={startOnView ? "view" : "load"}
      style={{ "--reveal-delay": `${Math.round(delay * 1000)}ms`, "--stagger": `${stagger}ms`, ...style } as React.CSSProperties}
      className={cn("whitespace-pre-wrap", className)}
    >
      <span className="sr-only">{children}</span>
      <Words text={children} />
    </Component>
  );
}

export { TextAnimate };
