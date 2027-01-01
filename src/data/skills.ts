import type { Pair } from "@/lib/i18n";
// level: درصد مهارت. logo: مسیر آیکون در devicon. هر دو اختیاری‌اند
export type Skill = { name: string; level?: number; logo?: string };
const s = (name: string, level?: number, slug?: string, variant = "original"): Skill => ({ name, level, logo: slug && `${slug}/${slug}-${variant}` });

export const skills: { title: Pair; items: Skill[] }[] = [
  { title: ["فرانت‌اند", "Frontend"], items: [
    s("HTML5", 95, "html5"), s("CSS3", 93, "css3"), s("JavaScript", 90, "javascript"), s("React.js", 82, "react"),
    s("Redux", 83, "redux"), s("Next.js", 46, "nextjs"), s("Nuxt", undefined, "nuxtjs"),
    s("Bootstrap 5", 82, "bootstrap"), s("Material UI", 71, "materialui"),
  ] },
  { title: ["بک‌اند", "Backend"], items: [
    s("Node.js", 86, "nodejs"), s("Express.js", 91, "express"), s("Socket.IO", 75, "socketio"),
    s("ASP.NET Core", 73, "dotnetcore"), s(".NET", 67, "dot-net"), s("C#", 78, "csharp"), s("C++", 82, "cplusplus"),
    s("WebRTC", 62), s("Telegraf.js", 55), s("WordPress", 95, "wordpress", "plain"),
  ] },
  { title: ["پایگاه داده", "Databases"], items: [
    s("MongoDB", 97, "mongodb"), s("MySQL", 73, "mysql"), s("PostgreSQL", undefined, "postgresql"), s("MS SQL Server", 68, "microsoftsqlserver", "plain"),
  ] },
  { title: ["موبایل", "Mobile"], items: [
    s("React Native", 73, "react"), s("Flutter", 64, "flutter"), s("Dart", 84, "dart"), s("Xamarin", undefined, "xamarin"),
  ] },
  { title: ["ابزار و DevOps", "Tools & DevOps"], items: [
    s("Git", 78, "git"), s("Docker", 43, "docker"), s("DevOps"), s("Figma", 85, "figma"), s("Photoshop", 68, "photoshop"),
  ] },
  { title: ["سایر مهارت‌ها", "Other"], items: [s("English", 90), s("Team Work", 66)] },
];

export const toolbox: [fa: string, en: string, value: string][] = [
  ["طراحی رابط", "UI design", "Figma, Photoshop"], ["فرانت‌اند", "Frontend", "React.js, Next.js, Nuxt"],
  ["بک‌اند", "Backend", "Node.js, ASP.NET Core"], ["پایگاه داده", "Databases", "MongoDB, MySQL, PostgreSQL"],
  ["کنترل نسخه و استقرار", "Version control & deploy", "Git, Docker"],
];
