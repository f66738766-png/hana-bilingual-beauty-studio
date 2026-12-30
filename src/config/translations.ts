/**
 * Central translation dictionary for every interface label on the site.
 * Each entry has a Persian (fa) and English (en) version.
 */
import type { L } from "./site";

export const ui = {
  common: {
    book: { fa: "رزرو تجربه شما", en: "Book Your Experience" },
    appointment: { fa: "درخواست نوبت", en: "Appointment" },
    explore: { fa: "مشاهده خدمات", en: "Explore service" },
    switchLang: { fa: "English", en: "فارسی" },
    switchLangShort: { fa: "EN", en: "فا" },
    switchLangAria: { fa: "Switch to English", en: "تغییر زبان به فارسی" },
    openMenu: { fa: "باز کردن منو", en: "Open menu" },
    closeMenu: { fa: "بستن منو", en: "Close menu" },
    mainNav: { fa: "ناوبری اصلی", en: "Main navigation" },
    scrollTop: { fa: "بازگشت به بالا", en: "Back to top" },
    demo: { fa: "نمونه", en: "Demo" },
    skip: { fa: "رفتن به محتوای اصلی", en: "Skip to main content" },
  },
  hero: {
    eyebrow: { fa: "سالن زیبایی لوکس بانوان — الهیه، تهران", en: "Luxury Beauty Studio — Elahieh, Tehran" },
    line1: { fa: "زیبایی یک هنر است؛", en: "Beauty is an art." },
    line2: { fa: "امضای خودت را داشته باش.", en: "Make it your signature." },
    copy: {
      fa: "تجربه‌ای متفاوت از زیبایی، با هنر، تخصص و ظرافت.",
      en: "Discover a new expression of beauty through artistry, expertise, and elegance.",
    },
    secondary: { fa: "خدمات ما را ببینید", en: "Explore Our Services" },
    scroll: { fa: "ادامه", en: "Scroll" },
    imageAlt: {
      fa: "پرتره زیبایی زنی با رژ لب زرشکی و موهای جمع‌شده در نور گرم",
      en: "Beauty portrait of a woman with burgundy lips and sleek hair in warm light",
    },
  },
  about: {
    eyebrow: { fa: "درباره هانا", en: "About HANA" },
    title: { fa: "فراتر از زیبایی؛ یک تجربه متفاوت.", en: "More than beauty. An experience." },
    body: {
      fa: "هانا جایی است که زیبایی با حوصله ساخته می‌شود. ما به چهره، سلیقه و سبک زندگی شما گوش می‌دهیم و بعد دست به کار می‌شویم؛ با استانداردهایی که در هر مرحله حس می‌کنید.",
      en: "HANA is where beauty is made with patience. We listen to your features, your taste and the way you live, and only then do we begin, with standards you can feel at every step.",
    },
    imageAlt: {
      fa: "پرتره زنی با موهای موج‌دار قهوه‌ای کنار شاخه شکوفه زرشکی",
      en: "Portrait of a woman with wavy chestnut hair beside a burgundy blossom branch",
    },
  },
  signature: {
    eyebrow: { fa: "خدمات شاخص", en: "Signature services" },
    title: { fa: "سه امضای هانا", en: "Three HANA signatures" },
    intro: {
      fa: "خدماتی که هانا را با آن‌ها می‌شناسند.",
      en: "The work HANA is known for.",
    },
    alt: {
      makeup: {
        fa: "میکاپ‌آرتیست در حال زدن رژ لب زرشکی با قلم‌مو",
        en: "Makeup artist applying deep berry lipstick with a brush",
      },
      hair: {
        fa: "موهای بلند موج‌دار با بالیاژ کاراملی",
        en: "Long wavy hair with caramel balayage",
      },
      nails: {
        fa: "دست‌هایی با ناخن‌های زرشکی براق روی پارچه ابریشمی زرد",
        en: "Hands with glossy burgundy nails on butter-yellow silk",
      },
    },
  },
  services: {
    eyebrow: { fa: "همه خدمات", en: "All services" },
    title: { fa: "منوی زیبایی هانا", en: "The HANA beauty menu" },
    intro: {
      fa: "یک دسته را انتخاب کنید تا خدمات آن را ببینید.",
      en: "Choose a category to see what it includes.",
    },
    tabs: { fa: "دسته‌بندی خدمات", en: "Service categories" },
    cta: { fa: "درخواست نوبت برای این خدمات", en: "Request an appointment" },
    note: {
      fa: "جزئیات هر خدمت در جلسه مشاوره با شما هماهنگ می‌شود.",
      en: "The details of each service are agreed with you during consultation.",
    },
  },
  bridal: {
    eyebrow: { fa: "تجربه عروس", en: "The bridal experience" },
    title: {
      fa: "زیباترین روز زندگی‌ات، شایسته ظرافتی فراموش‌نشدنی است.",
      en: "Your most beautiful day deserves an extraordinary touch.",
    },
    body: {
      fa: "از نخستین مشاوره تا آخرین نگاه در آینه، همه‌چیز برای شما و فقط برای شما طراحی می‌شود.",
      en: "From the first consultation to the last look in the mirror, everything is designed for you and you alone.",
    },
    points: [
      { fa: "مشاوره و تست پیش از مراسم", en: "Consultation and trial before the day" },
      { fa: "میکاپ و شینیون هماهنگ با لباس", en: "Makeup and hair composed around your gown" },
      { fa: "زمان‌بندی آرام در روز مراسم", en: "An unhurried schedule on the day" },
    ] as L[],
    cta: { fa: "خدمات عروس را ببینید", en: "Discover Bridal Services" },
    imageAlt: {
      fa: "عروسی با لباس توری و تور، ایستاده کنار پنجره",
      en: "Bride in a lace gown and veil standing by a window",
    },
  },
  gallery: {
    eyebrow: { fa: "گالری زیبایی", en: "Beauty gallery" },
    title: { fa: "دفتر تصویر هانا", en: "The HANA portfolio" },
    intro: {
      fa: "نگاهی به حال‌وهوا و کارهای ما.",
      en: "A look at our mood and our work.",
    },
    filters: { fa: "فیلتر گالری", en: "Gallery filters" },
    open: { fa: "نمایش تصویر در اندازه بزرگ", en: "View image full screen" },
    close: { fa: "بستن", en: "Close" },
    next: { fa: "تصویر بعدی", en: "Next image" },
    prev: { fa: "تصویر قبلی", en: "Previous image" },
    viewer: { fa: "نمایشگر تصویر", en: "Image viewer" },
  },
  transform: {
    eyebrow: { fa: "قبل و بعد", en: "Before & after" },
    title: { fa: "تغییر، به روایت تصویر", en: "Transformation, in pictures" },
    intro: {
      fa: "خط وسط را بکشید تا تفاوت را ببینید.",
      en: "Drag the line to compare.",
    },
    before: { fa: "قبل", en: "Before" },
    after: { fa: "بعد", en: "After" },
    slider: { fa: "مقایسه قبل و بعد", en: "Before and after comparison" },
    hair: { fa: "تغییر مو", en: "Hair transformation" },
    makeup: { fa: "تغییر میکاپ", en: "Makeup transformation" },
    brow: { fa: "تغییر ابرو", en: "Brow transformation" },
    note: {
      fa: "تصاویر نمونه و نمایشی هستند. نتیجه هر خدمت به ویژگی‌های فردی بستگی دارد.",
      en: "Images are illustrative examples. Results depend on each person's individual features.",
    },
  },
  team: {
    eyebrow: { fa: "تیم ما", en: "Our team" },
    title: { fa: "دست‌هایی که هانا را می‌سازند", en: "The hands behind HANA" },
    portrait: { fa: "پرتره", en: "Portrait of" },
  },
  why: {
    eyebrow: { fa: "چرا هانا", en: "Why HANA" },
    title: { fa: "چهار اصل، در هر مراجعه", en: "Four principles, every visit" },
  },
  atmosphere: {
    eyebrow: { fa: "فضای سالن", en: "The studio" },
    statement: {
      fa: "فضایی آرام، برای تصمیم‌های جسورانه.",
      en: "A quiet room for bold decisions.",
    },
    body: {
      fa: "آینه‌های قوسی، مخمل زرشکی و نور گرم؛ جایی که زمان کمی آهسته‌تر می‌گذرد.",
      en: "Arched mirrors, burgundy velvet and warm light, where time moves a little slower.",
    },
    imageAlt: {
      fa: "فضای داخلی سالن با آینه‌های قوسی و صندلی‌های مخمل زرشکی",
      en: "Salon interior with arched mirrors and burgundy velvet chairs",
    },
  },
  packages: {
    eyebrow: { fa: "پکیج‌ها", en: "Packages" },
    title: { fa: "سه راه برای تجربه هانا", en: "Three ways to experience HANA" },
    intro: {
      fa: "محتوای هر پکیج در مشاوره با نیاز شما هماهنگ می‌شود.",
      en: "Each package is tailored to you during consultation.",
    },
    cta: { fa: "درخواست مشاوره", en: "Request a consultation" },
    featured: { fa: "محبوب‌ترین", en: "Most chosen" },
  },
  testimonials: {
    eyebrow: { fa: "نظر مشتریان", en: "Client words" },
    title: { fa: "از زبان آن‌ها", en: "In their words" },
    demo: {
      fa: "متن‌های زیر نمونه هستند و با نظر واقعی مشتریان جایگزین می‌شوند.",
      en: "The texts below are samples and will be replaced with real client reviews.",
    },
    next: { fa: "نظر بعدی", en: "Next review" },
    prev: { fa: "نظر قبلی", en: "Previous review" },
    goto: { fa: "نمایش نظر", en: "Show review" },
    imageAlt: {
      fa: "مشتری سالن که با لبخند به آینه قوسی نگاه می‌کند",
      en: "A client smiling at her reflection in an arched salon mirror",
    },
  },
  form: {
    eyebrow: { fa: "درخواست نوبت", en: "Appointment request" },
    title: { fa: "وقت خودتان را بخواهید", en: "Ask for your time" },
    intro: {
      fa: "این فرم نوبت قطعی ثبت نمی‌کند. با ارسال آن، پیام شما در واتس‌اپ آماده می‌شود و نوبت پس از پاسخ سالن تأیید خواهد شد.",
      en: "This form does not create a confirmed booking. It prepares your message in WhatsApp, and your visit is confirmed once the salon replies.",
    },
    steps: [
      { fa: "فرم را کامل کنید", en: "Complete the form" },
      { fa: "واتس‌اپ با پیام آماده باز می‌شود", en: "WhatsApp opens with your message" },
      { fa: "سالن نوبت را تأیید می‌کند", en: "The salon confirms your visit" },
    ] as L[],
    demoNumber: {
      fa: "شماره واتس‌اپ فعلی نمونه است و هنوز شماره واقعی سالن نیست.",
      en: "The current WhatsApp number is a demonstration placeholder, not the salon's real number yet.",
    },
    name: { fa: "نام و نام خانوادگی", en: "Full name" },
    phone: { fa: "شماره تماس", en: "Phone number" },
    service: { fa: "انتخاب خدمت", en: "Service" },
    servicePlaceholder: { fa: "یک خدمت انتخاب کنید", en: "Choose a service" },
    specialist: { fa: "متخصص مورد نظر", en: "Preferred specialist" },
    anySpecialist: { fa: "فرقی نمی‌کند", en: "No preference" },
    date: { fa: "تاریخ پیشنهادی", en: "Preferred date" },
    message: { fa: "پیام (اختیاری)", en: "Message (optional)" },
    messagePlaceholder: {
      fa: "اگر توضیحی دارید اینجا بنویسید",
      en: "Anything you would like us to know",
    },
    submit: { fa: "ارسال درخواست در واتس‌اپ", en: "Send request via WhatsApp" },
    errors: {
      name: { fa: "لطفاً نام خود را وارد کنید.", en: "Please enter your name." },
      phoneRequired: { fa: "لطفاً شماره تماس را وارد کنید.", en: "Please enter your phone number." },
      phoneInvalid: {
        fa: "شماره تماس معتبر نیست. فقط رقم وارد کنید.",
        en: "That phone number does not look right. Please use digits only.",
      },
      service: { fa: "لطفاً یک خدمت انتخاب کنید.", en: "Please choose a service." },
      dateRequired: { fa: "لطفاً تاریخ پیشنهادی را انتخاب کنید.", en: "Please choose a preferred date." },
      datePast: { fa: "تاریخ انتخاب‌شده گذشته است.", en: "That date has already passed." },
    },
    successTitle: { fa: "پیام شما آماده شد", en: "Your message is ready" },
    successBody: {
      fa: "واتس‌اپ در پنجره‌ای جدید باز شد. پیام را ارسال کنید؛ نوبت شما پس از پاسخ سالن قطعی می‌شود.",
      en: "WhatsApp has opened in a new window. Send the message there; your visit is confirmed once the salon replies.",
    },
    openAgain: { fa: "باز کردن دوباره واتس‌اپ", en: "Open WhatsApp again" },
    another: { fa: "ثبت درخواست دیگر", en: "Make another request" },
    wa: {
      greeting: { fa: "سلام، درخواست نوبت از سالن زیبایی هانا دارم.", en: "Hello, I would like to request an appointment at HANA Beauty Studio." },
      name: { fa: "نام", en: "Name" },
      phone: { fa: "تماس", en: "Phone" },
      service: { fa: "خدمت", en: "Service" },
      specialist: { fa: "متخصص", en: "Specialist" },
      date: { fa: "تاریخ پیشنهادی", en: "Preferred date" },
      message: { fa: "توضیحات", en: "Message" },
    },
  },
  faq: {
    eyebrow: { fa: "پرسش‌های متداول", en: "FAQ" },
    title: { fa: "پیش از آمدن", en: "Before you visit" },
    intro: {
      fa: "پاسخ پرسش‌هایی که بیشتر از ما می‌پرسند.",
      en: "Answers to what we are asked most.",
    },
    imageAlt: {
      fa: "براش‌های آرایش، شیشه عطر و گل زرد روی سنگ تراورتن",
      en: "Makeup brushes, a perfume bottle and a yellow flower on travertine",
    },
  },
  contact: {
    eyebrow: { fa: "تماس", en: "Contact" },
    title: { fa: "هانا را پیدا کنید", en: "Find HANA" },
    address: { fa: "نشانی", en: "Address" },
    phone: { fa: "تلفن", en: "Phone" },
    whatsapp: { fa: "واتس‌اپ", en: "WhatsApp" },
    instagram: { fa: "اینستاگرام", en: "Instagram" },
    hours: { fa: "ساعات کاری", en: "Working hours" },
    directions: { fa: "مسیریابی در گوگل‌مپ", en: "Get directions on Google Maps" },
    demoNote: {
      fa: "شماره‌ها، ساعات کاری و نشانی فعلاً نمونه هستند و با اطلاعات واقعی سالن جایگزین می‌شوند.",
      en: "Numbers, hours and address are demonstration placeholders and will be replaced with the salon's real details.",
    },
    mapAlt: {
      fa: "تصویر نمادین موقعیت سالن در محله الهیه تهران",
      en: "Illustrative location of the salon in Elahieh, Tehran",
    },
    mapLabel: { fa: "الهیه", en: "Elahieh" },
  },
  footer: {
    explore: { fa: "دسترسی سریع", en: "Explore" },
    reach: { fa: "ارتباط", en: "Reach us" },
    rights: { fa: "همه حقوق محفوظ است.", en: "All rights reserved." },
  },
} as const;
