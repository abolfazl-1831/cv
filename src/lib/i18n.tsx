"use client";
import { createContext, useContext } from "react";
export type Pair = readonly [fa: string, en: string];
export const Lang = createContext<"fa" | "en">("fa");
export function useT() {
  const lang = useContext(Lang);
  return { lang, t: (fa: string, en: string) => (lang === "fa" ? fa : en), p: (v: Pair) => v[lang === "fa" ? 0 : 1] };
}
