/**
 * HANA Beauty Studio — central, editable content.
 *
 * Everything shown on the site lives here (brand, contact placeholders, services,
 * team, packages, testimonials, FAQ). Interface labels live in ./translations.ts
 * and photographs in ./images.ts.
 *
 * DEMONSTRATION CONTENT: phone numbers, working hours, team names and biographies,
 * packages and testimonials are placeholders. Replace them with the salon's real
 * details before publishing.
 */

export type Lang = "fa" | "en";
export type L = Record<Lang, string>;

export const brand = {
  name: { fa: "هانا", en: "HANA" } as L,
  fullName: { fa: "سالن زیبایی هانا", en: "HANA Beauty Studio" } as L,
  tagline: { fa: "زیبایی، با امضای جسارت", en: "Beauty, Signed with Boldness." } as L,
  category: { fa: "سالن زیبایی لوکس بانوان", en: "Luxury Women's Beauty Salon" } as L,
  area: { fa: "الهیه، تهران، ایران", en: "Elahieh, Tehran, Iran" } as L,
};

/** DEMO PLACEHOLDERS — none of these are real, verified contact details. */
export const contact = {
  isDemo: true,
  phoneDisplay: { fa: "۰۲۱ ۰۰۰۰ ۰۰۰۰", en: "+98 21 0000 0000" } as L,
  phoneHref: "tel:+982100000000",
  /** WhatsApp number in international format, digits only. */
  whatsappNumber: "989120000000",
  whatsappDisplay: { fa: "۰۹۱۲ ۰۰۰ ۰۰۰۰", en: "+98 912 000 0000" } as L,
  instagramHandle: "@hana.beautystudio",
  instagramUrl: "https://www.instagram.com/hana.beautystudio",
  /** Replace with the salon's real address once it is available. */
  address: {
    fa: "الهیه، تهران — نشانی دقیق پس از تأیید سالن اضافه می‌شود",
    en: "Elahieh, Tehran — exact address to be added by the salon",
  } as L,
  /** Replace with the salon's Google Maps directions link. */
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Elahieh%2C+Tehran",
  hours: [
    {
      days: { fa: "شنبه تا چهارشنبه", en: "Saturday – Wednesday" },
      time: { fa: "۱۰:۰۰ تا ۲۰:۰۰", en: "10:00 – 20:00" },
    },
    {
      days: { fa: "پنجشنبه", en: "Thursday" },
      time: { fa: "۱۰:۰۰ تا ۱۸:۰۰", en: "10:00 – 18:00" },
    },
    {
      days: { fa: "جمعه", en: "Friday" },
      time: { fa: "فقط با هماهنگی قبلی", en: "By arrangement only" },
    },
  ] as { days: L; time: L }[],
};

export const nav: { id: string; label: L }[] = [
  { id: "home", label: { fa: "خانه", en: "Home" } },
  { id: "about", label: { fa: "درباره ما", en: "About" } },
  { id: "services", label: { fa: "خدمات", en: "Services" } },
  { id: "gallery", label: { fa: "گالری", en: "Gallery" } },
  { id: "team", label: { fa: "تیم ما", en: "Our Team" } },
  { id: "bridal", label: { fa: "عروس", en: "Bridal" } },
  { id: "contact", label: { fa: "تماس", en: "Contact" } },
];

export const philosophy: { title: L; text: L }[] = [
  {
    title: { fa: "زیبایی فردی", en: "Individual beauty" },
    text: {
      fa: "هر چهره داستان خودش را دارد؛ ما آن را پررنگ‌تر می‌کنیم، نه شبیه دیگران.",
      en: "Every face has its own story. We heighten it rather than repaint it.",
    },
  },
  {
    title: { fa: "هنر دست حرفه‌ای", en: "Professional craftsmanship" },
    text: {
      fa: "دقت در هر خط، هر رنگ و هر تار مو.",
      en: "Precision in every line, every shade, every strand.",
    },
  },
  {
    title: { fa: "تجربه‌ای برای خودِ شما", en: "Personalised experiences" },
    text: {
      fa: "هر خدمت با یک گفت‌وگو آغاز می‌شود، نه با یک فهرست آماده.",
      en: "Every service begins with a conversation, never a template.",
    },
  },
];

