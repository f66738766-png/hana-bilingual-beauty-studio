import { ArrowUpRight } from "lucide-react";

import { images } from "@/config/images";
import { signatureServices } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { openServiceCategory, Reveal, SectionHeading } from "./primitives";

// Each card has its own width, crop and vertical offset so the row reads as an editorial spread.
const LAYOUT = [
  { wrap: "lg:col-span-5", ratio: "aspect-4/5" },
  { wrap: "lg:col-span-4 lg:mt-28", ratio: "aspect-3/4" },
  { wrap: "lg:col-span-3 lg:mt-10", ratio: "aspect-4/5 lg:aspect-2/3" },
] as const;

export function SignatureServices() {
  const { t, n } = useI18n();
  return (
    <section id="services" className="bg-ivory py-16 md:py-20 lg:py-28">
      <div className="container-hana">
        <SectionHeading
          eyebrow={t(ui.signature.eyebrow)}
          title={t(ui.signature.title)}
          intro={t(ui.signature.intro)}
        />
        <div className="mt-11 grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {signatureServices.map((service, i) => {
            const layout = LAYOUT[i] ?? LAYOUT[0];
            const image = images.signature[service.key];
            return (
              <Reveal
                key={service.key}
                delay={i * 120}
                className={cn(layout.wrap, i === 0 && "sm:col-span-2")}
              >
                <article className="group">
                  <div
                    className={cn("img-zoom relative overflow-hidden bg-espresso", layout.ratio)}
                  >
                    <img
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt={t(ui.signature.alt[service.key])}
                      loading="lazy"
                      className="size-full object-cover"
                    />
                    <span className="absolute start-4 top-4 bg-butter px-3 py-1 font-[Cormorant_Garamond] text-lg text-espresso">
                      {n(String(i + 1).padStart(2, "0"))}
                    </span>
                  </div>
                  <h3 className="display display-sm mt-6">{t(service.title)}</h3>
                  <p className="mt-3 text-sm text-muted-foreground md:text-base">
                    {t(service.text)}
                  </p>
                  <a
                    href="#all-services"
                    onClick={() => openServiceCategory(service.category)}
                    className="btn-text mt-5 inline-flex items-center gap-2 text-burgundy"
                  >
                    <span className="link-line">{t(ui.common.explore)}</span>
                    <ArrowUpRight aria-hidden className="size-4 rtl:-scale-x-100" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
