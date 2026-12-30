import { images } from "@/config/images";
import { philosophy } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";

import { Reveal, SectionHeading } from "./primitives";

export function About() {
  const { t, n } = useI18n();
  return (
    <section id="about" className="paper bg-offwhite py-16 md:py-20 lg:py-28">
      <div className="container-hana grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <div className="relative me-5 mb-5">
            <div aria-hidden className="absolute -end-5 -bottom-5 h-2/3 w-2/3 bg-butter" />
            <img
              src={images.about.src}
              width={images.about.width}
              height={images.about.height}
              alt={t(ui.about.imageAlt)}
              loading="lazy"
              className="relative aspect-4/5 w-full object-cover"
            />
          </div>
        </Reveal>

        <div className="lg:col-span-6 lg:col-start-7">
          <SectionHeading eyebrow={t(ui.about.eyebrow)} title={t(ui.about.title)} />
          <Reveal delay={100}>
            <p className="mt-7 max-w-xl text-base text-muted-foreground">{t(ui.about.body)}</p>
            <ul className="mt-10 border-t border-border">
              {philosophy.map((item, i) => (
                <li
                  key={item.title.en}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-b border-border py-5"
                >
                  <span className="font-[Cormorant_Garamond] text-lg text-burgundy">
                    {n(String(i + 1).padStart(2, "0"))}
                  </span>
                  <div>
                    <h3 className="font-semibold">{t(item.title)}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{t(item.text)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
