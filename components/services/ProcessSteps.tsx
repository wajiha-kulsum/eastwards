import { ArrowMark } from "@/components/ui/ArrowMark";
import { ON_TINT, TINT } from "@/components/ui/framed";
import { reveal } from "@/lib/reveal";

/* Three or four step cards, shared by the service pages: arrows fill as the
   steps advance, and each result sits on its own surface, level across the
   cards. Four need more width, so they sit side by side only from xl. */
const COLUMNS = {
  3: { list: "lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr_auto] lg:gap-x-6 lg:gap-y-0", card: "lg:row-span-4 lg:grid-rows-subgrid", title: "lg:mt-12" },
  4: { list: "xl:grid-cols-4 xl:grid-rows-[auto_auto_1fr_auto] xl:gap-x-6 xl:gap-y-0", card: "xl:row-span-4 xl:grid-rows-subgrid", title: "xl:mt-12" },
};

export function ProcessSteps({
  steps,
  resultLabel,
}: {
  steps: readonly { title: string; body: string; result: string }[];
  resultLabel: string;
}) {
  const cols = COLUMNS[steps.length === 4 ? 4 : 3];
  return (
    <ol className={`mt-10 grid gap-4 sm:mt-12 ${cols.list}`}>
      {steps.map((step, i) => (
        <li key={step.title} {...reveal(i, 80)} className={`grid rounded-3xl p-6 sm:p-8 ${cols.card} ${TINT}`}>
          {/* how far along this step is: one arrow filled per step reached */}
          <div aria-hidden="true" className="flex gap-1.5 text-primary">
            {steps.map((reached, n) => (
              <ArrowMark key={reached.title} className={`h-7 w-auto ${n <= i ? "[&_path]:fill-current" : "opacity-40"}`} />
            ))}
          </div>
          <h3 className={`mt-8 text-[clamp(22px,1.9vw,28px)] font-semibold leading-[1.2] tracking-[-0.02em] text-ink ${cols.title}`}>
            {step.title}
          </h3>
          <p className={`mb-8 mt-3 max-w-[48ch] text-pretty text-small leading-[1.6] ${ON_TINT}`}>{step.body}</p>
          <div className="rounded-2xl bg-page px-5 py-4">
            <p className="text-[15px] leading-[1.4] text-body">{resultLabel}</p>
            <p className="mt-1 text-balance text-small font-semibold leading-[1.4] text-ink">{step.result}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
