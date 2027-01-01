"use client";
import { motion } from "framer-motion";

export default function Portrait({ alt, ready, seen }: { alt: string; ready: boolean; seen: boolean }) {
  return (
    <motion.figure initial={seen ? false : { opacity: 0, y: 60 }} animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }} transition={{ delay: 0.3, duration: 0.6 }}
      className="portrait-stage order-2 mx-auto mt-5 w-[min(56vw,260px)] lg:absolute lg:bottom-[11%] lg:m-0">
        <img src="/portrait.webp" alt={alt} width={800} height={1263} draggable={false} fetchPriority="high" className="h-auto w-full select-none" />
    </motion.figure>
  );
}
