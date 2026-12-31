"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { panels, folders } from "./Panels";

export default function Workspace() {
  const [open, setOpen] = useState<string | null>(null);

  // پوشه باز در hash نگه داشته می‌شود تا دکمه Back مرورگر کار کند
  useEffect(() => {
    const sync = () => {
      const id = location.hash.slice(1);
      setOpen(id in panels ? id : null);
      if (id in panels) document.getElementById("desk")?.scrollIntoView();
    };
    sync();
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);

  const current = folders.find((f) => f.id === open);
  const Panel = open ? panels[open] : null;

  return (
    <MotionConfig reducedMotion="user">
      <section id="desk" className="min-h-screen bg-desk px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <nav aria-label="مسیر" className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <p dir="ltr">~/abolfazl/{open ?? "desk"}</p>
            {open && <a href="#desk" className="btn"><ArrowRight size={18} />بازگشت به میز کار</a>}
          </nav>
          <AnimatePresence mode="wait">
            {Panel && current ? (
              <motion.article key={current.id} initial={{ opacity: 0, scale: 0.94, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} className="rounded-b-2xl rounded-tl-2xl bg-paper p-5 md:p-10">
                <h2 className="mb-8 text-3xl font-black">{current.title}</h2>
                <Panel />
              </motion.article>
            ) : (
              <motion.ul key="desk" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-2 gap-x-5 gap-y-12 pt-6 lg:grid-cols-3">
                {folders.map(({ id, title, file, Icon }) => (
                  <li key={id}>
                    <a href={`#${id}`} className="group relative block h-40 [perspective:700px] md:h-52">
                      <span className="absolute -top-4 right-0 h-8 w-1/2 rounded-t-xl bg-cobalt" />
                      <span className="absolute inset-0 rounded-2xl rounded-tr-none bg-cobalt" />
                      <span className="absolute inset-x-4 top-3 h-24 rounded-lg bg-paper transition-transform group-hover:-translate-y-6 group-focus-visible:-translate-y-6" />
                      <span className="absolute inset-x-0 bottom-0 flex h-3/4 origin-bottom flex-col justify-between rounded-2xl bg-[#3A5CE6] p-4 text-paper transition-transform group-hover:[transform:rotateX(-22deg)]">
                        <Icon className="text-tab" />
                        <span><strong className="block md:text-xl">{title}</strong><small dir="ltr" className="block text-right">{file}</small></span>
                      </span>
                    </a>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </section>
    </MotionConfig>
  );
}
