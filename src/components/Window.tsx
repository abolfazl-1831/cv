"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useDragControls, useMotionValue } from "framer-motion";
import { Maximize2, Minimize2, Minus, X } from "lucide-react";

type Props = { title: string; minimized: boolean; onMinimize: () => void; onClose: () => void; children: React.ReactNode };

export default function Window({ title, minimized, onMinimize, onClose, children }: Props) {
  const [full, setFull] = useState(false);
  const bounds = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLElement>(null);
  const controls = useDragControls();
  const x = useMotionValue(0), y = useMotionValue(0);
  const zoom = () => { x.set(0); y.set(0); setFull((f) => !f); };

  useEffect(() => {
    if (minimized) return;
    const previous = document.activeElement as HTMLElement | null;
    closeBtn.current?.focus();
    return () => previous?.focus();
  }, [minimized]);
  useEffect(() => {
    const keys = (e: KeyboardEvent) => {
      if (minimized) return;
      if (e.key === "Escape") {
        full ? zoom() : onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = dialog.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const resize = () => { x.set(0); y.set(0); };
    addEventListener("keydown", keys);
    addEventListener("resize", resize);
    return () => { removeEventListener("keydown", keys); removeEventListener("resize", resize); };
  }, [full, minimized, onClose]);

  const light = "relative after:absolute after:-inset-1 grid size-3.5 place-items-center rounded-full text-transparent group-hover:text-black/60";

  return (
    <motion.div ref={bounds} initial={false}
      animate={minimized
        ? { scaleX: 0.05, scaleY: 0.04, y: "58vh", x: "-18%", opacity: 0, transitionEnd: { visibility: "hidden" } }
        : { scaleX: 1, scaleY: 1, y: "0%", x: "0%", opacity: 1, visibility: "visible" }}
      transition={{ duration: 0.48, ease: [0.32, 0.72, 0, 1] }}
      className={`pointer-events-none fixed inset-0 flex origin-bottom items-start justify-center transition-[padding,z-index] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${full ? "z-[60] p-0" : "z-40 p-2 pb-24 pt-11 md:p-5 md:pb-24"}`}>
      <motion.section ref={dialog} role="dialog" aria-modal="true" aria-label={title} drag={!full} dragListener={false} dragControls={controls} dragConstraints={bounds} dragMomentum={false} style={{ x, y }}
        initial={{ opacity: 0, scale: 0.9, y: 24 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
          maxWidth: full ? "100vw" : "64rem",
          borderRadius: full ? 0 : 16,
          borderWidth: full ? 0 : 1,
          boxShadow: full ? "0 0 0 rgba(0,0,0,0)" : "0 30px 80px -20px rgba(0,0,0,.4)",
        }}
        exit={{ opacity: 0, scale: 0.94, y: 24 }}
        layout
        transition={{ layout: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto flex h-full w-full flex-col overflow-hidden border-ink/15 bg-paper">
        <div dir="ltr" onPointerDown={(e) => !full && !(e.target as HTMLElement).closest("button") && controls.start(e)} onDoubleClick={zoom} className="group relative flex touch-none select-none items-center gap-2 border-b border-ink/10 px-5 py-3.5">
          <button ref={closeBtn} onClick={onClose} aria-label="Close" className={`${light} bg-[#FF5F57]`}><X size={9} strokeWidth={3} /></button>
          <button onClick={onMinimize} aria-label="Minimize" className={`${light} bg-[#FEBC2E]`}><Minus size={9} strokeWidth={3} /></button>
          <button onClick={zoom} aria-label={full ? "Exit full screen" : "Full screen"} aria-pressed={full} className={`${light} bg-[#28C840]`}>{full ? <Minimize2 size={8} strokeWidth={3} /> : <Maximize2 size={8} strokeWidth={3} />}</button>
          <span className="pointer-events-none absolute inset-x-20 text-center text-sm text-ink/60">{title}</span>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-6 md:px-14 md:py-14"><div className="mx-auto max-w-5xl">{children}</div></div>
      </motion.section>
    </motion.div>
  );
}
