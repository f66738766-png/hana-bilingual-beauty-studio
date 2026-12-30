import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

type BtnVariant = "butter" | "burgundy" | "outlineLight" | "outlineDark";

const BTN_VARIANTS: Record<BtnVariant, string> = {
  butter: "bg-butter text-espresso hover:bg-offwhite",
  burgundy: "bg-burgundy text-offwhite hover:bg-burgundy-deep",
  outlineLight: "border border-offwhite/45 text-offwhite hover:border-butter hover:text-butter",
  outlineDark: "border border-espresso/40 text-espresso hover:border-burgundy hover:text-burgundy",
};

/** Shared call-to-action styling for links and buttons. */
export function btn(variant: BtnVariant, className?: string) {
  return cn(
    "btn-text inline-flex min-h-11 cursor-pointer items-center justify-center gap-3 px-6 py-2.5 text-center transition-all duration-500 ease-(--ease-lux) hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current motion-reduce:transition-none motion-reduce:hover:translate-y-0",
    BTN_VARIANTS[variant],
    className,
  );
}

/** Fades content in gently the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn("reveal", shown && "is-in", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "start",
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "eyebrow flex items-center gap-3",
          align === "center" && "justify-center",
          tone === "dark" ? "text-butter" : "text-burgundy",
        )}
      >
        <span aria-hidden className="h-px w-8 bg-current" />
        {eyebrow}
      </p>
      <h2 className="display display-lg mt-5">{title}</h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-base",
            tone === "dark" ? "text-offwhite/75" : "text-muted-foreground",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}

/** Quiet divider: the monogram between two hairlines. */
export function Ornament({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center justify-center gap-5", className)}>
      <span className="h-px w-14 bg-current opacity-35 sm:w-24" />
      <Monogram className="h-8 w-auto" />
      <span className="h-px w-14 bg-current opacity-35 sm:w-24" />
    </div>
  );
}

/** HANA monogram: the letter H standing inside an arch. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 58" fill="none" aria-hidden className={className}>
      <path
        d="M5 57V24a19 19 0 0 1 38 0v33"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.7"
      />
      <path d="M16.5 17v32M31.5 17v32" stroke="currentColor" strokeWidth="3.4" />
      <path d="M16.5 34.5c5-4 10-4 15 0" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function Logo({ className, sub }: { className?: string; sub?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)} dir="ltr">
      <Monogram className="h-10 w-auto shrink-0" />
      <span className="flex flex-col gap-1.5">
        <span className="wordmark text-xl">Hana</span>
        {sub ? (
          <span className="text-[0.62rem] leading-none tracking-[0.3em] uppercase opacity-70">
            {sub}
          </span>
        ) : null}
      </span>
    </span>
  );
}

/** Tells the services menu which category to open. */
export function openServiceCategory(id: string) {
  window.dispatchEvent(new CustomEvent("hana:service-category", { detail: id }));
}
