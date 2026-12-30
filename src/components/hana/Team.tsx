import { images } from "@/config/images";
import { team } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeading } from "./primitives";

export function Team() {
  const { t } = useI18n();
  return (
    <section id="team" className="paper bg-offwhite py-16 md:py-20 lg:py-28">
      <div className="container-hana">
        <SectionHeading eyebrow={t(ui.team.eyebrow)} title={t(ui.team.title)} />
        <div className="mt-11 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {team.map((member, i) => {
            const image = images.team[member.key];
            return (
              <Reveal key={member.key} delay={i * 90} className={cn(i % 2 === 1 && "lg:mt-11")}>
                <article>
                  <div className="img-zoom overflow-hidden bg-ivory">
                    <img
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt={`${t(ui.team.portrait)} ${t(member.name)}`}
                      loading="lazy"
                      className="aspect-4/5 w-full object-cover"
                    />
                  </div>
                  <h3 className="display display-sm mt-5">{t(member.name)}</h3>
                  <p className="eyebrow mt-2 text-burgundy">{t(member.role)}</p>
                  <p className="mt-3 text-sm text-muted-foreground">{t(member.bio)}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
