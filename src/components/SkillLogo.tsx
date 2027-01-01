"use client";
import { useState } from "react";

const base = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/";

// اگر لوگو نباشد یا بارگذاری نشود، حروف اول نمایش داده می‌شود
export default function SkillLogo({ name, logo }: { name: string; logo?: string }) {
  const [failed, setFailed] = useState(false);
  const monochrome = ["Next.js", "Express.js", "Nuxt"].includes(name);
  return (
    <span className="grid size-16 shrink-0 place-items-center rounded-[18px] border border-black/5 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.08] dark:shadow-[inset_0_1px_0_rgba(255,255,255,.08),0_8px_18px_-12px_rgba(0,0,0,.9)]" aria-hidden>
      {logo && !failed
        ? <img className={monochrome ? "dark:brightness-0 dark:invert" : undefined} src={`${base}${logo}.svg`} alt="" width={40} height={40} loading="lazy" onError={() => setFailed(true)} />
        : <b className="text-base text-neutral-700 dark:text-neutral-200">{name.slice(0, 2)}</b>}
    </span>
  );
}
