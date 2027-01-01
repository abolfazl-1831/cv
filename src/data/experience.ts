import type { Pair } from "@/lib/i18n";
const course = (topic: string, teacherFa: string, teacherEn: string) => ({
  org: ["آکادمی تاپ‌لرن", "Toplearn Academy"] as Pair,
  title: [`دوره تخصصی ${topic}`, `Master of ${topic}`] as Pair,
  period: ["۳ ماه", "3 months"] as Pair,
  detail: [`مدرس: استاد ${teacherFa} · گواهی‌نامه با امتیاز +A`, `Instructor: ${teacherEn} · Certificate with score A+`] as Pair,
});

export const experience = [
  {
    org: ["دانشگاه آزاد اسلامی قزوین", "Qazvin Islamic Azad University"] as Pair,
    title: ["کارشناسی مهندسی کامپیوتر", "B.Sc. Computer Engineering"] as Pair,
    period: ["۴ سال", "4 years"] as Pair,
    detail: ["مدرک کارشناسی مهندسی کامپیوتر با امتیاز A", "Bachelor’s degree in Computer Engineering, score A"] as Pair,
  },
  course("HTML5 & CSS3", "حسن خسروجردی", "Hassan Khosrojerdy"),
  course("C# & .NET", "ایمان مدائنی", "Iman Madaeny"),
  course("ASP.NET Core", "ایمان مدائنی", "Iman Madaeny"),
  course("JavaScript", "ایمان مدائنی", "Iman Madaeny"),
  course("React.js", "یونس قربانی", "Younes Qorbany"),
  course("Node.js", "یونس قربانی", "Younes Qorbany"),
];
