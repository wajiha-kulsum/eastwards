import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { FOCUS, FramedPage, PAD, TINT, TINT_HOVER, TwoTone } from "@/components/ui/framed";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { TwoToneWords } from "@/components/ui/Words";
import { ArrowMark } from "@/components/ui/ArrowMark";
import { BlurFade } from "@/components/ui/blur-fade";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { PillarNav } from "@/components/responsibility/PillarNav";
import { ARROW_NUDGE, DISPLAY_H2, PhotoHero } from "./PhotoHero";
import { ProcessSteps } from "./ProcessSteps";
import { RecordJourney } from "./RecordJourney";
import { reveal } from "@/lib/reveal";

/* The service page Cloud Security, Threat Monitoring and Infrastructure
   Security share, a sibling of Data Security and Application Security: same
   frame, hero, section bar and step cards. Each page's one idea is its
   example (a cloud account, an incident, an office) that changes beside the
   pillars. Copy and photo crops are data in lib/<service>.ts. */

type Link = { label: string; href: string };
type Photo = { src: string; alt: string; /** Tailwind object position */ position: string };
type Point = { title: string; body: string };

export type PillarPageContent = {
  hero: {
    title: string;
    highlight: string;
    lede: string;
    primary: Link;
    secondary: Link;
    aside: string;
    image: Photo & { width: number; height: number };
    /** gradient stops behind the headline, deeper for a lighter photo */
    scrim: string;
  };
  overview: { lead: string; rest: string; points: readonly Point[]; image: Photo };
  nav: { label: string; items: readonly { id: string; label: string }[]; action: Link };
  approach: {
    lead: string;
    rest: string;
    example: string;
    items: Parameters<typeof RecordJourney>[0]["items"];
  };
  steps: {
    lead: string;
    rest: string;
    resultLabel: string;
    items: readonly { title: string; body: string; result: string }[];
  };
  benefits: { lead: string; rest: string; image: Photo; items: readonly Point[]; link: Link };
  cta: { title: string; body: string; action: Link; whitepaper?: Link; image: Photo };
};

const ZOOM =
  "object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03] motion-reduce:transition-none";

// an arrow mark beside a short heading and its text, as on the sibling pages
function Point({ title, body, i }: Point & { i: number }) {
  return (
    <li {...reveal(i)} className="group flex gap-4">
      <ArrowMark className="mt-1 h-5 w-auto shrink-0 text-primary transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
      <div>
        <h3 className="text-[20px] font-semibold leading-[1.3] text-ink">{title}</h3>
        <p className="mt-1 max-w-[58ch] text-pretty text-small leading-[1.6] text-body">{body}</p>
      </div>
    </li>
  );
}

