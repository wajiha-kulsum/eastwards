// Blur Fade from Blank by Craftwork
// Copyright (c) 2026 Craftwork. Craftwork License, use in your projects, no resale: https://craftwork.design/license#components
// Source: https://github.com/craftwork-design/blank-new (f6d6614), via craftwork.design

// Adapted from Magic UI (MIT, © Magic UI) — https://magicui.design/docs/components/blur-fade
import type * as React from "react";

type Direction = "up" | "down" | "left" | "right";

/**
 * Eastwards: rebuilt on the site's motion engine (lib/motion, the "Motion"
 * rules in globals.css). Its children settle into place: opacity and a short
 * travel, no blur. By default it plays as the page opens, in CSS, before
 * scripts run; with `inView` it waits until it is reached, once (lib/motion
 * watches for it). Server-safe. Paragraphs
 * inside it read in from the top down. Stagger siblings with `delay` (20 to
 * 80ms apart). Without scripts or with reduced motion the content is simply
 * there.
 */
function BlurFade({
  delay = 0,
  offset = 24,
  direction = "up",
  inView = false,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Seconds before it starts. */
  delay?: number;
  /** Distance travelled, in px (20 to 40). */
  offset?: number;
  /** The direction the content travels in. */
  direction?: Direction;
  /** Wait until the element scrolls into view. */
  inView?: boolean;
}) {
  const from = direction === "up" || direction === "left" ? offset : -offset;
  const sideways = direction === "left" || direction === "right";

  return (
    <div
      data-slot="blur-fade"
      data-reveal={inView ? "view" : "load"}
      style={
        {
          "--reveal-delay": `${Math.round(delay * 1000)}ms`,
          "--reveal-x": sideways ? `${from}px` : "0px",
          "--reveal-y": sideways ? "0px" : `${from}px`,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      {children}
    </div>
  );
}

export { BlurFade };
