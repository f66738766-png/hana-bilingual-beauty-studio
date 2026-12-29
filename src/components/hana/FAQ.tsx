import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqs } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";

import { Reveal, SectionHeading } from "./primitives";

export function FAQ() {
  const { t, dir } = useI18n();
  return (
    <section id="faq" className="bg-ivory py-20 md:py-28 lg:py-36">
      <div className="container-hana grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow={t(ui.faq.eyebrow)} title={t(ui.faq.title)} intro={t(ui.faq.intro)} />
        </div>
        <Reveal className="lg:col-span-7 lg:col-start-6">
          <Accordion type="single" collapsible dir={dir} className="border-t border-espresso/20">
            {faqs.map((item) => (
              <AccordionItem key={item.q.en} value={item.q.en} className="border-espresso/20">
                <AccordionTrigger className="gap-6 py-6 text-base font-semibold hover:text-burgundy md:text-lg">
                  {t(item.q)}
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-6 text-base text-muted-foreground">{t(item.a)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
