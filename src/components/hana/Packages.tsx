import { packages } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { btn, Reveal, SectionHeading } from "./primitives";

export function Packages() {
  const { t, n } = useI18n();
  return (
    <section id="packages" className="bg-ivory py-20 md:py-28 lg:py-36">
      <div className="container-hana">
        <SectionHeading
          align="center"
          eyebrow={t(ui.packages.eyebrow)}
          title={t(ui.packages.title)}
          intro={t(ui.packages.intro)}
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {packages.map((pack, i) => (
            <Reveal key={pack.id} delay={i * 100} className="flex">
              <article
                className={cn(
                  "flex w-full flex-col p-8 sm:p-10",
                  pack.featured ? "bg-burgundy text-offwhite lg:-my-5 lg:py-14" : "border border-espresso/15 bg-offwhite",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className={cn("font-[Cormorant_Garamond] text-3xl", pack.featured ? "text-butter" : "text-burgundy")}>
                    {n(String(i + 1).padStart(2, "0"))}
                  </span>
                  {pack.featured ? <span className="eyebrow bg-butter px-3 py-1 text-espresso">{t(ui.packages.featured)}</span> : null}
                </div>
                <h3 className="display display-md mt-8">{t(pack.name)}</h3>
                <p className={cn("script mt-2 text-xl", pack.featured ? "text-butter" : "text-burgundy")}>{t(pack.summary)}</p>
                <ul className={cn("mt-8 flex-1 border-t", pack.featured ? "border-offwhite/20" : "border-espresso/15")}>
                  {pack.items.map((item) => (
                    <li key={item.en} className={cn("border-b py-3.5", pack.featured ? "border-offwhite/20" : "border-espresso/15")}>
                      {t(item)}
                    </li>
                  ))}
                </ul>
                <a href="#appointment" className={btn(pack.featured ? "butter" : "outlineDark", "mt-9")}>
                  {t(ui.packages.cta)}
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
