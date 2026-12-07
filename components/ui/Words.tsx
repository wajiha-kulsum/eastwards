import type { CSSProperties } from "react";

/* A heading's words as separate pieces, numbered in reading order, so CSS
   can rise them in one after another (app/globals.css, "Motion"). The
   pieces are hidden from screen readers: the heading carries the whole
   string once in an sr-only span. Spaces stay plain text, so a line never
   starts with a held-open space. Server-safe. */
export function Words({ text, from = 0 }: { text: string; from?: number }) {
  let i = from;
  return text.split(/(\s+)/).map((word, n) =>
    /^\s*$/.test(word) ? (
      word
    ) : (
      <span
        key={n}
        data-seg=""
        aria-hidden="true"
        style={{ "--i": i++ } as CSSProperties}
        className="inline-block whitespace-pre"
      >
        {word}
      </span>
    ),
  );
}

/** How many words a string has, to continue the count in a second run. */
export const wordCount = (text: string) => text.split(/\s+/).filter(Boolean).length;

/** A two-tone heading's words (the lead in ink, the rest in grey), for an
 *  element marked data-words: the whole string once for screen readers,
 *  then the pieces in one count so they rise in reading order. */
export function TwoToneWords({ lead, rest, restClass = "text-body" }: { lead: string; rest?: string; restClass?: string }) {
  return (
    <>
      <span className="sr-only">{rest ? `${lead} ${rest}` : lead}</span>
      <Words text={lead} />
      {rest ? (
        <span className={restClass}>
          {" "}
          <Words text={rest} from={wordCount(lead)} />
        </span>
      ) : null}
    </>
  );
}
