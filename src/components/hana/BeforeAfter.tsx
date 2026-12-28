import { ChevronsLeftRight } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

import { images, type Img } from "@/config/images";
import { ui } from "@/config/translations";
import { useI18n } from "@/lib/i18n";

import { Reveal, SectionHeading } from "./primitives";

function CompareSlider({ before, after, label }: { before: Img; after: Img; label: string }) {
  const { t } = useI18n();
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const moveTo = (clientX: number) => {
    const rect = box.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    setPos(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)));
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    moveTo(e.clientX);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) moveTo(e.clientX);
  };
  const onUp = () => {
    dragging.current = false;
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const delta = e.key === "ArrowLeft" ? -5 : e.key === "ArrowRight" ? 5 : 0;
    if (!delta) return;
    e.preventDefault();
    setPos((p) => Math.min(100, Math.max(0, p + delta)));
  };

  return (
    // The comparison always runs left to right, in both languages.
    <div
      ref={box}
      dir="ltr"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      className="relative aspect-square cursor-ew-resize touch-pan-y overflow-hidden bg-burgundy-deep select-none"
    >
      <img
        src={after.src}
        width={after.width}
        height={after.height}
        alt={`${label} — ${t(ui.transform.after)}`}
        loading="lazy"
        draggable={false}
        className="absolute inset-0 size-full object-cover"
      />
      <img
        src={before.src}
        width={before.width}
        height={before.height}
        alt={`${label} — ${t(ui.transform.before)}`}
        loading="lazy"
        draggable={false}
        className="absolute inset-0 size-full object-cover"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      <span className="eyebrow pointer-events-none absolute start-3 top-3 bg-espresso/80 px-3 py-1 text-offwhite">
        {t(ui.transform.before)}
      </span>
      <span className="eyebrow pointer-events-none absolute end-3 top-3 bg-butter px-3 py-1 text-espresso">
        {t(ui.transform.after)}
      </span>
      <div
        role="slider"
        tabIndex={0}
        aria-label={`${t(ui.transform.slider)}: ${label}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKey}
        className="absolute inset-y-0 w-px bg-butter focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-butter"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-butter text-espresso">
          <ChevronsLeftRight aria-hidden className="size-5" />
        </span>
      </div>
    </div>
  );
}

export function BeforeAfter() {
  const { t } = useI18n();
  const items = [
    { key: "hair", label: t(ui.transform.hair), ...images.beforeAfter.hair },
    { key: "makeup", label: t(ui.transform.makeup), ...images.beforeAfter.makeup },
    { key: "brow", label: t(ui.transform.brow), ...images.beforeAfter.brow },
  ];
  return (
    <section id="before-after" className="bg-espresso py-20 text-offwhite md:py-28 lg:py-36">
      <div className="container-hana">
        <SectionHeading
          tone="dark"
          eyebrow={t(ui.transform.eyebrow)}
          title={t(ui.transform.title)}
          intro={t(ui.transform.intro)}
        />
        <div className="mt-14 grid gap-10 md:grid-cols-3 md:gap-6">
          {items.map((item, i) => (
            <Reveal key={item.key} delay={i * 100}>
              <CompareSlider before={item.before} after={item.after} label={item.label} />
              <h3 className="display display-sm mt-5">{item.label}</h3>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 max-w-2xl text-sm text-offwhite/60">{t(ui.transform.note)}</p>
      </div>
    </section>
  );
}
