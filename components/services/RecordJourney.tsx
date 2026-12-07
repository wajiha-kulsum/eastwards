"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowMark } from "@/components/ui/ArrowMark";
import { ON_TINT, TINT } from "@/components/ui/framed";

/* A list of services beside one example (a customer record on Data Security,
   a release on Application Security). On wide screens the example stays in
   view and changes to match the service being read; on narrower ones each
   service carries its own copy of it. */

type Example = {
  title: string;
  rows: readonly { label: string; value: string; on: boolean }[];
  note: string;
};

type Service = {
  id: string;
  title: string;
  outcome: string;
  body: string;
  points?: readonly string[];
  record: Example;
};

function Record({ record, example, className = "" }: { record: Example; example: string; className?: string }) {
  return (
    <figure className={`rounded-3xl p-6 sm:p-8 ${TINT} ${className}`}>
      <figcaption className="flex items-baseline justify-between gap-4">
        <span className="text-small font-semibold text-ink">{record.title}</span>
        <span className={`shrink-0 text-[14px] ${ON_TINT}`}>{example}</span>
      </figcaption>
      <dl className="mt-5 grid gap-2">
        {record.rows.map((row) => (
          <div
            key={row.label}
            className="flex min-h-12 items-center justify-between gap-4 rounded-xl bg-page px-4 py-2"
          >
            <dt className="text-[16px] text-body">{row.label}</dt>
            <dd
              className={`text-right text-[16px] font-semibold tabular-nums ${row.on ? "text-link" : "text-ink"}`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-[16px] leading-[1.5] text-ink">{record.note}</p>
    </figure>
  );
}

export function RecordJourney({ items, example }: { items: readonly Service[]; example: string }) {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    // the last service to pass the middle of the screen is the one being read:
    // measured on scroll, because an observer misses rows a fast scroll jumps over
    const read = () => {
      const rows = [...(list.current?.children ?? [])];
      const passed = rows.filter((row) => row.getBoundingClientRect().top <= window.innerHeight * 0.5);
      setActive(Math.max(0, passed.length - 1));
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
      <div className="hidden lg:block">
        <div className="sticky top-[168px]">
          <Record
            key={items[active].id}
            record={items[active].record}
            example={example}
            className="motion-safe:animate-[ew-rise_0.45s_cubic-bezier(0.22,1,0.36,1)]"
          />
          {/* where this service sits among the seven */}
          <div aria-hidden="true" className="mt-5 flex gap-1.5">
            {items.map((item, i) => (
              <span
                key={item.id}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i <= active ? "bg-primary" : "bg-line-strong"}`}
              />
            ))}
          </div>
        </div>
      </div>

      <ol ref={list} className="grid gap-14 lg:gap-0 lg:pb-20">
        {items.map((item, i) => (
          <li
            key={item.id}
            className="group lg:flex lg:min-h-[280px] lg:flex-col lg:justify-center lg:py-8"
          >
            <div className="flex gap-4">
              <ArrowMark
                className={`mt-1 h-6 w-auto shrink-0 text-primary transition-transform duration-300 ease-out group-hover:translate-x-0.5 ${
                  i === active ? "lg:[&_path]:fill-current" : ""
                }`}
              />
              <div className="min-w-0">
                <h3 className="text-balance text-[clamp(22px,1.9vw,28px)] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[46ch] text-pretty text-small font-medium leading-[1.45] text-link">
                  {item.outcome}
                </p>
                <p className="mt-2 max-w-[56ch] text-pretty text-small leading-[1.6] text-body">{item.body}</p>
                {item.points ? (
                  <ul className="mt-4 grid max-w-[56ch] gap-2">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3 text-pretty text-[16px] leading-[1.5] text-body">
                        <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
            <Record record={item.record} example={example} className="mt-6 lg:hidden" />
          </li>
        ))}
      </ol>
    </div>
  );
}
