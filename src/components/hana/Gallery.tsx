import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { galleryImages } from "@/config/images";
import { galleryCategories } from "@/config/site";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./primitives";

export function Gallery() {
  const { t, n, dir } = useI18n();
  const [filter, setFilter] = useState("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const visible = useMemo(
    () => (filter === "all" ? galleryImages : galleryImages.filter((g) => g.category === filter)),
    [filter],
  );
  const current = openIndex === null ? undefined : visible[openIndex];
  const labelOf = (id: string) => {
    const c = galleryCategories.find((x) => x.id === id);
    return c ? t(c.label) : "";
  };

  const step = useCallback(
    (delta: number) =>
      setOpenIndex((i) => (i === null ? i : (i + delta + visible.length) % visible.length)),
    [visible.length],
  );
  const close = useCallback(() => {
    setOpenIndex(null);
    lastTrigger.current?.focus();
  }, []);

  const isOpen = openIndex !== null;
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(dir === "rtl" ? -1 : 1);
      else if (e.key === "ArrowLeft") step(dir === "rtl" ? 1 : -1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, step, dir]);

  return (
    <section id="gallery" className="bg-ivory py-16 md:py-20 lg:py-28">
      <div className="container-hana">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={t(ui.gallery.eyebrow)}
            title={t(ui.gallery.title)}
            intro={t(ui.gallery.intro)}
          />
          <div
            role="group"
            aria-label={t(ui.gallery.filters)}
            className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end"
          >
            {galleryCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
                className={cn(
                  "min-h-10 cursor-pointer border px-4 py-1.5 text-sm transition-colors duration-300",
                  filter === c.id
                    ? "border-burgundy bg-burgundy text-offwhite"
                    : "border-espresso/25 text-espresso hover:border-burgundy hover:text-burgundy",
                )}
              >
                {t(c.label)}
              </button>
            ))}
          </div>
        </div>

        <ul key={filter} className="fade-in mt-12 columns-2 gap-3 sm:gap-5 lg:columns-3">
          {visible.map((item, i) => (
            <li key={item.id} className="mb-3 break-inside-avoid sm:mb-5">
              <button
                type="button"
                onClick={(e) => {
                  lastTrigger.current = e.currentTarget;
                  setOpenIndex(i);
                }}
                aria-label={`${t(ui.gallery.open)}: ${t(item.alt)}`}
                className="img-zoom group relative block w-full cursor-zoom-in overflow-hidden bg-espresso"
              >
                <img
                  src={item.image.src}
                  width={item.image.width}
                  height={item.image.height}
                  alt={t(item.alt)}
                  loading="lazy"
                  className="h-auto w-full"
                />
                <span className="absolute inset-0 flex items-end bg-linear-to-t from-espresso/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="eyebrow text-butter">{labelOf(item.category)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {current && openIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(ui.gallery.viewer)}
          className="fade-in fixed inset-0 z-[70] flex flex-col bg-espresso/97 text-offwhite"
          onClick={close}
        >
          <div className="flex items-center justify-between px-4 py-3 sm:px-8">
            <p className="eyebrow text-butter">
              {labelOf(current.category)} — {n(openIndex + 1)} / {n(visible.length)}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={t(ui.gallery.close)}
              className="inline-flex size-11 cursor-pointer items-center justify-center border border-offwhite/30 transition-colors hover:border-butter hover:text-butter"
            >
              <X className="size-5" />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center gap-2 px-2 pb-6 sm:gap-6 sm:px-8">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label={t(ui.gallery.prev)}
              className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border border-offwhite/30 transition-colors hover:border-butter hover:text-butter"
            >
              <ChevronLeft className="size-5 rtl:-scale-x-100" />
            </button>
            <img
              key={current.id}
              src={current.image.src}
              width={current.image.width}
              height={current.image.height}
              alt={t(current.alt)}
              onClick={(e) => e.stopPropagation()}
              className="fade-in max-h-full min-w-0 max-w-full shrink object-contain"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label={t(ui.gallery.next)}
              className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center border border-offwhite/30 transition-colors hover:border-butter hover:text-butter"
            >
              <ChevronRight className="size-5 rtl:-scale-x-100" />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
