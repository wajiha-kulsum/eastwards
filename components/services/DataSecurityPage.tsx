import Image from "next/image";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { BODY, FOCUS, FramedPage, ON_TINT, PAD, TINT, TINT_HOVER, TwoTone } from "@/components/ui/framed";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { ArrowMark } from "@/components/ui/ArrowMark";
import { BlurFade } from "@/components/ui/blur-fade";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { PillarNav } from "@/components/responsibility/PillarNav";
import { dataSecurity } from "@/lib/data-security";
import { ARROW_NUDGE, DISPLAY_H2, PhotoHero } from "./PhotoHero";
import { RecordJourney } from "./RecordJourney";

/* /services/data-security, the sibling of AI Security: same frame, hero and
   section bar. Its one idea is the example customer record that changes
   beside the seven services. Copy is data in lib/data-security.ts. */

const ZOOM =
  "object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03] motion-reduce:transition-none";

export default function DataSecurityPage() {
  const { hero, challenge, nav, services, why, process, cta, trademark } = dataSecurity;

  return (
    <FramedPage>
      <ScrollProgress />

      <section className={`${PAD} pb-14 pt-2 lg:pt-4`}>
        <PhotoHero
          image={hero.image}
          title={hero.title}
          highlight={hero.highlight}
          position="object-[64%_50%] max-[360px]:aspect-[3/4] md:h-[672px] lg:h-auto lg:object-[50%_28%]"
          scrim="from-black/90 via-black/60 via-45% to-transparent sm:via-black/70 sm:via-55% lg:from-black/90 lg:via-black/60 lg:via-40% lg:to-transparent lg:to-85%"
        />
        <BlurFade
          delay={0.45}
          className="reveal-fallback mt-8 grid gap-6 sm:mt-10 lg:grid-cols-12 lg:items-end lg:gap-10"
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

      {/* The case for acting now, beside one photo */}
      <section
        aria-labelledby="challenge-heading"
        className={`grid items-center gap-8 ${PAD} pb-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14`}
      >
        <div>
          <h2 id="challenge-heading" className={DISPLAY_H2}>
            {challenge.lead}
            <span className="text-body"> {challenge.rest}</span>
          </h2>
          <p className={`mt-6 max-w-[58ch] text-pretty ${BODY}`}>{challenge.body}</p>
        </div>
        <div className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-line-strong">
          <Image
            src={challenge.image.src}
            alt={challenge.image.alt}
            fill
            sizes="(min-width: 1024px) 50vw, calc(100vw - 48px)"
            className={ZOOM}
          />
        </div>
      </section>

      <div className="mt-6">
        <PillarNav label={nav.label} items={nav.items} action={nav.action} />

        <section
          id="services"
          aria-labelledby="services-heading"
          className={`scroll-mt-12 ${PAD} py-12 sm:py-16`}
        >
          <TwoTone id="services-heading" lead={services.lead} rest={services.rest} stack />
          <div className="mt-10 sm:mt-12">
            <RecordJourney />
          </div>
        </section>

        <section
          id="why"
          aria-labelledby="why-heading"
          className={`grid scroll-mt-12 gap-10 ${PAD} py-12 sm:py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16`}
        >
          <div>
            <h2 id="why-heading" className={DISPLAY_H2}>
              {why.lead}
              <span className="text-body"> {why.rest}</span>
            </h2>
            <div className="group relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl bg-line-strong">
              <Image
                src={why.image.src}
                alt={why.image.alt}
                fill
                sizes="(min-width: 1024px) 44vw, calc(100vw - 48px)"
                className={ZOOM}
              />
            </div>
          </div>
          <ul className="grid content-between gap-8 lg:py-2">
            {why.items.map((item) => (
              <li key={item.title} className="group flex gap-4">
                <ArrowMark className="mt-1 h-5 w-auto shrink-0 text-primary transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
                <div>
                  <h3 className="text-[20px] font-semibold leading-[1.3] text-ink">{item.title}</h3>
                  <p className="mt-1 max-w-[56ch] text-pretty text-small leading-[1.6] text-body">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section
          id="process"
          aria-labelledby="process-heading"
          className={`scroll-mt-12 ${PAD} py-12 sm:py-16`}
        >
          <TwoTone id="process-heading" lead={process.lead} rest={process.rest} stack />
          <ol className="mt-10 grid gap-4 sm:mt-12 lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr_auto] lg:gap-x-6 lg:gap-y-0">
            {process.steps.map((step, i) => (
              <li key={step.title} className={`grid rounded-3xl p-6 sm:p-8 lg:row-span-4 lg:grid-rows-subgrid ${TINT}`}>
                {/* how far along this step is: one arrow filled per step reached */}
                <div aria-hidden="true" className="flex gap-1.5 text-primary">
                  {process.steps.map((reached, n) => (
                    <ArrowMark key={reached.title} className={`h-7 w-auto ${n <= i ? "[&_path]:fill-current" : "opacity-40"}`} />
                  ))}
                </div>
                <h3 className="mt-8 text-[clamp(22px,1.9vw,28px)] font-semibold leading-[1.2] tracking-[-0.02em] text-ink lg:mt-12">
                  {step.title}
                </h3>
                <p className={`mb-8 mt-3 max-w-[48ch] text-pretty text-small leading-[1.6] ${ON_TINT}`}>{step.body}</p>
                {/* the result sits on its own surface, level across the three cards */}
                <div className="rounded-2xl bg-page px-5 py-4">
                  <p className="text-[15px] leading-[1.4] text-body">{process.resultLabel}</p>
                  <p className="mt-1 text-balance text-small font-semibold leading-[1.4] text-ink">{step.result}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="assessment" aria-labelledby="assessment-heading" className={`scroll-mt-12 ${PAD} pb-6 pt-8`}>
          <div className="relative isolate overflow-hidden rounded-3xl bg-ink">
            <Image
              src={cta.image.src}
              alt={cta.image.alt}
              fill
              sizes="95vw"
              className="-z-10 object-cover object-[50%_30%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-black/60 lg:bg-transparent lg:bg-gradient-to-r lg:from-black/90 lg:via-black/70 lg:to-black/10"
            />
            <div className="px-6 py-16 sm:px-10 lg:px-12 lg:py-24">
              <h2
                id="assessment-heading"
                className="max-w-[16ch] text-balance font-display text-[clamp(34px,4.2vw,64px)] font-bold leading-[1.04] tracking-[-0.03em] text-white"
              >
                {cta.title}
              </h2>
              <p className="mt-5 max-w-[46ch] text-pretty text-[clamp(18px,1.4vw,21px)] leading-[1.55] text-white/90">
                {cta.body}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <PrimaryButton
                  href={cta.action.href}
                  className="group min-h-12 gap-2 px-7 text-small active:scale-[0.97]"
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
          <p className="mt-5 text-[14px] leading-[1.5] text-body">{trademark}</p>
        </section>
      </div>
    </FramedPage>
  );
}
