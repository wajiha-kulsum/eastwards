import type { Metadata } from "next";
import Image from "next/image";
import DotHero from "@/components/DotHero";
import DirectChannels from "@/components/DirectChannels";
import PageShell from "@/components/ui/PageShell";
import { TwoToneWords } from "@/components/ui/Words";
import { partners } from "@/lib/content";
import { reveal } from "@/lib/reveal";
import { pageMetadata } from "@/lib/seo";

/* Replicates the "MacBook Pro 16\" - 12" Paper artboard for the partnership
   page: hero chip + dot grid, split intro, number-on-blue advantage cards
   over a gradient strip, and the direct channels row. Sizes follow the
   Paper values at 1728 and scale down through the site tokens. */

export const metadata: Metadata = pageMetadata({
  title: "Partnership",
  description: partners.lede,
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <PageShell>
      <DotHero title={partners.title} lede={partners.lede} />

      {/* Split intro: muted statement left, relationship copy right.
          Paper: statement 60px y461, body 35px/775px y441. */}
      <section className="mt-14 md:grid md:grid-cols-2 md:gap-8">
        <div {...reveal(0)}>
          <p className="whitespace-pre-line font-display text-lead font-medium tracking-[-0.02em] text-ink">
            {partners.statement}
          </p>
        </div>
        <p {...reveal(2)} className="mt-8 text-small leading-[1.6] text-body md:mt-6">
          {partners.statementBody}
        </p>
      </section>

      {/* Why team up: three blue cards over a gradient strip. Paper: strip
          y920-1132, cards 425x383 r30 from y962, numbers 100px #4062E0. */}
      <section className="mt-16 sm:mt-20">
        <h2 data-words="view" className="font-display text-title font-semibold tracking-[-0.02em] text-ink">
          <TwoToneWords lead={partners.why.title} />
        </h2>

        <div className="relative mt-10">
          {/* partnership artwork strip behind the top of the cards (lg only:
              below that the strip is too short for the calibrated overlap) */}
          {/* 123RF image 251699917, Standard licence */}
          <Image
            src="/images/partners-strip.jpg"
            alt=""
            width={3547}
            height={1182}
            sizes="(min-width: 1024px) 1400px, 100vw"
            className="hidden aspect-[1547/232] w-full rounded-[30px] object-cover lg:block"
          />
          <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:-mt-[150px] lg:grid-cols-3 lg:justify-center lg:gap-6 xl:gap-[74px]">
            {partners.why.advantages.map((advantage, index) => (
              <article
                key={advantage.title}
                {...reveal(index, 80)}
                className="relative flex min-h-[300px] flex-col overflow-hidden rounded-[30px] bg-[#496EFD] p-6 text-white lg:h-[350px]"
              >
                {/* masked polygon near a corner, one per card, never
                    against the top-left number zone */}
                <Image
                  src="/images/polygon-6.svg"
                  alt=""
                  aria-hidden="true"
                  width={222}
                  height={256}
                  unoptimized
                  className={`pointer-events-none absolute h-[55%] w-auto max-w-none ${
                    index === 0
                      ? "top-[6px] right-[12px]"
                      : index === 1
                        ? "bottom-[6px] right-[12px]"
                        : "bottom-[6px] right-[28px]"
                  }`}
                />
                <div className="relative z-10 flex flex-1 flex-col text-white">
                  <p className="font-display text-display font-extrabold text-[#4062E0]">
                    0{index + 1}
                  </p>
                  <div className="mt-auto">
                    <h3 className="font-display text-small font-bold text-white">
                      {advantage.title}
                    </h3>
                    <p className="mt-3 max-w-[290px] text-small text-white">
                      {advantage.body}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Direct channels band, shared with About and Contact */}
      <DirectChannels />
    </PageShell>
  );
}
