// level را خودتان تنظیم کنید: "core" یعنی ابزار اصلی
export type Skill = { name: string; level?: "core" | "familiar" };
const list = (s: string): Skill[] => s.split(", ").map((name) => ({ name }));

export const skills = {
  "Frontend Development": list("HTML5, CSS3, JavaScript, TypeScript, React.js, Next.js"),
  Styling: list("Tailwind CSS, Sass, CSS Modules"),
  "React Ecosystem": list("Redux, React Query, React Hook Form"),
  "Backend & CMS": list("Node.js, Express.js, Strapi, REST APIs"),
  Tools: list("Git, GitHub, VS Code, Figma, Postman"),
};

export const toolbox: [fa: string, en: string, value: string][] = [
  ["کدنویسی", "Coding", "VS Code"], ["طراحی", "Design", "Figma"], ["دیباگ", "Debugging", "Browser DevTools"],
  ["توسعه API", "API", "Postman"], ["کنترل نسخه", "Version control", "Git, GitHub"], ["کمک AI", "AI assistance", "[AI tool]"],
];