export function PillarPage({ content }: { content: PillarPageContent }) {
  const { hero, overview, nav, approach, steps, benefits, cta } = content;

  return (
    <FramedPage>
      <ScrollProgress />

      <section className={`${PAD} pb-14 pt-2 lg:pt-4`}>
        <PhotoHero
          image={hero.image}
          title={hero.title}
          highlight={hero.highlight}
          position={hero.image.position}
          scrim={hero.scrim}
        />
        <BlurFade
          delay={0.9}
          className="mt-8 grid gap-6 sm:mt-10 lg:grid-cols-12 lg:items-end lg:gap-10"
        >
          <div className="lg:col-span-7">
            <p className="max-w-[60ch] text-pretty text-[clamp(18px,1.5vw,22px)] leading-[1.55] text-ink">
              {hero.lede}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <PrimaryButton
                href={hero.primary.href}
                className="group min-h-12 gap-2 px-6 text-small active:scale-[0.97]"
              >
                {hero.primary.label}
                <ArrowUpRight className={ARROW_NUDGE} aria-hidden="true" />
              </PrimaryButton>
              <a
                href={hero.secondary.href}
                className={`group inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-small font-semibold text-ink transition-[background-color,transform] duration-200 active:scale-[0.97] ${TINT} ${TINT_HOVER} ${FOCUS}`}
              >
                {hero.secondary.label}
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
          <p className="max-w-[44ch] text-pretty text-[16px] leading-[1.6] text-body lg:col-span-5 lg:pb-3">
            {hero.aside}
          </p>
        </BlurFade>
      </section>

      {/* Overview: what changed, and what right sized means, beside one photo */}
      <section
        aria-labelledby="overview-heading"
        className={`grid gap-8 ${PAD} pb-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14`}
      >
        <div>
          <h2 id="overview-heading" data-words="view" className={DISPLAY_H2}>
            <TwoToneWords lead={overview.lead} rest={overview.rest} />
          </h2>
          <ul className="mt-9 grid gap-7">
            {overview.points.map((point, i) => (
              <Point key={point.title} {...point} i={i} />
            ))}
          </ul>
        </div>
        <div {...reveal(1)} className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-line-strong lg:aspect-auto lg:min-h-full">
          <Image
            src={overview.image.src}
            alt={overview.image.alt}
            fill
            sizes="(min-width: 1024px) 45vw, calc(100vw - 48px)"
            className={`${ZOOM} ${overview.image.position}`}
          />
        </div>
      </section>

      <div className="mt-6">
        <PillarNav label={nav.label} items={nav.items} action={nav.action} />

        <section
          id="approach"
          aria-labelledby="approach-heading"
          className={`scroll-mt-12 ${PAD} py-12 sm:py-16`}
        >
          <TwoTone id="approach-heading" lead={approach.lead} rest={approach.rest} stack />
          <div className="mt-10 sm:mt-12">
            <RecordJourney items={approach.items} example={approach.example} />
          </div>
        </section>

        <section
          id="steps"
          aria-labelledby="steps-heading"
          className={`scroll-mt-12 ${PAD} py-12 sm:py-16`}
        >
          <TwoTone id="steps-heading" lead={steps.lead} rest={steps.rest} stack />
          <ProcessSteps steps={steps.items} resultLabel={steps.resultLabel} />
        </section>

        <section
          id="benefits"
          aria-labelledby="benefits-heading"
          className={`grid scroll-mt-12 gap-10 ${PAD} py-12 sm:py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16`}
        >
          <div>
            <h2 id="benefits-heading" data-words="view" className={DISPLAY_H2}>
              <TwoToneWords lead={benefits.lead} rest={benefits.rest} />
            </h2>
            <div {...reveal(1)} className="group relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl bg-line-strong">
              <Image
                src={benefits.image.src}
                alt={benefits.image.alt}
                fill
                sizes="(min-width: 1024px) 44vw, calc(100vw - 48px)"
                className={`${ZOOM} ${benefits.image.position}`}
              />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-9 lg:py-2">
            <ul className="grid gap-8">
              {benefits.items.map((item, i) => (
                <Point key={item.title} {...item} i={i} />
              ))}
            </ul>
            <a
              href={benefits.link.href}
              className={`group inline-flex items-center gap-1.5 self-start rounded-sm text-small font-semibold text-link ${FOCUS}`}
            >
              <span className="underline-offset-4 group-hover:underline">{benefits.link.label}</span>
              <ArrowUpRight className={ARROW_NUDGE} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section id="review" aria-labelledby="review-heading" className={`scroll-mt-12 ${PAD} pb-6 pt-8`}>
          <div className="relative isolate overflow-hidden rounded-3xl bg-ink">
            <Image
              src={cta.image.src}
              alt={cta.image.alt}
              fill
              sizes="95vw"
              className={`-z-10 object-cover ${cta.image.position}`}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-black/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/90 lg:via-black/70 lg:to-black/10"
            />
            <div className="px-6 py-16 sm:px-10 lg:px-12 lg:py-24">
              <h2
                id="review-heading"
                data-words="view"
                className="max-w-[16ch] text-balance font-display text-[clamp(34px,4.2vw,64px)] font-bold leading-[1.04] tracking-[-0.03em] text-white"
              >
                <TwoToneWords lead={cta.title} />
              </h2>
              <p {...reveal(4)} className="mt-5 max-w-[46ch] text-pretty text-[clamp(18px,1.4vw,21px)] lg:max-xl:max-w-[38ch] leading-[1.55] text-white/90">
                {cta.body}
              </p>
              <div {...reveal(6)} className="mt-8 flex flex-wrap items-center gap-3">
                <PrimaryButton
                  href={cta.action.href}
                  className="group min-h-12 gap-2 px-5 text-small active:scale-[0.97] sm:px-7"
                >
                  {cta.action.label}
                  <ArrowUpRight className={ARROW_NUDGE} aria-hidden="true" />
                </PrimaryButton>
                {cta.whitepaper ? (
                <a
                  href={cta.whitepaper.href}
                  download
                  className={`group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-small font-semibold text-band transition-[background-color,transform] duration-200 hover:bg-white/85 active:scale-[0.97] ${FOCUS}`}
                >
                  {cta.whitepaper.label}
                  <Download
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      </div>
    </FramedPage>
  );
}
