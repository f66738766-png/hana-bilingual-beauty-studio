import { useEffect, useState } from "react";

import { serviceCategories } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { btn, Reveal, SectionHeading } from "./primitives";

export function AllServices() {
  const { t, n } = useI18n();
  const [active, setActive] = useState(serviceCategories[0]?.id ?? "hair");
  const category = serviceCategories.find((c) => c.id === active) ?? serviceCategories[0];

  useEffect(() => {
    const onPick = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (serviceCategories.some((c) => c.id === id)) setActive(id);
    };
    window.addEventListener("hana:service-category", onPick);
    return () => window.removeEventListener("hana:service-category", onPick);
  }, []);

  if (!category) return null;

  return (
    <section id="all-services" className="bg-burgundy py-20 text-offwhite md:py-28 lg:py-36">
      <div className="container-hana grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading
            tone="dark"
            eyebrow={t(ui.services.eyebrow)}
            title={t(ui.services.title)}
            intro={t(ui.services.intro)}
          />
          <div
            role="tablist"
            aria-label={t(ui.services.tabs)}
            className="mt-10 flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:border-t lg:border-offwhite/15"
          >
            {serviceCategories.map((c) => {
              const selected = c.id === active;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls="services-panel"
                  onClick={() => setActive(c.id)}
                  className={cn(
                    "min-h-11 cursor-pointer border px-4 py-2 text-start text-base transition-colors duration-300 lg:flex lg:items-center lg:justify-between lg:border-0 lg:border-b lg:border-offwhite/15 lg:px-0 lg:py-4 lg:text-lg",
                    selected
                      ? "border-butter bg-butter text-espresso lg:bg-transparent lg:text-butter"
                      : "border-offwhite/30 text-offwhite/80 hover:text-butter",
                  )}
                >
                  {t(c.title)}
                  <span
                    aria-hidden
                    className={cn(
                      "hidden h-px bg-butter transition-all duration-500 lg:block",
                      selected ? "w-10" : "w-0",
                    )}
                  />
                </button>
              );
            })}
          </div>
        </div>

        <Reveal className="lg:col-span-7 lg:col-start-6">
          <div
            id="services-panel"
            role="tabpanel"
            aria-labelledby={`tab-${category.id}`}
            key={category.id}
            className="fade-in"
          >
            <p className="script text-2xl text-butter md:text-3xl">{t(category.note)}</p>
            <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
              {category.items.map((item, i) => (
                <li
                  key={item.en}
                  className="flex items-baseline gap-4 border-b border-offwhite/15 py-4"
                >
                  <span className="font-[Cormorant_Garamond] text-sm text-champagne">
                    {n(String(i + 1).padStart(2, "0"))}
                  </span>
                  <span className="text-base">{t(item)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-offwhite/65">{t(ui.services.note)}</p>
            <a href="#appointment" className={btn("butter", "mt-8")}>
              {t(ui.services.cta)}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
