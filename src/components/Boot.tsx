"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Boot({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(true);
  const done = useRef(onDone);
  done.current = onDone;
  const finish = () => { setShow(false); done.current(); };

  useEffect(() => {
    // برای کاربرانی که حرکت کمتر می‌خواهند رد می‌شود
    let skip = matchMedia("(prefers-reduced-motion: reduce)").matches;
    try { skip ||= !!sessionStorage.getItem("booted"); } catch {}
    const id = setTimeout(() => { try { sessionStorage.setItem("booted", "1"); } catch {} finish(); }, skip ? 0 : 1000);
    return () => clearTimeout(id);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div onClick={finish} exit={{ opacity: 0, scale: 1.15 }} transition={{ duration: 0.5 }} className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-black text-white">
          <motion.p dir="ltr" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} className="font-display text-7xl">AA</motion.p>
          <div dir="ltr" className="h-1.5 w-48 overflow-hidden rounded-full bg-white/20">
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: "easeInOut" }} className="h-full origin-left bg-white" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
