"use client";
import { Fragment, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import type { LucideIcon } from "lucide-react";

type Item = { id: string; label: string; Icon: LucideIcon };

function DockIcon({ item, mouseX, active, onClick }: { item: Item; mouseX: MotionValue<number>; active: boolean; onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const distance = useTransform(mouseX, (x) => { const r = ref.current?.getBoundingClientRect(); return r ? x - r.x - r.width / 2 : Infinity; });
  const size = useSpring(useTransform(distance, [-130, 0, 130], [40, 68, 40]), { mass: 0.1, stiffness: 170, damping: 13 });
  return (
    <motion.button ref={ref} onClick={onClick} aria-label={item.label} aria-pressed={active} whileTap={{ y: -12 }}
      style={{ width: reduce ? 40 : size, height: reduce ? 40 : size }}
      className="group relative grid shrink-0 place-items-center rounded-[23%] border border-black/10 bg-gradient-to-b from-white to-neutral-200 text-neutral-900 shadow-[0_2px_6px_rgba(0,0,0,.18),inset_0_1px_0_white] transition-[filter] hover:brightness-105 active:brightness-75 dark:border-white/15 dark:from-neutral-600 dark:to-neutral-900 dark:text-white dark:shadow-[0_2px_6px_rgba(0,0,0,.5),inset_0_1px_0_rgba(255,255,255,.15)]">
      <item.Icon className="size-1/2" />
      <span className="pointer-events-none absolute -top-10 whitespace-nowrap rounded-md border border-ink/10 bg-paper px-2 text-xs text-ink opacity-0 shadow group-hover:opacity-100 group-focus-visible:opacity-100">{item.label}</span>
      {active && <i className="absolute -bottom-1.5 size-1 rounded-full bg-ink" />}
    </motion.button>
  );
}

export default function Dock({ items, open, onSelect, ready }: { ready: boolean; items: Item[]; open: string; onSelect: (id: string) => void }) {
  const mouseX = useMotionValue(Infinity);
  return (
    <motion.nav initial={{ y: 100 }} animate={{ y: ready ? 0 : 100 }} transition={{ type: "spring", delay: 0.6, damping: 18 }} aria-label="Dock" dir="ltr" onPointerMove={(e) => e.pointerType === "mouse" && mouseX.set(e.clientX)} onPointerLeave={() => mouseX.set(Infinity)}
      className="fixed inset-x-0 bottom-3 z-50 mx-auto flex h-16 w-fit items-end gap-1.5 rounded-[22px] border border-white/60 bg-white/55 px-3 pb-2 pt-2 shadow-[0_10px_40px_rgba(0,0,0,.18)] ring-1 ring-black/10 backdrop-blur-2xl backdrop-saturate-150 sm:gap-2 dark:border-white/15 dark:bg-neutral-800/55">
      {items.map((i) => (
        <Fragment key={i.id}>
          {i.id === "projects" && <span className="mx-1 h-10 w-px bg-ink/20" />}
          {i.id === "projects" || i.id === "mentor" ? (
            <motion.button onClick={() => onSelect(i.id)} whileTap={{ y: -8 }} className="flex h-12 shrink-0 items-center gap-2 rounded-[18px] border border-black/10 bg-gradient-to-b from-white to-neutral-200 px-3 text-sm font-medium text-neutral-900 shadow-[0_2px_6px_rgba(0,0,0,.18),inset_0_1px_0_white] dark:border-white/15 dark:from-neutral-600 dark:to-neutral-900 dark:text-white">
              <i.Icon size={18} />
              <span>{i.label}</span>
            </motion.button>
          ) : i.id === "contact" ? (
            <motion.button onClick={() => onSelect(i.id)} whileTap={{ y: -8 }} className="flex h-12 shrink-0 items-center gap-3 rounded-[18px] bg-neutral-950 px-4 text-sm font-bold text-white shadow-[0_6px_16px_rgba(0,0,0,.22)]">
              <i.Icon size={18} />
              <span>{i.label}</span>
            </motion.button>
          ) : (
            <DockIcon item={i} mouseX={mouseX} active={open === i.id} onClick={() => onSelect(i.id)} />
          )}
        </Fragment>
      ))}
    </motion.nav>
  );
}
