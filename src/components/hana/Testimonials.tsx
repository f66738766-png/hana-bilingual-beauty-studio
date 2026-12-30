import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { images } from "@/config/images";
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
    <section id="testimonials" className="bg-burgundy-deep py-16 text-offwhite md:py-20 lg:py-28">
      <div className="container-hana grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="relative mx-auto w-full max-w-56 sm:max-w-64 lg:max-w-none">
            <div
              aria-hidden
              className="absolute top-3 -bottom-3 start-3 -end-3 border border-champagne/45"
            />
            <img
              src={images.testimonial.src}
              width={images.testimonial.width}
              height={images.testimonial.height}
              alt={t(ui.testimonials.imageAlt)}
              loading="lazy"
              className="relative aspect-4/5 w-full object-cover"
            />
          </div>
        </div>
        <div className="text-center lg:col-span-7 lg:col-start-6 lg:text-start">
          <p className="eyebrow flex items-center justify-center gap-3 text-butter lg:justify-start">
            <span aria-hidden className="h-px w-8 bg-current" />
            {t(ui.testimonials.eyebrow)}
          </p>
          <h2 className="sr-only">{t(ui.testimonials.title)}</h2>
          <div aria-live="polite" className="mt-6 flex min-h-56 flex-col justify-center">
            <figure key={index} className="fade-in">
              <span
                aria-hidden
                className="block font-[Cormorant_Garamond] text-6xl leading-none text-butter"
              >
                “
              </span>
              <blockquote className="display display-md mx-auto max-w-2xl normal-case lg:mx-0">
                {t(current.quote)}
              </blockquote>
              <figcaption className="mt-6 text-sm text-champagne">{t(current.author)}</figcaption>
            </figure>
          </div>
          <div className="mt-8 flex items-center justify-center gap-5 lg:justify-start">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t(ui.testimonials.prev)}
              className={ARROW}
            >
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
                  <span
                    className={cn(
                      "h-px transition-all duration-500",
                      i === index ? "w-7 bg-butter" : "w-4 bg-offwhite/40",
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t(ui.testimonials.next)}
              className={ARROW}
            >
              <ChevronRight className="size-5 rtl:-scale-x-100" />
            </button>
          </div>
          <p className="mt-8 text-xs text-offwhite/55">{t(ui.testimonials.demo)}</p>
        </div>
      </div>
    </section>
  );
}
