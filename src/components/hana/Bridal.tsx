import { images } from "@/config/images";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";

import { btn, openServiceCategory, Reveal } from "./primitives";

export function Bridal() {
  const { t } = useI18n();
  return (
    <section id="bridal" className="paper bg-offwhite py-16 md:py-20 lg:py-28">
      <div className="container-hana grid items-center lg:grid-cols-12">
        <Reveal className="lg:col-span-8 lg:row-start-1 lg:col-start-1">
          <div className="img-zoom overflow-hidden">
            <img
              src={images.bridal.src}
              width={images.bridal.width}
              height={images.bridal.height}
              alt={t(ui.bridal.imageAlt)}
              loading="lazy"
              className="aspect-5/4 w-full object-cover"
            />
          </div>
        </Reveal>
        <Reveal
          delay={120}
          className="relative z-10 -mt-12 mx-4 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mx-0 lg:mt-0"
        >
          <div className="border-t-2 border-burgundy bg-ivory p-6 sm:p-8 lg:p-11">
            <p className="eyebrow text-burgundy">{t(ui.bridal.eyebrow)}</p>
            <h2 className="display display-md mt-5">{t(ui.bridal.title)}</h2>
            <p className="mt-5 text-muted-foreground">{t(ui.bridal.body)}</p>
            <ul className="mt-6 space-y-3">
              {ui.bridal.points.map((point) => (
                <li key={point.en} className="flex items-center gap-3 text-sm md:text-base">
                  <span aria-hidden className="h-px w-6 shrink-0 bg-burgundy" />
                  {t(point)}
                </li>
              ))}
            </ul>
            <a
              href="#all-services"
              onClick={() => openServiceCategory("special")}
              className={btn("burgundy", "mt-9")}
            >
              {t(ui.bridal.cta)}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
