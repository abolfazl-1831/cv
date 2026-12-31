import type { Metadata } from "next";
import { Dosis, Inter_Tight, Vazirmatn } from "next/font/google";
import { personal } from "@/data/personal";
import "./globals.css";

const vazir = Vazirmatn({ subsets: ["arabic", "latin"], variable: "--font-vazir" });
const inter = Inter_Tight({ subsets: ["latin"], adjustFontFallback: false, variable: "--font-inter" });
const dosis = Dosis({ subsets: ["latin"], adjustFontFallback: false, variable: "--font-dosis" });
const title = `${personal.name} | توسعه‌دهنده وب`;
export const metadata: Metadata = {
  title, description: personal.intro,
  openGraph: { title, description: personal.intro, locale: "fa_IR", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fa" dir="rtl" className={`${inter.variable} ${dosis.variable} ${vazir.variable}`}><body>{children}</body></html>;
}
