import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { images } from "@/config/images";
import { nav } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { btn, Logo } from "./primitives";

function LangSwitch({ className }: { className?: string }) {
  const { t, toggle } = useI18n();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t(ui.common.switchLangAria)}
      className={cn(
        "inline-flex h-10 min-w-11 cursor-pointer items-center justify-center border border-current/35 px-3 font-[Vazirmatn] text-sm font-medium transition-colors duration-300 hover:border-butter hover:text-butter",
        className,
      )}
    >
      {t(ui.common.switchLangShort)}
    </button>
  );
}

export function Header() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 isolate z-50 border-b bg-espresso text-offwhite transition-[border-color,box-shadow] duration-500",
          scrolled || open ? "border-champagne/30 shadow-lg shadow-espresso/30" : "border-champagne/20",
        )}
      >
        {/* Softly blurred salon photograph behind the bar, darkened so the content stays readable */}
        <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
          <img
            src={images.headerBackdrop.src}
            width={images.headerBackdrop.width}
            height={images.headerBackdrop.height}
            alt=""
            className="size-full scale-110 object-cover object-[70%_35%] blur-[2px]"
          />
          <div
            className={cn(
              "absolute inset-0 bg-linear-to-b from-espresso/70 to-espresso/55 transition-opacity duration-500",
              scrolled || open ? "opacity-100" : "opacity-85",
            )}
          />
        </div>
        <div className="container-hana flex h-16 items-center justify-between gap-4 lg:h-20">
          <a href="#home" aria-label="HANA" className="shrink-0 text-offwhite">
            <Logo />
          </a>

          <nav aria-label={t(ui.common.mainNav)} className="hidden xl:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="eyebrow whitespace-nowrap text-offwhite/85 transition-colors duration-300 hover:text-butter"
                  >
                    {t(item.label)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <LangSwitch />
            <a
              href="#appointment"
              className={btn("butter", "hidden min-h-10 px-5 py-2 sm:inline-flex")}
            >
              {t(ui.common.appointment)}
            </a>
            <button
              type="button"
              className="inline-flex size-10 cursor-pointer items-center justify-center border border-current/35 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={t(open ? ui.common.closeMenu : ui.common.openMenu)}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </header>
      {open ? (
        <div
          id="mobile-menu"
          className="fade-in fixed inset-x-0 top-16 bottom-0 z-40 text-offwhite overflow-y-auto bg-espresso lg:top-20 xl:hidden"
        >
          <nav
            aria-label={t(ui.common.mainNav)}
            className="container-hana flex min-h-full flex-col py-8"
          >
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <li key={item.id} className="border-b border-champagne/15">
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-5 py-3.5 transition-colors hover:text-butter"
                  >
                    <span className="font-[Cormorant_Garamond] text-sm text-champagne" dir="ltr">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="display display-md">{t(item.label)}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#appointment"
              onClick={() => setOpen(false)}
              className={btn("butter", "mt-8 w-full")}
            >
              {t(ui.common.book)}
            </a>
          </nav>
        </div>
      ) : null}
    </>
  );
}

export { LangSwitch };
