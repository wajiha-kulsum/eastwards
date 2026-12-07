import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

/* Settles into place the first time it is reached: opacity and a short
   rise on the site's motion engine (lib/motion watches for it). Quiet, no
   bounce. Server-safe. */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <div
      data-reveal="view"
      style={{ "--reveal-delay": `${Math.round(delay * 1000)}ms` } as CSSProperties}
      className={className}
    >
      {children}
    </div>
  );
}
