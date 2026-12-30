import { images } from "@/config/images";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";

import { btn } from "./primitives";

export function Hero() {
  const { t } = useI18n();
  return (
    <section id="home" className="relative isolate overflow-hidden bg-burgundy-deep text-offwhite">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-b from-espresso/80 via-espresso/10 to-espresso/85"
      />
      <div className="container-hana grid min-h-[min(100svh,50rem)] items-center gap-12 pt-28 pb-16 lg:grid-cols-12 lg:gap-8 lg:pt-32 lg:pb-24">
        <div className="fade-in lg:col-span-6">
          <p className="eyebrow flex items-center gap-3 text-butter">
            <span aria-hidden className="h-px w-10 bg-current" />
            {t(ui.hero.eyebrow)}
          </p>
          <h1 className="display display-xl mt-6">
            <span className="block">{t(ui.hero.line1)}</span>
            <span className="block text-butter">{t(ui.hero.line2)}</span>
          </h1>
          <p className="mt-6 max-w-md text-base text-offwhite/80">{t(ui.hero.copy)}</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#appointment" className={btn("butter")}>
              {t(ui.common.book)}
            </a>
            <a href="#services" className={btn("outlineLight")}>
              {t(ui.hero.secondary)}
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <div className="relative mx-auto w-full max-w-80 sm:max-w-96">
            <div
              aria-hidden
              className="absolute -inset-3 rounded-t-full border border-champagne/40"
            />
            <div className="relative aspect-4/5 overflow-hidden rounded-t-full bg-espresso">
              <img
                src={images.hero.src}
                width={images.hero.width}
                height={images.hero.height}
                alt={t(ui.hero.imageAlt)}
                fetchPriority="high"
                className="size-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="eyebrow absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-offwhite/60 transition-colors hover:text-butter lg:flex"
      >
        {t(ui.hero.scroll)}
        <span aria-hidden className="h-10 w-px bg-current" />
      </a>
    </section>
  );
}
