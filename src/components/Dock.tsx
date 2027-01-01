"use client";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { useT } from "@/lib/i18n";

type Item = { id: string; label: string; Icon: ComponentType<{ size?: number; className?: string }> };
type Props = { items: Item[]; open: string; ready: boolean; dark: boolean; onSelect: (id: string, el: HTMLElement) => void };

const tile = "relative flex h-10 min-w-10 shrink-0 items-center justify-center gap-2.5 rounded-[14px] border text-sm font-bold group transition-[filter,box-shadow,background-color] duration-200 active:brightness-75 lg:h-[50px] lg:min-w-[50px] lg:rounded-2xl";
const plain = "border-black/[0.07] bg-gradient-to-b from-white to-neutral-50 text-neutral-900 shadow-[0_2px_6px_rgba(0,0,0,.08),inset_0_1px_0_white] hover:shadow-[0_6px_14px_rgba(0,0,0,.14)] dark:border-white/10 dark:from-neutral-700 dark:to-neutral-800 dark:text-neutral-100 dark:shadow-[0_3px_8px_rgba(0,0,0,.5),inset_0_1px_0_rgba(255,255,255,.12)]";
const solid = "border-black bg-gradient-to-b from-neutral-800 to-neutral-950 text-white shadow-[0_6px_16px_rgba(0,0,0,.28),inset_0_1px_0_rgba(255,255,255,.15)] dark:border-white dark:from-white dark:to-neutral-200 dark:text-neutral-950";
const Divider = () => <span className="mx-1 hidden h-10 w-px shrink-0 bg-black/10 sm:block dark:bg-white/10" />;

// بزرگ‌نمایی داک مک: هر دکمه بر اساس فاصله تا نشانگر بزرگ می‌شود
function Magnify({ mouseX, base, wide, children, ...props }: { mouseX: MotionValue<number>; base: number; wide: boolean; children: React.ReactNode } & React.ComponentProps<typeof motion.button>) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const distance = useTransform(mouseX, (x) => { const r = ref.current?.getBoundingClientRect(); return r ? x - r.x - r.width / 2 : Infinity; });
  const spring = { mass: 0.1, stiffness: 170, damping: 13 };
  const size = useSpring(useTransform(distance, [-140, 0, 140], [base, base * 1.45, base]), spring);
  const scale = useSpring(useTransform(distance, [-140, 0, 140], [1, 1.1, 1]), spring);
  const style = reduce ? undefined : wide ? { scale, transformOrigin: "50% 100%" } : { width: size, height: size };
  return <motion.button ref={ref} style={style} whileTap={{ y: -10 }} {...props}>{children}</motion.button>;
}

export default function Dock({ items, open, ready, dark, onSelect }: Props) {
  const { t } = useT();
  const mouseX = useMotionValue(Infinity);
  const [large, setLarge] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px)");
    const sync = () => setLarge(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const button = (id: string, wide = false, extra = "") => {
    const item = items.find((i) => i.id === id);
    if (!item) return null;
    const active = open === id;
    const cta = id === "contact";
    return (
      <Magnify key={`${id}-${large}`} mouseX={mouseX} base={large ? 50 : 40} wide={wide && large} aria-label={item.label} aria-pressed={active} onClick={(e) => onSelect(id, e.currentTarget)}
        className={`${tile} ${active || cta ? solid : plain} ${wide ? "lg:px-5" : ""} ${extra}`}>
        {cta ? <i className="hidden size-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20 lg:block" /> : null}
        <item.Icon size={19} className={cta ? "lg:hidden" : ""} />
        {wide && <span className="hidden whitespace-nowrap lg:inline">{item.label}</span>}
        {cta && <ArrowRight size={17} className="hidden rtl:rotate-180 lg:block" />}
        {active && <i className="absolute -bottom-1.5 size-1 rounded-full bg-ink lg:-bottom-2" />}
        {!(wide && large) && <span className="pointer-events-none absolute -top-10 whitespace-nowrap rounded-lg border border-ink/10 bg-paper px-2.5 text-xs font-medium text-ink opacity-0 shadow-lg group-hover:opacity-100 group-focus-visible:opacity-100">{item.label}</span>}
      </Magnify>
    );
  };

  const mode = (isDark: boolean, Icon: typeof Sun, label: string) => (
    <button aria-label={label} aria-pressed={dark === isDark} onClick={(e) => dark !== isDark && onSelect("theme", e.currentTarget)}
      className={`grid size-8 place-items-center rounded-[10px] transition lg:size-10 lg:rounded-xl ${dark === isDark ? "bg-black/[0.08] text-ink dark:bg-white/15" : "text-ink/40 hover:text-ink"}`}>
      <Icon size={17} />
    </button>
  );

  return (
    <motion.nav initial={{ y: 120 }} animate={{ y: ready ? 0 : 120 }} transition={{ type: "spring", delay: 0.4, damping: 20 }} aria-label="Dock" onPointerMove={(e) => e.pointerType === "mouse" && mouseX.set(e.clientX)} onPointerLeave={() => mouseX.set(Infinity)}
      className="fixed inset-x-0 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-50 mx-auto flex h-[54px] w-fit max-w-[calc(100vw-12px)] items-end gap-1 rounded-[22px] border border-black/[0.06] bg-white/85 p-1.5 shadow-[0_16px_48px_rgba(0,0,0,.14)] backdrop-blur-xl sm:gap-2 sm:h-[58px] sm:p-2 lg:h-[72px] lg:bottom-4 lg:rounded-[26px] lg:p-2.5 dark:border-white/10 dark:bg-neutral-900/85 dark:shadow-[0_18px_50px_rgba(0,0,0,.75),inset_0_1px_0_rgba(255,255,255,.08)]">
      {button("desk")}
      {button("about")}
      {button("experience")}
      {button("social", false, "max-sm:hidden")}
      <Divider />
      <div className="hidden items-center gap-1 rounded-2xl border border-black/[0.07] p-0.5 shadow-sm sm:flex lg:p-1 dark:border-white/10 dark:bg-black/30">
        {mode(false, Sun, t("تم روشن", "Light theme"))}
        {mode(true, Moon, t("تم تیره", "Dark theme"))}
      </div>
      <button aria-label={t("تغییر تم", "Toggle theme")} onClick={(e) => onSelect("theme", e.currentTarget)} className={`${tile} ${plain} sm:hidden`}>
        {dark ? <Sun size={19} /> : <Moon size={19} />}
      </button>
      <Divider />
      {button("projects", true)}
      {button("skills", true)}
      <Divider />
      {button("contact", true)}
    </motion.nav>
  );
}