export type SignatureKey = "makeup" | "hair" | "nails";
export const signatureServices: { key: SignatureKey; title: L; text: L; category: string }[] = [
  {
    key: "makeup",
    category: "makeup",
    title: { fa: "میکاپ عروس و میکاپ حرفه‌ای", en: "Bridal & Professional Makeup" },
    text: {
      fa: "از درخشش طبیعی تا میکاپ شب؛ طراحی‌شده برای چهره، نور و مناسبت شما.",
      en: "From luminous skin to evening drama, composed for your features, your light and your occasion.",
    },
  },
  {
    key: "hair",
    category: "hair",
    title: { fa: "رنگ مو، بالیاژ و استایل", en: "Hair Colour, Balayage & Styling" },
    text: {
      fa: "رنگ‌هایی با عمق و درخشش که با حرکت مو زنده می‌شوند.",
      en: "Dimensional colour and considered styling that come alive as you move.",
    },
  },
  {
    key: "nails",
    category: "nails",
    title: { fa: "طراحی، کاشت و مراقبت ناخن", en: "Nail Art, Extensions & Care" },
    text: {
      fa: "فرم‌های دقیق، رنگ‌های عمیق و جزئیاتی که دیده می‌شوند.",
      en: "Precise shapes, deep colour and detail made to be noticed.",
    },
  },
];

export const serviceCategories: { id: string; title: L; note: L; items: L[] }[] = [
  {
    id: "hair",
    title: { fa: "مو", en: "Hair" },
    note: {
      fa: "از یک کوتاهی دقیق تا تغییر کامل رنگ.",
      en: "From a precise cut to a complete colour change.",
    },
    items: [
      { fa: "کوتاهی و استایل مو", en: "Haircut and styling" },
      { fa: "رنگ مو", en: "Hair colouring" },
      { fa: "هایلایت و بالیاژ", en: "Highlights and balayage" },
      { fa: "تریتمنت و مراقبت مو", en: "Hair treatments" },
      { fa: "کراتین و احیای مو", en: "Keratin and restoration" },
      { fa: "اکستنشن مو", en: "Hair extensions" },
      { fa: "بافت مو", en: "Braiding" },
      { fa: "شینیون و مدل موی مجلسی", en: "Special occasion hairstyles" },
    ],
  },
  {
    id: "makeup",
    title: { fa: "میکاپ", en: "Makeup" },
    note: {
      fa: "میکاپی که شبیه خودِ شماست؛ فقط کمی جسورتر.",
      en: "Makeup that looks like you, only a little bolder.",
    },
    items: [
      { fa: "میکاپ حرفه‌ای", en: "Professional makeup" },
      { fa: "میکاپ عروس", en: "Bridal makeup" },
      { fa: "میکاپ شب و مجلسی", en: "Evening makeup" },
      { fa: "میکاپ و کانتورینگ", en: "Makeup and contouring" },
    ],
  },
  {
    id: "nails",
    title: { fa: "ناخن", en: "Nails" },
    note: {
      fa: "ظرافت در کوچک‌ترین جزئیات.",
      en: "Refinement in the smallest details.",
    },
    items: [
      { fa: "کاشت ناخن", en: "Nail extensions" },
      { fa: "طراحی ناخن", en: "Nail design" },
      { fa: "مانیکور", en: "Manicure" },
      { fa: "پدیکور", en: "Pedicure" },
    ],
  },
  {
    id: "skin",
    title: { fa: "پوست", en: "Skin" },
    note: {
      fa: "پوستی آرام، شفاف و آماده.",
      en: "Skin that is calm, clear and ready.",
    },
    items: [
      { fa: "فیشیال", en: "Facial treatments" },
      { fa: "پاکسازی پوست", en: "Skin cleansing" },
      { fa: "مراقبت پوست", en: "Skin care" },
    ],
  },
  {
    id: "brows",
    title: { fa: "ابرو و مژه", en: "Brows & Lashes" },
    note: {
      fa: "قابی دقیق برای نگاه شما.",
      en: "A precise frame for your gaze.",
    },
    items: [
      { fa: "طراحی و اصلاح ابرو", en: "Eyebrow styling" },
      { fa: "اکستنشن مژه", en: "Eyelash extensions" },
      { fa: "لیفت مژه", en: "Lash lifting" },
      { fa: "لمینت ابرو", en: "Brow lamination" },
    ],
  },
  {
    id: "special",
    title: { fa: "ویژه", en: "Special" },
    note: {
      fa: "برای روزهایی که تکرار نمی‌شوند.",
      en: "For the days that happen only once.",
    },
    items: [
      { fa: "پکیج‌های عروس", en: "Bridal packages" },
      { fa: "تجربه زیبایی VIP", en: "VIP beauty experiences" },
    ],
  },
];

