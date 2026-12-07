import type { ReactNode } from "react";

/* Text-heavy copy that reads in the first time it is reached: it settles
   into place and its paragraphs sweep in from the top down (the site's
   motion engine; lib/motion watches for it). Without scripts or with
   reduced motion it is simply there. Server-safe. */
type InkTextProps = {
  children: ReactNode;
  className?: string;
  as?: "p" | "ul" | "div";
};

export function InkText({ children, className, as: Tag = "p" }: InkTextProps) {
  return (
    <Tag data-reveal="view" className={className}>
      {children}
    </Tag>
  );
}
