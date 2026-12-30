import { packages } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { btn, Ornament, Reveal, SectionHeading } from "./primitives";

export function Packages() {
  const { t, n } = useI18n();
  return (
    <section id="packages" className="paper bg-offwhite py-16 md:py-20 lg:py-28">
      <div className="container-hana">
        <Ornament className="mb-9 text-burgundy" />
        <SectionHeading
          align="center"
          eyebrow={t(ui.packages.eyebrow)}
          title={t(ui.packages.title)}
          intro={t(ui.packages.intro)}
        />
        {/* One shared sheet with three columns, rather than three separate cards */}
        <Reveal className="mt-12 lg:mt-16">
          <div className="grid border border-espresso/15 bg-offwhite lg:grid-cols-3">
            {packages.map((pack, i) => (
              <article
                key={pack.id}
                className={cn(
                  "flex flex-col p-7 sm:p-8",
                  pack.featured
                    ? "relative bg-burgundy text-offwhite lg:-my-4 lg:py-12"
                    : "border-espresso/15 not-first:border-t lg:not-first:border-t-0",
                )}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={cn(
                      "font-[Cormorant_Garamond] text-2xl",
                      pack.featured ? "text-butter" : "text-burgundy",
                    )}
                  >
                    {n(String(i + 1).padStart(2, "0"))}
                  </span>
                  {pack.featured ? (
                    <span className="eyebrow bg-butter px-3 py-1 text-espresso">
                      {t(ui.packages.featured)}
                    </span>
                  ) : null}
                </div>
                <h3 className="display display-md mt-6">{t(pack.name)}</h3>
                <p
                  className={cn(
                    "script mt-1.5 text-lg",
                    pack.featured ? "text-butter" : "text-burgundy",
                  )}
                >
                  {t(pack.summary)}
                </p>
                <ul
                  className={cn(
                    "mt-6 flex-1 border-t",
                    pack.featured ? "border-offwhite/20" : "border-espresso/15",
                  )}
                >
                  {pack.items.map((item) => (
                    <li
                      key={item.en}
                      className={cn(
                        "border-b py-3",
                        pack.featured ? "border-offwhite/20" : "border-espresso/15",
                      )}
                    >
                      {t(item)}
                    </li>
                  ))}
                </ul>
                <a
                  href="#appointment"
                  className={btn(pack.featured ? "butter" : "outlineDark", "mt-8")}
                >
                  {t(ui.packages.cta)}
                </a>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
