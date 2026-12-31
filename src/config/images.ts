/**
 * Every photograph on the site, in one place. To replace a photo, upload the
 * new one and point the matching entry at it. No photo is used twice.
 */
import about from "@/assets/about.jpg.asset.json";
import baBrowAfter from "@/assets/ba-brow-after.jpg.asset.json";
import baBrowBefore from "@/assets/ba-brow-before.jpg.asset.json";
import baHairAfter from "@/assets/ba-hair-after.jpg.asset.json";
import baHairBefore from "@/assets/ba-hair-before.jpg.asset.json";
import baMakeupAfter from "@/assets/ba-makeup-after.jpg.asset.json";
import baMakeupBefore from "@/assets/ba-makeup-before.jpg.asset.json";
import bridal from "@/assets/bridal.jpg.asset.json";
import gBridal1 from "@/assets/g-bridal-1.jpg.asset.json";
import gBridal2 from "@/assets/g-bridal-2.jpg.asset.json";
import gHair1 from "@/assets/g-hair-1.jpg.asset.json";
import gHair2 from "@/assets/g-hair-2.jpg.asset.json";
import gMakeup1 from "@/assets/g-makeup-1.jpg.asset.json";
import gMakeup2 from "@/assets/g-makeup-2.jpg.asset.json";
import gNails1 from "@/assets/g-nails-1.jpg.asset.json";
import gNails2 from "@/assets/g-nails-2.jpg.asset.json";
import gSalon1 from "@/assets/g-salon-1.jpg.asset.json";
import gSalon2 from "@/assets/g-salon-2.jpg.asset.json";
import gSkin1 from "@/assets/g-skin-1.jpg.asset.json";
import gSkin2 from "@/assets/g-skin-2.jpg.asset.json";
import faqStill from "@/assets/faq-still.jpg.asset.json";
import headerBackdrop from "@/assets/header-backdrop.jpg.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import salon from "@/assets/salon.jpg.asset.json";
import sigHair from "@/assets/sig-hair.jpg.asset.json";
import sigMakeup from "@/assets/sig-makeup.jpg.asset.json";
import sigNails from "@/assets/sig-nails.jpg.asset.json";
import testimonial from "@/assets/testimonial.jpg.asset.json";
import teamAva from "@/assets/team-ava.jpg.asset.json";
import teamNika from "@/assets/team-nika.jpg.asset.json";
import teamSara from "@/assets/team-sara.jpg.asset.json";
import teamTara from "@/assets/team-tara.jpg.asset.json";

import type { L, SignatureKey, TeamKey } from "./site";

export type Img = { src: string; width: number; height: number };
const P = { width: 1024, height: 1280 }; // portrait
const W = { width: 1280, height: 1024 }; // landscape
const S = { width: 1024, height: 1024 }; // square
const img = (asset: { url: string }, size: { width: number; height: number }): Img => ({
  src: asset.url,
  ...size,
});

export const images = {
  headerBackdrop: img(headerBackdrop, { width: 1904, height: 816 }),
  hero: img(hero, P),
  about: img(about, P),
  bridal: img(bridal, W),
  salon: img(salon, { width: 1536, height: 1024 }),
  testimonial: img(testimonial, { width: 1122, height: 1402 }),
  faq: img(faqStill, { width: 1122, height: 1402 }),
  signature: {
    makeup: img(sigMakeup, P),
    hair: img(sigHair, P),
    nails: img(sigNails, W),
  } satisfies Record<SignatureKey, Img>,
  team: {
    sara: img(teamSara, P),
    nika: img(teamNika, P),
    ava: img(teamAva, P),
    tara: img(teamTara, P),
  } satisfies Record<TeamKey, Img>,
  beforeAfter: {
    hair: { before: img(baHairBefore, S), after: img(baHairAfter, S) },
    makeup: { before: img(baMakeupBefore, S), after: img(baMakeupAfter, S) },
    brow: { before: img(baBrowBefore, S), after: img(baBrowAfter, S) },
  },
};

export type GalleryImage = { id: string; category: string; image: Img; alt: L };

/** Order is the display order; it is mixed on purpose so the layout feels editorial. */
export const galleryImages: GalleryImage[] = [
  {
    id: "makeup-portrait",
    category: "makeup",
    image: img(gMakeup2, P),
    alt: { fa: "پرتره زنی با موهای بلوند کوتاه و میکاپ رُز ملایم", en: "Portrait with a blonde bob and soft rose makeup" },
  },
  {
    id: "hair-colouring",
    category: "hair",
    image: img(gHair1, W),
    alt: { fa: "رنگ‌کار در حال اجرای بالیاژ روی فویل", en: "Colourist painting balayage onto a foil" },
  },
  {
    id: "nails-cup",
    category: "nails",
    image: img(gNails1, P),
    alt: { fa: "ناخن‌های نود شیری با خط ظریف طلایی", en: "Milky nude nails with a fine gold line" },
  },
  {
    id: "skincare-products",
    category: "skincare",
    image: img(gSkin2, S),
    alt: { fa: "محصولات مراقبت پوست روی سکوی زرد کره‌ای", en: "Skincare bottles on a butter-yellow plinth" },
  },
  {
    id: "bridal-profile",
    category: "bridal",
    image: img(gBridal1, P),
    alt: { fa: "نیم‌رخ عروسی با شینیون بافته و تور", en: "Profile of a bride with a braided updo and veil" },
  },
  {
    id: "salon-lounge",
    category: "salon",
    image: img(gSalon2, W),
    alt: { fa: "گوشه نشیمن سالن با کاناپه مخمل زرشکی", en: "Salon lounge corner with a burgundy velvet sofa" },
  },
  {
    id: "makeup-eye",
    category: "makeup",
    image: img(gMakeup1, S),
    alt: { fa: "نمای نزدیک سایه چشم زرشکی و برنزی", en: "Close-up of burgundy and bronze eyeshadow" },
  },
  {
    id: "hair-curls",
    category: "hair",
    image: img(gHair2, P),
    alt: { fa: "موهای بلند فر مسی‌رنگ", en: "Long copper-red curls" },
  },
  {
    id: "bridal-details",
    category: "bridal",
    image: img(gBridal2, W),
    alt: { fa: "جزئیات عروس: شانه مروارید، تور و رژ لب", en: "Bridal details: pearl comb, veil and lipstick" },
  },
  {
    id: "salon-station",
    category: "salon",
    image: img(gSalon1, P),
    alt: { fa: "میز آرایش با آینه قوسی و چراغ برنجی", en: "Styling station with an arched mirror and brass lamp" },
  },
  {
    id: "skincare-facial",
    category: "skincare",
    image: img(gSkin1, W),
    alt: { fa: "ماساژ صورت در جلسه فیشیال", en: "Facial massage during a treatment" },
  },
  {
    id: "nails-painting",
    category: "nails",
    image: img(gNails2, S),
    alt: { fa: "ناخن‌کار در حال زدن لاک ژل زرشکی", en: "Nail artist applying burgundy gel polish" },
  },
];
