import { ArrowUp, Instagram, MessageCircle, Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { brand, contact, nav } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { whatsappLink } from "./Contact";
import { LangSwitch } from "./Header";
import { Logo } from "./primitives";

export function Footer() {
  const { t, n } = useI18n();
  return (
    <footer className="border-t border-champagne/20 bg-burgundy-deep py-16 text-offwhite">
      <div className="container-hana">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo sub="Beauty Studio" />
            <p className="script mt-7 text-2xl text-butter">{t(brand.tagline)}</p>
            <p className="mt-3 text-sm text-offwhite/65">{t(brand.area)}</p>
          </div>
          <nav aria-label={t(ui.footer.explore)} className="md:col-span-4">
            <h2 className="eyebrow text-champagne">{t(ui.footer.explore)}</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-offwhite/85 transition-colors hover:text-butter"
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <h2 className="eyebrow text-champagne">{t(ui.footer.reach)}</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 hover:text-butter"
                >
                  <Instagram aria-hidden className="size-4" /> {t(ui.contact.instagram)}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 hover:text-butter"
                >
                  <MessageCircle aria-hidden className="size-4" /> {t(ui.contact.whatsapp)}
                </a>
              </li>
              <li>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-3 hover:text-butter"
                >
                  <Phone aria-hidden className="size-4" />{" "}
                  <span dir="ltr">{t(contact.phoneDisplay)}</span>
                </a>
              </li>
            </ul>
            <LangSwitch className="mt-7" />
          </div>
        </div>
        <p className="mt-11 border-t border-offwhite/15 pt-6 text-xs text-offwhite/55">
          © {n(2026)} {t(brand.fullName)} — {t(ui.footer.rights)}
        </p>
      </div>
    </footer>
  );
}

export function ScrollTopButton() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label={t(ui.common.scrollTop)}
      onClick={() => window.scrollTo({ top: 0 })}
      className={cn(
        "fixed end-4 bottom-4 z-40 inline-flex size-12 cursor-pointer items-center justify-center border border-champagne/50 bg-burgundy text-butter transition-opacity duration-500 hover:bg-burgundy-deep sm:end-6 sm:bottom-6",
        show ? "opacity-100" : "pointer-events-none opacity-0",
      )}
      tabIndex={show ? 0 : -1}
    >
      <ArrowUp aria-hidden className="size-5" />
    </button>
  );
}
