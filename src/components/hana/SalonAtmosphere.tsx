import { images } from "@/config/images";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";

import { Reveal } from "./primitives";

export function SalonAtmosphere() {
  const { t } = useI18n();
  return (
    <section
      id="atmosphere"
      className="relative isolate flex min-h-[34rem] items-end overflow-hidden bg-espresso text-offwhite md:min-h-[44rem]"
    >
      <img
        src={images.salon.src}
        width={images.salon.width}
        height={images.salon.height}
        alt={t(ui.atmosphere.imageAlt)}
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-espresso/90 via-espresso/35 to-transparent"
      />
      <div className="container-hana pt-40 pb-14 md:pb-20">
        <Reveal className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-butter">
            <span aria-hidden className="h-px w-8 bg-current" />
            {t(ui.atmosphere.eyebrow)}
          </p>
          <h2 className="display display-lg mt-5">{t(ui.atmosphere.statement)}</h2>
          <p className="mt-5 max-w-lg text-offwhite/80">{t(ui.atmosphere.body)}</p>
        </Reveal>
      </div>
    </section>
  );
}
