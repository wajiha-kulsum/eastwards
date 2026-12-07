"use client";

import { useEffect, useRef, type CSSProperties, type Ref, type RefObject } from "react";
import DotField from "@/components/ui/DotField";
import TextBlur from "@/components/ui/TextBlur";
import { Words } from "@/components/ui/Words";

/* The dot-field hero shared by Partners and About. Geometry is locked
   so switching pages feels consistent: the dot field (DotField) runs behind
   the copy, every text block wears the shared TextBlur chip, and the 4x7
   logo triangle flows inline right after the title text (hugging it with no
   empty lane) before the snap shifts it a few pixels onto the field's 10px
   lattice. Only the title and lede text vary between pages.
   Service pages use ServiceHero instead, which re-exports the mark and the
   snap. */

const DOT_PITCH = 10; // 5px dot + 5px gap, same as DotField

/* Blue play-triangle on the logo's 4x7 grid. The cells are 10px tiles, the
   exact geometry of the field, and a blue cell paints the same dot recipe
   the field uses (1.6px dot at the tile center) in blue. Snapped onto the
   field's lattice, each blue dot sits precisely on an existing field dot:
   the older dot turns blue, nothing new is added. Empty cells draw nothing,
   so the field's grey dots continue through the gaps. */
export function DotMark({ markRef }: { markRef: Ref<HTMLDivElement> }) {
  return (
    <div
      ref={markRef}
      aria-hidden="true"
      /* fades only: a moving mark would be measured mid-flight by the snap */
      data-reveal="load"
      style={{ "--reveal-delay": "450ms", "--reveal-y": "0px" } as CSSProperties}
      className="pointer-events-none relative hidden shrink-0 align-middle ml-[4px] sm:inline-grid grid grid-cols-[repeat(4,10px)] grid-rows-[repeat(7,10px)]"
    >
      {Array.from({ length: 28 }).map((_, i) => {
        const col = i % 4;
        const row = Math.floor(i / 4);
        const blue = row >= col && row <= 6 - col;
        return (
          <span
            key={i}
            className={
              blue
                ? "bg-[radial-gradient(circle,#2868ff_1.6px,transparent_1.9px)]"
                : ""
            }
          />
        );
      })}
    </div>
  );
}

/* The lattice snap, shared with ServiceHero: both grids are 10px lattices
   with the dot at the tile center, so the mark only needs shifting by the
   negative remainder of its offset against the field: every blue dot then
   lands exactly on a field dot. Translate is zeroed before measuring so it
   never feeds back in, and whole-pitch shifts pull the mark back left so it
   never drifts off the title text: measured on the chip's widest wrapped
   line. */
export function useDotSnap(
  fieldRef: RefObject<HTMLDivElement | null>,
  markRef: RefObject<HTMLDivElement | null>,
  chipRef: RefObject<HTMLSpanElement | null>,
) {
  useEffect(() => {
    const field = fieldRef.current;
    const mark = markRef.current;
    const chip = chipRef.current;
    if (!field || !mark || !chip) return;

    const mod = (n: number) => ((n % DOT_PITCH) + DOT_PITCH) % DOT_PITCH;
    let chipRight = NaN;
    const snap = () => {
      mark.style.translate = "0px 0px";
      const fieldBox = field.getBoundingClientRect();
      const markBox = mark.getBoundingClientRect();
      let dx = mod(fieldBox.left - markBox.left);
      for (const rect of chip.getClientRects()) {
        if (rect.right > chipRight) chipRight = rect.right;
      }
      if (!Number.isNaN(chipRight)) {
        const gap = markBox.left + dx - chipRight;
        const pitches = Math.ceil((gap - 12) / DOT_PITCH);
        if (pitches > 0) dx -= pitches * DOT_PITCH;
      }
      mark.style.translate = `${dx}px 0px`;
    };

    snap();
    const watch = new ResizeObserver(snap);
    watch.observe(field);
    window.addEventListener("resize", snap);
    return () => {
      watch.disconnect();
      window.removeEventListener("resize", snap);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export default function DotHero({ title, lede }: { title: string; lede: string }) {
  const fieldRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);
  useDotSnap(fieldRef, markRef, chipRef);

  return (
    <section className="relative flex min-h-[160px] flex-col overflow-hidden sm:min-h-[190px] lg:min-h-[210px]">
      {/* The opening moment: the field is drawn in eastward, the title rises
          word by word and the mark arrives last */}
      <div aria-hidden="true" className="hero-wipe absolute inset-0">
        <DotField className="bottom-[12px] top-[22px]" fieldRef={fieldRef} />
      </div>

      <div className="relative z-10 py-1">
        <h1
          data-words="load"
          style={{ "--reveal-delay": "250ms" } as CSSProperties}
          className="font-display text-display font-bold uppercase leading-none tracking-[-0.03em] text-ink"
        >
          <span className="sr-only">{title}</span>
          <TextBlur spanRef={chipRef}><Words text={title} /></TextBlur>
          {/* Mobile: the solid logo triangle beside the title, sized to the
              title's own text (em) with a page-bg chip so no field dots show
              behind it; desktop keeps the lattice mark (DotMark). */}
          <span
            data-reveal="load"
            style={{ "--reveal-delay": "450ms", "--reveal-x": "-24px", "--reveal-y": "0px" } as CSSProperties}
            className="inline-flex items-center bg-page px-[3px] sm:hidden"
          >
            <svg aria-hidden="true" viewBox="0 0 27 32" className="h-[0.79em] w-[0.67em]" fill="none">
              <path d="M27 15.5884L0 31.1768L0 -7.82013e-05L27 15.5884Z" fill="#236FFB" />
            </svg>
          </span>
          <DotMark markRef={markRef} />
        </h1>
      </div>

      {/* Supporting copy - pinned to bottom right across all sub-pages */}
      <div className="relative z-10 mt-auto flex justify-end pb-2">
        <p
          data-reveal="load"
          style={{ "--reveal-delay": "600ms" } as CSSProperties}
          className="max-w-[420px] text-right text-small font-normal text-body"
        >
          <TextBlur>{lede}</TextBlur>
        </p>
      </div>
    </section>
  );
}
