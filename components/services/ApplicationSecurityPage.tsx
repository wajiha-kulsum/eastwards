import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { BODY, FOCUS, FramedPage, PAD, TINT, TINT_HOVER, TwoTone } from "@/components/ui/framed";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { TwoToneWords } from "@/components/ui/Words";
import { ArrowMark } from "@/components/ui/ArrowMark";
import { BlurFade } from "@/components/ui/blur-fade";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { PillarNav } from "@/components/responsibility/PillarNav";
import { applicationSecurity } from "@/lib/application-security";
import { ARROW_NUDGE, DISPLAY_H2, PhotoHero } from "./PhotoHero";
import { ProcessSteps } from "./ProcessSteps";
import { RecordJourney } from "./RecordJourney";
import { reveal } from "@/lib/reveal";

/* /services/application-security, a sibling of AI Security and Data
   Security: same frame, hero, section bar and step cards. Its one idea is
   the example release that changes beside the five capabilities. Copy is
   data in lib/application-security.ts. */

const ZOOM =
  "object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03] motion-reduce:transition-none";

export default function ApplicationSecurityPage() {
  const { hero, challenge, nav, approach, capabilities, compliance, why, cta } = applicationSecurity;

  return (
    <FramedPage>
      <ScrollProgress />

      <section className={`${PAD} pb-14 pt-2 lg:pt-4`}>
        <PhotoHero
          image={hero.image}
          title={hero.title}
          highlight={hero.highlight}
          position="object-[72%_50%] max-[360px]:aspect-[3/4] md:h-[672px] lg:h-auto lg:object-[50%_38%]"
          scrim="from-black/90 via-black/60 via-45% to-transparent sm:via-black/70 sm:via-55% lg:from-black/90 lg:via-black/60 lg:via-40% lg:to-transparent lg:to-85%"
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

      {/* Why basic scans fall short: three shifts beside one photo */}
      <section
        aria-labelledby="challenge-heading"
        className={`grid gap-8 ${PAD} pb-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14`}
      >
        <div>
          <h2 id="challenge-heading" data-words="view" className={DISPLAY_H2}>
            <TwoToneWords lead={challenge.lead} rest={challenge.rest} />
          </h2>
          <ul className="mt-9 grid gap-7">
            {challenge.points.map((point, i) => (
              <li key={point.title} {...reveal(i)} className="group flex gap-4">
                <ArrowMark className="mt-1 h-5 w-auto shrink-0 text-primary transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
                <div>
                  <h3 className="text-[20px] font-semibold leading-[1.3] text-ink">{point.title}</h3>
                  <p className="mt-1 max-w-[58ch] text-pretty text-small leading-[1.6] text-body">{point.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div {...reveal(1)} className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-line-strong lg:aspect-auto lg:min-h-full">
          <Image
            src={challenge.image.src}
            alt={challenge.image.alt}
            fill
            sizes="(min-width: 1024px) 45vw, calc(100vw - 48px)"
            className={ZOOM}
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
          <ProcessSteps steps={approach.steps} resultLabel={approach.resultLabel} />
        </section>

        <section
          id="capabilities"
          aria-labelledby="capabilities-heading"
          className={`scroll-mt-12 ${PAD} py-12 sm:py-16`}
        >
          <TwoTone id="capabilities-heading" lead={capabilities.lead} rest={capabilities.rest} stack />
          <div className="mt-10 sm:mt-12">
            <RecordJourney items={capabilities.items} example={capabilities.example} />
          </div>
        </section>

        {/* Each framework, what it asks for and what we hand over */}
        <section
          id="compliance"
          aria-labelledby="compliance-heading"
          className={`scroll-mt-12 ${PAD} py-12 sm:py-16`}
        >
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <h2 id="compliance-heading" data-words="view" className={DISPLAY_H2}>
              <TwoToneWords lead={compliance.lead} rest={compliance.rest} />
            </h2>
            <p className={`max-w-[52ch] text-pretty lg:pt-2 ${BODY}`}>{compliance.note}</p>
          </div>
          <ul className={`mt-10 grid gap-2 rounded-3xl p-2 sm:mt-12 sm:p-3 ${TINT}`}>
            {compliance.items.map((item, i) => (
              <li
                key={item.name}
                {...reveal(i)}
                className="grid gap-5 rounded-2xl bg-page p-6 sm:p-7 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.1fr)_minmax(0,1.1fr)] lg:gap-10"
              >
                <h3 className="text-balance text-[20px] font-semibold leading-[1.3] text-ink">{item.name}</h3>
                <div>
                  <p className="text-[14px] leading-[1.4] text-body">{compliance.asksLabel}</p>
                  <p className="mt-1.5 text-pretty text-[16px] leading-[1.6] text-body">{item.asks}</p>
                </div>
                <div>
                  <p className="text-[14px] font-semibold leading-[1.4] text-link">{compliance.deliverLabel}</p>
                  <p className="mt-1.5 text-pretty text-[16px] leading-[1.6] text-ink">{item.deliver}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="why"
          aria-labelledby="why-heading"
          className={`grid scroll-mt-12 gap-10 ${PAD} py-12 sm:py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16`}
        >
          <div>
            <h2 id="why-heading" data-words="view" className={DISPLAY_H2}>
              <TwoToneWords lead={why.lead} rest={why.rest} />
            </h2>
            <div {...reveal(1)} className="group relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl bg-line-strong">
              <Image
                src={why.image.src}
                alt={why.image.alt}
                fill
                sizes="(min-width: 1024px) 44vw, calc(100vw - 48px)"
                className={ZOOM}
              />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-9 lg:py-2">
            <ul className="grid gap-8">
              {why.items.map((item, i) => (
                <li key={item.title} {...reveal(i)} className="group flex gap-4">
                  <ArrowMark className="mt-1 h-5 w-auto shrink-0 text-primary transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
                  <div>
                    <h3 className="text-[20px] font-semibold leading-[1.3] text-ink">{item.title}</h3>
                    <p className="mt-1 max-w-[56ch] text-pretty text-small leading-[1.6] text-body">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a
              href={why.link.href}
              className={`group inline-flex items-center gap-1.5 self-start rounded-sm text-small font-semibold text-link ${FOCUS}`}
            >
              <span className="underline-offset-4 group-hover:underline">{why.link.label}</span>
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
              className="-z-10 object-cover object-[70%_40%]"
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
              <p {...reveal(4)} className="mt-5 max-w-[46ch] text-pretty text-[clamp(18px,1.4vw,21px)] leading-[1.55] text-white/90">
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
              </div>
            </div>
          </div>
        </section>
      </div>
    </FramedPage>
  );
}
