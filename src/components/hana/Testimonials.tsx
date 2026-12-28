import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { testimonials } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const ARROW =
  "inline-flex size-11 cursor-pointer items-center justify-center border border-offwhite/30 transition-colors duration-300 hover:border-butter hover:text-butter";

export function Testimonials() {
  const { t, n } = useI18n();
  const [index, setIndex] = useState(0);
  const total = testimonials.length;
  const current = testimonials[index] ?? testimonials[0];
  if (!current) return null;
  const go = (delta: number) => setIndex((i) => (i + delta + total) % total);

  return (
    <section id="testimonials" className="bg-burgundy-deep py-20 text-offwhite md:py-28 lg:py-36">
      <div className="container-hana max-w-4xl text-center">
        <p className="eyebrow flex items-center justify-center gap-3 text-butter">
          <span aria-hidden className="h-px w-8 bg-current" />
          {t(ui.testimonials.eyebrow)}
        </p>
        <h2 className="sr-only">{t(ui.testimonials.title)}</h2>
        <div aria-live="polite" className="mt-10 flex min-h-56 flex-col items-center justify-center">
          <figure key={index} className="fade-in">
            <span aria-hidden className="block font-[Cormorant_Garamond] text-7xl leading-none text-butter">
              “
            </span>
            <blockquote className="display display-md mx-auto max-w-3xl normal-case">{t(current.quote)}</blockquote>
            <figcaption className="mt-7 text-sm text-champagne">{t(current.author)}</figcaption>
          </figure>
        </div>
        <div className="mt-10 flex items-center justify-center gap-5">
          <button type="button" onClick={() => go(-1)} aria-label={t(ui.testimonials.prev)} className={ARROW}>
            <ChevronLeft className="size-5 rtl:-scale-x-100" />
          </button>
          <div className="flex items-center gap-1">
            {testimonials.map((item, i) => (
              <button
                key={item.quote.en}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${t(ui.testimonials.goto)} ${n(i + 1)}`}
                aria-current={i === index}
                className="flex size-8 cursor-pointer items-center justify-center"
              >
                <span className={cn("h-px transition-all duration-500", i === index ? "w-7 bg-butter" : "w-4 bg-offwhite/40")} />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(1)} aria-label={t(ui.testimonials.next)} className={ARROW}>
            <ChevronRight className="size-5 rtl:-scale-x-100" />
          </button>
        </div>
        <p className="mt-10 text-xs text-offwhite/55">{t(ui.testimonials.demo)}</p>
      </div>
    </section>
  );
}
