import { ArrowUpRight, Clock, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { brand, contact } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { btn, Reveal, SectionHeading } from "./primitives";

export const whatsappLink = `https://wa.me/${contact.whatsappNumber}`;

function Row({
  icon,
  label,
  wide,
  children,
}: {
  icon: ReactNode;
  label: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        wide && "sm:col-span-2",
        "grid grid-cols-[1.75rem_minmax(0,1fr)] gap-4 border-b border-offwhite/15 py-4",
      )}
    >
      <span className="mt-1 text-butter">{icon}</span>
      <div className="min-w-0">
        <dt className="eyebrow text-champagne">{label}</dt>
        <dd className="mt-1.5">{children}</dd>
      </div>
    </div>
  );
}

function DemoTag() {
  const { t } = useI18n();
  return (
    <span className="ms-2 inline-block border border-champagne/50 px-2 py-0.5 align-middle text-[0.7rem] leading-none text-champagne">
      {t(ui.common.demo)}
    </span>
  );
}

/** Illustrative location drawing, not a real map. */
function MapIllustration({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 480 360"
      role="img"
      aria-label={label}
      className="size-full bg-ivory text-espresso"
    >
      <g stroke="currentColor" strokeOpacity="0.16" fill="none">
        <path d="M-10 250C90 220 150 260 250 215S410 150 500 170" strokeWidth="16" />
        <path d="M90-10c20 90-10 160 30 240s20 100 10 140" strokeWidth="9" />
        <path d="M330-10c-20 80 30 130 10 210s10 120 30 170" strokeWidth="9" />
        <path d="M-10 90c120 20 200-20 300 10s140 10 210 0" strokeWidth="6" />
        <path d="M-10 320c110-20 220 10 500-10M200-10c10 60-20 110 0 180" strokeWidth="4" />
      </g>
      <g fill="none" stroke="var(--burgundy)">
        <circle cx="238" cy="150" r="46" strokeOpacity="0.25" />
        <circle cx="238" cy="150" r="24" strokeOpacity="0.5" />
      </g>
      <path
        d="M238 110c-17 0-30 13-30 29 0 21 30 49 30 49s30-28 30-49c0-16-13-29-30-29Z"
        fill="var(--burgundy)"
      />
      <circle cx="238" cy="139" r="9" fill="var(--butter)" />
    </svg>
  );
}

export function Contact() {
  const { t } = useI18n();
  return (
    <section id="contact" className="bg-espresso py-20 text-offwhite md:py-28 lg:py-36">
      <div className="container-hana grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:order-2 lg:col-span-7 lg:col-start-6">
          <SectionHeading tone="dark" eyebrow={t(ui.contact.eyebrow)} title={t(ui.contact.title)} />
          <Reveal delay={100}>
            <p className="mt-6 text-lg">{t(brand.fullName)}</p>
            <dl className="mt-6 grid border-t border-offwhite/15 sm:grid-cols-2 sm:gap-x-8">
              <Row
                icon={<MapPin aria-hidden className="size-5" strokeWidth={1.5} />}
                label={t(ui.contact.address)}
                wide
              >
                {t(contact.address)}
                <DemoTag />
              </Row>
              <Row
                icon={<Phone aria-hidden className="size-5" strokeWidth={1.5} />}
                label={t(ui.contact.phone)}
              >
                <a href={contact.phoneHref} dir="ltr" className="hover:text-butter">
                  {t(contact.phoneDisplay)}
                </a>
                <DemoTag />
              </Row>
              <Row
                icon={<MessageCircle aria-hidden className="size-5" strokeWidth={1.5} />}
                label={t(ui.contact.whatsapp)}
              >
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="hover:text-butter"
                >
                  {t(contact.whatsappDisplay)}
                </a>
                <DemoTag />
              </Row>
              <Row
                icon={<Instagram aria-hidden className="size-5" strokeWidth={1.5} />}
                label={t(ui.contact.instagram)} wide
              >
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="hover:text-butter"
                >
                  {contact.instagramHandle}
                </a>
                <DemoTag />
              </Row>
              <Row
                icon={<Clock aria-hidden className="size-5" strokeWidth={1.5} />}
                label={t(ui.contact.hours)}
                wide
              >
                <ul className="space-y-1">
                  {contact.hours.map((h) => (
                    <li key={h.days.en} className="flex flex-wrap justify-between gap-x-6">
                      <span>{t(h.days)}</span>
                      <span className="text-offwhite/75">{t(h.time)}</span>
                    </li>
                  ))}
                </ul>
              </Row>
            </dl>
            <p className="mt-6 text-sm text-offwhite/55">{t(ui.contact.demoNote)}</p>
          </Reveal>
        </div>

        <Reveal className="flex flex-col lg:order-1 lg:col-span-4 lg:row-start-1">
          <div className="relative aspect-4/3 overflow-hidden rounded-t-full lg:aspect-auto lg:min-h-96 lg:flex-1">
            <MapIllustration label={t(ui.contact.mapAlt)} />
            <span className="display display-md absolute start-5 bottom-5 text-burgundy">
              {t(ui.contact.mapLabel)}
            </span>
          </div>
          <a
            href={contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={btn("butter", "mt-5 w-full")}
          >
            {t(ui.contact.directions)}
            <ArrowUpRight aria-hidden className="size-4 rtl:-scale-x-100" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
