import type { Pair } from "@/lib/i18n";
export type Project = {
  name: Pair;
  category: Pair;
  summary: Pair;
  details: Pair;
  tech: string[];
  image: string;
  gallery?: { src: string; thumbnail: string; alt: Pair }[];
  demo?: string;
  source?: string;
  role?: Pair;
  platform?: Pair;
  client?: Pair;
  color?: string;
};

export const projects: Project[] = [
  {
    name: ["لایسنیکس", "Licenix"],
    category: ["وب‌سایت", "Website"],
    summary: ["فروش اکانت هوش مصنوعی و لایسنس سرویس‌های بین‌المللی", "AI accounts and international software license marketplace"],
    details: [
      "طراحی و توسعه فروشگاه راست‌چین و واکنش‌گرا برای خرید اکانت‌های هوش مصنوعی و لایسنس سرویس‌های بین‌المللی، با مدیریت محتوای داینامیک و زیرساخت مستقر روی VPS.",
      "Designed and developed a responsive RTL storefront for AI accounts and international software licenses, with dynamic content management and VPS deployment.",
    ],
    tech: ["Next.js", "Strapi", "VPS", "TypeScript"],
    image: "/projects/licenix/home-crop.png",
    gallery: [
      { src: "/projects/licenix/home-full.png", thumbnail: "/projects/licenix/home-crop.png", alt: ["صفحه اصلی لایسنیکس", "Licenix homepage"] },
      { src: "/projects/licenix/product-full.png", thumbnail: "/projects/licenix/product-crop.png", alt: ["صفحه محصول لایسنیکس", "Licenix product page"] },
      { src: "/projects/licenix/blog-full.png", thumbnail: "/projects/licenix/blog-crop.png", alt: ["صفحه بلاگ لایسنیکس", "Licenix blog page"] },
    ],
    client: ["لایسنیکس", "Licenix"],
    role: ["طراحی و توسعه وب", "Web design & development"],
    platform: ["وب", "Web"],
    color: "#10b981",
  },
  {
    name: ["قلم جادویی", "Ghalam Jadooi"],
    category: ["وب‌اپلیکیشن", "Web app"],
    summary: ["پلتفرم سفارش محتوای متنی، رپرتاژ، مقاله و متن شبکه‌های اجتماعی", "Platform for ordering text content, advertorials, articles and social posts"],
    details: [
      "طراحی و توسعه پلتفرم راست‌چین برای ثبت و مدیریت سفارش انواع محتوای متنی، شامل رپرتاژ، مقاله، کپشن و محتوای شبکه‌های اجتماعی.",
      "Designed and developed a RTL platform for submitting and managing text-content orders, including advertorials, articles, captions and social-media content.",
    ],
    tech: ["Next.js", "React", "MySQL", "TypeScript", "Strapi"],
    image: "/projects/ghalam-jadooi/home-crop.png",
    gallery: [
      { src: "/projects/ghalam-jadooi/home-full.png", thumbnail: "/projects/ghalam-jadooi/home-crop.png", alt: ["صفحه اصلی قلم جادویی", "Ghalam Jadooi homepage"] },
      { src: "/projects/ghalam-jadooi/order-full.png", thumbnail: "/projects/ghalam-jadooi/order-crop.png", alt: ["فرم سفارش محتوای قلم جادویی", "Ghalam Jadooi content order form"] },
      { src: "/projects/ghalam-jadooi/team-full.png", thumbnail: "/projects/ghalam-jadooi/team-crop.png", alt: ["صفحه تیم قلم جادویی", "Ghalam Jadooi team page"] },
    ],
    client: ["قلم جادویی", "Ghalam Jadooi"],
    role: ["طراحی و توسعه وب", "Web design & development"],
    platform: ["وب", "Web"],
    color: "#06b6d4",
  },
  {
    name: ["سئولوژیست", "Seologyst"],
    category: ["وب‌اپلیکیشن", "Web app"],
    summary: ["پلتفرم سفارش خدمات سئو و بهینه‌سازی برای موتور جستجو", "SEO services and search-engine optimization ordering platform"],
    details: [
      "طراحی و توسعه پلتفرم سفارش خدمات سئو و بهینه‌سازی موتور جستجو، از معرفی خدمات تا ثبت و مدیریت سفارش‌ها.",
      "Designed and developed an SEO services platform, covering service presentation and customer order management.",
    ],
    tech: ["Next.js", "Strapi"],
    image: "/projects/seologyst/home-crop.png",
    gallery: [
      { src: "/projects/seologyst/home-full.png", thumbnail: "/projects/seologyst/home-crop.png", alt: ["صفحه اصلی سئولوژیست", "Seologyst homepage"] },
      { src: "/projects/seologyst/about-full.png", thumbnail: "/projects/seologyst/about-crop.png", alt: ["صفحه درباره سئولوژیست", "Seologyst about page"] },
      { src: "/projects/seologyst/login-full.png", thumbnail: "/projects/seologyst/login-crop.png", alt: ["صفحه ورود سئولوژیست", "Seologyst login page"] },
    ],
    client: ["سئولوژیست", "Seologyst"],
    role: ["طراحی و توسعه وب", "Web design & development"],
    platform: ["وب", "Web"],
    color: "#5b5cf6",
  },
  {
    name: ["پلتفرم سفارش طراحی سایت", "Website Design Ordering Platform"],
    category: ["وب‌اپلیکیشن", "Web app"],
    summary: ["پلتفرم سفارش طراحی و توسعه سایت", "Website design and development ordering platform"],
    details: [
      "طراحی و توسعه پلتفرم ثبت و مدیریت سفارش طراحی سایت، با احراز هویت کاربران و فرم‌های اطلاعات سفارش.",
      "Designed and developed a platform for submitting and managing website design orders, including user authentication and order-information forms.",
    ],
    tech: ["Next.js", "Strapi"],
    image: "/projects/web-design-order/home-crop.png",
    gallery: [
      { src: "/projects/web-design-order/home-full.png", thumbnail: "/projects/web-design-order/home-crop.png", alt: ["صفحه ورود پلتفرم سفارش طراحی سایت", "Website design ordering platform login page"] },
    ],
    client: ["پلتفرم سفارش طراحی سایت", "Website design ordering platform"],
    role: ["طراحی و توسعه وب", "Web design & development"],
    platform: ["وب", "Web"],
    color: "#4f46e5",
  },
  {
    name: ["پیام یار", "Payam Yar"],
    category: ["وب‌اپلیکیشن", "Web app"],
    summary: ["پلتفرم ارسال انبوه پیامک و پیام در شبکه‌های اجتماعی", "Bulk SMS and social-media messaging platform"],
    details: [
      "طراحی و توسعه پلتفرم ارسال انبوه پیامک و پیام در شبکه‌های اجتماعی، شامل داشبورد مدیریتی، گزارش‌ها، مدیریت مخاطبین و تراکنش‌ها.",
      "Designed and developed a bulk SMS and social-media messaging platform with an administrative dashboard, reports, contacts and transaction management.",
    ],
    tech: ["Next.js", "Nuxt", "BullMQ", "Redis"],
    image: "/projects/payam-yar/dashboard-crop.png",
    gallery: [
      { src: "/projects/payam-yar/dashboard-full.png", thumbnail: "/projects/payam-yar/dashboard-crop.png", alt: ["داشبورد پیام یار", "Payam Yar dashboard"] },
      { src: "/projects/payam-yar/sms-send-full.png", thumbnail: "/projects/payam-yar/sms-send-crop.png", alt: ["ارسال پیامک پیام یار", "Payam Yar SMS sending"] },
      { src: "/projects/payam-yar/reports-full.png", thumbnail: "/projects/payam-yar/reports-crop.png", alt: ["گزارش‌های پیام یار", "Payam Yar reports"] },
      { src: "/projects/payam-yar/users-full.png", thumbnail: "/projects/payam-yar/users-crop.png", alt: ["مدیریت مخاطبین پیام یار", "Payam Yar contacts"] },
      { src: "/projects/payam-yar/transactions-full.png", thumbnail: "/projects/payam-yar/transactions-crop.png", alt: ["تراکنش‌های پیام یار", "Payam Yar transactions"] },
      { src: "/projects/payam-yar/api-full.png", thumbnail: "/projects/payam-yar/api-crop.png", alt: ["API و وب‌هوک پیام یار", "Payam Yar API and webhooks"] },
    ],
    client: ["پیام یار", "Payam Yar"],
    role: ["طراحی و توسعه وب", "Web design & development"],
    platform: ["وب", "Web"],
    color: "#5b4ce2",
  },
];