/** DEMO — fictional team members. Replace names, roles and biographies. */
export type TeamKey = "sara" | "nika" | "ava" | "tara";
export const team: { key: TeamKey; name: L; role: L; bio: L }[] = [
  {
    key: "sara",
    name: { fa: "سارا", en: "Sara" },
    role: { fa: "میکاپ‌آرتیست ارشد", en: "Senior Makeup Artist" },
    bio: {
      fa: "سارا به میکاپ‌هایی علاقه دارد که پوست را زنده نگه می‌دارند و ویژگی‌های هر چهره را برجسته می‌کنند.",
      en: "Sara favours makeup that keeps skin alive and lets each face's own character lead.",
    },
  },
  {
    key: "nika",
    name: { fa: "نیکا", en: "Nika" },
    role: { fa: "متخصص رنگ مو", en: "Hair Colour Specialist" },
    bio: {
      fa: "نیکا رنگ را مثل نور می‌بیند؛ لایه‌لایه، نرم و هماهنگ با تُن پوست.",
      en: "Nika treats colour like light: layered, soft and tuned to your skin tone.",
    },
  },
  {
    key: "ava",
    name: { fa: "آوا", en: "Ava" },
    role: { fa: "ناخن‌آرتیست", en: "Nail Artist" },
    bio: {
      fa: "آوا با حوصله و دقت کار می‌کند؛ از فرم‌های مینیمال تا طرح‌های ظریف دست‌ساز.",
      en: "Ava works with patience and precision, from minimal shapes to fine hand-painted detail.",
    },
  },
  {
    key: "tara",
    name: { fa: "تارا", en: "Tara" },
    role: { fa: "متخصص مراقبت پوست", en: "Skin Care Specialist" },
    bio: {
      fa: "تارا هر جلسه را با شناخت پوست شما آغاز می‌کند و مراقبتی آرام و متناسب پیشنهاد می‌دهد.",
      en: "Tara begins every session by reading your skin, then builds a calm, tailored routine around it.",
    },
  },
];

export const values: { icon: "sparkle" | "eye" | "droplet" | "armchair"; title: L; text: L }[] = [
  {
    icon: "sparkle",
    title: { fa: "تجربه زیبایی شخصی", en: "Personalised Beauty Experience" },
    text: {
      fa: "هیچ دو مراجعه‌ای شبیه هم نیست.",
      en: "No two visits are ever the same.",
    },
  },
  {
    icon: "eye",
    title: { fa: "دقت حرفه‌ای در جزئیات", en: "Professional Attention to Detail" },
    text: {
      fa: "آنچه کار را متمایز می‌کند، در جزئیات است.",
      en: "What sets the work apart lives in the details.",
    },
  },
  {
    icon: "droplet",
    title: { fa: "انتخاب محصولات ممتاز", en: "Premium Product Selection" },
    text: {
      fa: "محصولاتی که با وسواس انتخاب شده‌اند.",
      en: "Products chosen with care, never by habit.",
    },
  },
  {
    icon: "armchair",
    title: { fa: "فضایی آرام و شیک", en: "Elegant and Comfortable Environment" },
    text: {
      fa: "جایی برای مکث، نه فقط برای آماده شدن.",
      en: "A place to pause, not only to get ready.",
    },
  },
];

/** DEMO — package contents are placeholders. Prices are intentionally not shown. */
export const packages: { id: string; name: L; summary: L; items: L[]; featured?: true }[] = [
  {
    id: "everyday",
    name: { fa: "ظرافت روزانه", en: "Everyday Elegance" },
    summary: { fa: "برای مراقبت همیشگی", en: "For your regular ritual" },
    items: [
      { fa: "کوتاهی و براشینگ", en: "Haircut and blow-dry" },
      { fa: "مانیکور", en: "Manicure" },
      { fa: "طراحی ابرو", en: "Eyebrow styling" },
    ],
  },
  {
    id: "signature",
    featured: true,
    name: { fa: "زیبایی سیگنچر", en: "Signature Beauty" },
    summary: { fa: "برای یک تغییر کامل", en: "For a complete refresh" },
    items: [
      { fa: "رنگ یا بالیاژ", en: "Colour or balayage" },
      { fa: "تریتمنت مو", en: "Hair treatment" },
      { fa: "میکاپ حرفه‌ای", en: "Professional makeup" },
      { fa: "طراحی ناخن", en: "Nail design" },
    ],
  },
  {
    id: "bridal",
    name: { fa: "تجربه عروس", en: "Bridal Experience" },
    summary: { fa: "برای روز بزرگ شما", en: "For your wedding day" },
    items: [
      { fa: "مشاوره و تست میکاپ", en: "Consultation and makeup trial" },
      { fa: "میکاپ عروس", en: "Bridal makeup" },
      { fa: "شینیون عروس", en: "Bridal hairstyle" },
      { fa: "ناخن و مراقبت پوست", en: "Nails and skin preparation" },
    ],
  },
];

/**
 * DEMONSTRATION TESTIMONIALS — these are sample texts, not real customer reviews.
 * Replace them with genuine, permitted client reviews before publication.
 */
