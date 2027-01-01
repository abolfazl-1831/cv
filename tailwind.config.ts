import type { Config } from "tailwindcss";
const v = (n: string) => `rgb(var(--${n}) / <alpha-value>)`;
export default {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: { extend: {
    colors: { desk: v("desk"), paper: v("paper"), ink: v("ink"), cobalt: "#2447D8", tab: "#F2C14E" },
    fontFamily: { sans: ["var(--font-inter)", "Alibaba", "var(--font-vazir)", "sans-serif"], display: ["var(--font-dosis)", "Alibaba", "var(--font-vazir)", "sans-serif"] },
  } },
} satisfies Config;
