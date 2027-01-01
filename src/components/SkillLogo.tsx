"use client";
import { useState } from "react";

const base = "https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/";

// اگر لوگو نباشد یا بارگذاری نشود، حروف اول نمایش داده می‌شود
export default function SkillLogo({ name, logo }: { name: string; logo?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="grid size-16 shrink-0 place-items-center rounded-[18px] border border-black/5 bg-white shadow-sm" aria-hidden>
      {logo && !failed
        ? <img src={`${base}${logo}.svg`} alt="" width={40} height={40} loading="lazy" onError={() => setFailed(true)} />
        : <b className="text-base text-neutral-700">{name.slice(0, 2)}</b>}
    </span>
  );
}