export const testimonials: { quote: L; author: L }[] = [
  {
    quote: {
      fa: "برای اولین بار حس کردم میکاپم دقیقاً خودِ من است، فقط بهتر.",
      en: "For the first time my makeup felt exactly like me, only better.",
    },
    author: { fa: "نمونه نظر — مشتری میکاپ", en: "Sample review — makeup client" },
  },
  {
    quote: {
      fa: "رنگ موهایم همان چیزی شد که در ذهنم بود؛ طبیعی و درخشان.",
      en: "My hair colour turned out just as I had pictured it: natural and luminous.",
    },
    author: { fa: "نمونه نظر — مشتری رنگ مو", en: "Sample review — colour client" },
  },
  {
    quote: {
      fa: "فضای سالن آن‌قدر آرام بود که دلم نمی‌خواست بروم.",
      en: "The studio felt so calm that I did not want to leave.",
    },
    author: { fa: "نمونه نظر — مشتری ناخن", en: "Sample review — nail client" },
  },
];

export const faqs: { q: L; a: L }[] = [
  {
    q: { fa: "چطور درخواست نوبت بدهم؟", en: "How do I request an appointment?" },
    a: {
      fa: "فرم درخواست نوبت را پر کنید تا پیام شما در واتس‌اپ آماده شود. نوبت تنها پس از پاسخ و تأیید سالن قطعی می‌شود.",
      en: "Fill in the appointment request form and your message is prepared in WhatsApp. A visit is only confirmed once the salon replies.",
    },
  },
  {
    q: { fa: "خدمات عروس چگونه انجام می‌شود؟", en: "How do bridal services work?" },
    a: {
      fa: "خدمات عروس با یک جلسه مشاوره آغاز می‌شود تا میکاپ، مو و زمان‌بندی روز مراسم با هم هماهنگ شوند. پیشنهاد می‌کنیم زودتر هماهنگ کنید.",
      en: "Bridal services begin with a consultation so makeup, hair and the timing of the day are planned together. We suggest getting in touch early.",
    },
  },
  {
    q: { fa: "کدام تریتمنت مو برای من مناسب است؟", en: "Which hair treatment is right for me?" },
    a: {
      fa: "انتخاب تریتمنت به وضعیت فعلی موی شما بستگی دارد. متخصص مو پس از بررسی، گزینه مناسب را پیشنهاد می‌دهد.",
      en: "It depends on the current condition of your hair. A hair specialist will look at it first and suggest a suitable option.",
    },
  },
  {
    q: { fa: "چطور خدمت مناسب خودم را انتخاب کنم؟", en: "How do I choose the right beauty service?" },
    a: {
      fa: "اگر مطمئن نیستید، در فرم بنویسید چه تغییری مدنظرتان است. تیم ما پیش از نوبت شما را راهنمایی می‌کند.",
      en: "If you are unsure, tell us in the form what you would like to change and our team will guide you before your visit.",
    },
  },
  {
    q: { fa: "ساعات کاری سالن چیست؟", en: "What are the salon's working hours?" },
    a: {
      fa: "ساعات کاری در بخش تماس آمده است. این ساعات فعلاً نمونه هستند و با اطلاعات نهایی سالن جایگزین می‌شوند.",
      en: "Working hours are listed in the contact section. They are currently sample hours and will be replaced with the salon's final schedule.",
    },
  },
  {
    q: { fa: "سالن کجاست؟", en: "Where is the salon?" },
    a: {
      fa: "هانا در محله الهیه تهران قرار دارد. نشانی دقیق پس از تأیید سالن در همین صفحه اضافه می‌شود.",
      en: "HANA is in the Elahieh neighbourhood of Tehran. The exact address will be added to this page once the salon confirms it.",
    },
  },
  {
    q: { fa: "آیا می‌توانم نوبتم را تغییر بدهم؟", en: "Can I change my appointment?" },
    a: {
      fa: "بله. برای تغییر یا لغو، از طریق واتس‌اپ یا تماس تلفنی با سالن هماهنگ کنید.",
      en: "Yes. To change or cancel, please arrange it with the salon by WhatsApp or phone.",
    },
  },
];

export const galleryCategories: { id: string; label: L }[] = [
  { id: "all", label: { fa: "همه", en: "All" } },
  { id: "makeup", label: { fa: "میکاپ", en: "Makeup" } },
  { id: "hair", label: { fa: "مو", en: "Hair" } },
  { id: "nails", label: { fa: "ناخن", en: "Nails" } },
  { id: "bridal", label: { fa: "عروس", en: "Bridal" } },
  { id: "skincare", label: { fa: "پوست", en: "Skincare" } },
  { id: "salon", label: { fa: "فضای سالن", en: "Salon atmosphere" } },
];
