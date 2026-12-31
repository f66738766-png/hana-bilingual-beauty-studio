import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { images } from "@/config/images";
import { faqs } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";

import { Reveal, SectionHeading } from "./primitives";

export function FAQ() {
  const { t, dir } = useI18n();
  return (
    <section id="faq" className="paper bg-offwhite py-16 md:py-20 lg:py-28">
      <div className="container-hana grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading
            eyebrow={t(ui.faq.eyebrow)}
            title={t(ui.faq.title)}
            intro={t(ui.faq.intro)}
          />
          <Reveal delay={100} className="mt-9">
            <img
              src={images.faq.src}
              width={images.faq.width}
              height={images.faq.height}
              alt={t(ui.faq.imageAlt)}
              loading="lazy"
              className="aspect-16/9 w-full object-cover lg:aspect-square"
            />
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7 lg:col-start-6">
          <Accordion type="single" collapsible dir={dir} className="border-t border-espresso/20">
            {faqs.map((item) => (
              <AccordionItem key={item.q.en} value={item.q.en} className="border-espresso/20">
                <AccordionTrigger className="gap-6 py-5 text-base font-semibold hover:text-burgundy">
                  {t(item.q)}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-6 text-base text-muted-foreground">
                  {t(item.a)}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
