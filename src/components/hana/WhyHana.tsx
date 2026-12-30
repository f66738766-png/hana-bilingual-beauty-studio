import { Armchair, Droplet, Eye, Sparkles } from "lucide-react";

import { values } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";

import { Reveal, SectionHeading } from "./primitives";

const ICONS = { sparkle: Sparkles, eye: Eye, droplet: Droplet, armchair: Armchair };

export function WhyHana() {
  const { t } = useI18n();
  return (
    <section id="why" className="bg-butter py-16 md:py-20">
      <div className="container-hana">
        <SectionHeading eyebrow={t(ui.why.eyebrow)} title={t(ui.why.title)} />
        <ul className="mt-11 grid border-t border-espresso/20 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => {
            const Icon = ICONS[value.icon];
            return (
              <li
                key={value.icon}
                className="border-b border-espresso/20 py-8 lg:border-e lg:px-7 lg:first:ps-0 lg:last:border-e-0"
              >
                <Reveal delay={i * 90}>
                  <Icon aria-hidden strokeWidth={1.25} className="size-8 text-burgundy" />
                  <h3 className="mt-6 text-lg font-semibold leading-snug">{t(value.title)}</h3>
                  <p className="mt-3 text-sm text-espresso/75">{t(value.text)}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
