import Image from "next/image";
import { ArrowMark } from "@/components/ui/ArrowMark";
import { BlurFade } from "@/components/ui/blur-fade";
import { TextAnimate } from "@/components/ui/text-animate";

/* The photo hero the service pages share, as on About: the photo first,
   with the logo arrow and the two line headline on it. It carries the
   site's one memorable moment: the photo is drawn in from the left (east,
   like the name), the arrow travels in after it, then the headline rises
   word by word in reading order (globals.css, "Motion"). */

export const DISPLAY_H2 =
  "max-w-[22ch] text-balance font-display text-[clamp(30px,3.2vw,48px)] font-bold leading-[1.06] tracking-[-0.03em] text-ink";

export const ARROW_NUDGE =
  "h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

export function PhotoHero({
  image,
  title,
  highlight,
  position,
  scrim = "from-black/80 via-black/30 to-transparent lg:from-black/80 lg:via-black/25 lg:to-transparent",
}: {
  image: { src: string; width: number; height: number; alt: string };
  title: string;
  highlight: string;
  /** Tailwind object position, so the subject stays in frame at every crop, and any taller crop a long headline needs */
  position: string;
  /** Gradient stops behind the headline: deepen them for a lighter photo */
  scrim?: string;
}) {
  // a fixed dark plate (not bg-ink, which turns light in dark mode): the
  // photo is drawn in across it as the page opens
  return (
    <div className="relative overflow-hidden rounded-3xl bg-neutral-900">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        preload
        sizes="(min-width: 2000px) 1900px, 95vw"
        className={`hero-photo aspect-[4/5] h-auto w-full object-cover ${position} sm:aspect-[3/2] lg:aspect-[12/5]`}
      />
      {/* scrim behind the headline: from the bottom on phones, from the bottom-left corner on wide screens */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-tr ${scrim}`}
      />
      <div className="absolute inset-x-5 bottom-6 flex flex-col items-start sm:inset-x-8 sm:bottom-8 lg:inset-x-12 lg:bottom-12 lg:right-auto">
        <BlurFade direction="right" offset={32} delay={0.35}>
          <ArrowMark className="h-9 w-auto text-primary sm:h-11 lg:h-14 [&_path]:fill-current" />
        </BlurFade>
        <h1 className="mt-5 font-display text-display font-bold leading-[1.02] tracking-[-0.03em] text-white lg:mt-7 lg:text-[clamp(56px,5.4vw,104px)]">
          <TextAnimate
            as="span"
            by="word"
            animation="blurInUp"
            startOnView={false}
            once
            duration={0.35}
            delay={0.5}
            className="block"
          >
            {title}
          </TextAnimate>
          {/* the brand blue, lifted so it holds its contrast on the dark photo */}
          <TextAnimate
            as="span"
            by="word"
            animation="blurInUp"
            startOnView={false}
            once
            duration={0.4}
            delay={0.75}
            className="block text-[color-mix(in_oklab,var(--color-primary)_62%,white)]"
          >
            {highlight}
          </TextAnimate>
        </h1>
      </div>
    </div>
  );
}
