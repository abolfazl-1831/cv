import type { Pair } from "@/lib/i18n";
export type Project = { name: Pair; category: Pair; summary: Pair; details: Pair; tech: string[]; image: string; demo?: string; source?: string };

// محتوای نمونه: با پروژه‌های واقعی جایگزین کنید
export const projects: Project[] = ([["وب‌سایت", "Website"], ["وب‌اپلیکیشن", "Web app"], ["رابط کاربری", "UI"]] as Pair[]).map((category, i) => ({
  name: [`[پروژه نمونه ${i + 1}]`, `[Sample project ${i + 1}]`],
  category,
  summary: ["توضیح کوتاه پروژه.", "Short project summary."],
  details: ["مسئله، نقش شما، تصمیم‌ها و نتیجه.", "Problem, your role, decisions and outcome."],
  tech: ["Next.js", "TypeScript"],
  image: "/preview.svg",
  demo: "",
  source: "",
}));
