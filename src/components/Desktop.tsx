"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useTransform } from "framer-motion";
import { Briefcase, Code2, Folder, Home, Link2, Mail, Moon, Sun, User } from "lucide-react";
import { personal } from "@/data/personal";
import { panels, titles } from "./Panels";
import Window from "./Window";
import Dock from "./Dock";
import Boot from "./Boot";
import { flushSync } from "react-dom";
import Portrait from "./Portrait";
import { Lang, type Pair } from "@/lib/i18n";

const folders = [
  { id: "projects", label: ["پروژه‌ها", "Projects"] as Pair, color: "#7C9CFF", x: 0.03, y: 0.12 },
  { id: "skills", label: ["مهارت‌ها", "Skills"] as Pair, color: "#5ED6C1", x: 0.15, y: 0.25 },
  { id: "toolbox", label: ["جعبه ابزار", "Toolbox"] as Pair, color: "#F2C14E", x: 0.03, y: 0.38 },
  { id: "about", label: ["درباره من", "About me"] as Pair, color: "#C3A6FF", x: 0.15, y: 0.51 },
  { id: "experience", label: ["تجربه‌ها", "Experience"] as Pair, color: "#FF9B58", x: 0.03, y: 0.64 },
];
type Item = (typeof folders)[number];
type Size = { w: number; h: number };

function DeskFolder({ f, size, desk, drag, en, ready, seen }: { ready: boolean; seen: boolean; f: Item; size: Size; desk: React.RefObject<HTMLDivElement | null>; drag: boolean; en: boolean }) {
  const left = en ? size.w * (1 - f.x) - 112 : size.w * f.x;
  const x = useMotionValue(0), y = useMotionValue(0);
  const moved = useRef(false);
  // خط اتصال همراه پوشه حرکت می‌کند
  const path = useTransform([x, y], ([dx, dy]: number[]) => {
    const sx = size.w * (en ? 0.56 : 0.44), sy = size.h * 0.5, ex = left + (en ? 8 : 104) + dx, ey = size.h * f.y + 40 + dy;
    return `M${sx},${sy} C${(sx + ex) / 2},${sy} ${(sx + ex) / 2},${ey} ${ex},${ey}`;
  });
  return (
    <>
      {drag && <svg className="pointer-events-none absolute inset-0 size-full" aria-hidden><motion.path d={path} initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 0.5, duration: 0.8 }} fill="none" stroke="#2447D8" strokeOpacity={0.45} strokeWidth={1.5} /></svg>}
      <motion.button
        initial={seen ? false : { opacity: 0, scale: 0.4 }} animate={ready ? { opacity: 1, scale: 1, transition: { type: "spring", delay: 0.3 + f.y } } : { opacity: 0, scale: 0.4 }}
        drag={drag} dragConstraints={desk} dragMomentum={false} whileDrag={{ scale: 1.08 }}
        onPointerDown={() => (moved.current = false)} onDragStart={() => (moved.current = true)}
        onClick={() => !moved.current && (location.hash = f.id)}
        style={drag ? { x, y, position: "absolute", left, top: size.h * f.y } : undefined}
        className="flex w-full max-w-28 touch-manipulation lg:w-28 flex-col items-center gap-1 hov group rounded-2xl p-3 [&:hover>b]:bg-ink/80 [&:hover>b]:text-paper"
      >
        <span className="relative mt-3 block h-16 w-24 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110 rounded-lg rounded-tl-none" style={{ background: f.color }}>
          <span className="absolute -top-2 left-0 h-3 w-10 rounded-t-md" style={{ background: f.color }} />
          <span className="absolute inset-x-0 bottom-0 h-[86%] rounded-lg bg-white/30" />
        </span>
        <b className="rounded px-2 text-sm">{f.label[en ? 1 : 0]}</b>
      </motion.button>
    </>
  );
}

export default function Desktop() {
  const desk = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size>({ w: 0, h: 0 });
  const [open, setOpen] = useState<string | null>(null);
  const [dark, setDark] = useState(false);
  const [themeReady, setThemeReady] = useState(false);
  const spot = useRef<HTMLDivElement>(null);
  // انتشار دایره‌ای تم از محل دکمه (View Transitions)
  const toggleTheme = (el?: Element | null) => {
    const next = !dark;
    const apply = () => { flushSync(() => setDark(next)); document.documentElement.classList.toggle("dark", next); };
    const doc = document as any;
    if (!doc.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const r = el?.getBoundingClientRect();
    const x = r ? r.left + r.width / 2 : innerWidth / 2, y = r ? r.top + r.height / 2 : innerHeight / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    doc.startViewTransition(apply).ready.then(() => document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 600, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
    ));
  };
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        spot.current?.style.setProperty("--mouse-x", `${e.clientX}px`);
        spot.current?.style.setProperty("--mouse-y", `${e.clientY}px`);
      });
    };
    addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    try {
      const stored = localStorage.getItem("theme");
      setDark(stored ? stored === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
    } catch { }
    setThemeReady(true);
  }, []);
  const [drag, setDrag] = useState(false);
  const [ready, setReady] = useState(false);
  const [seen, setSeen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  useEffect(() => {
    const mq = matchMedia("(min-width: 1024px)");
    const sync = () => setDrag(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!ready) return;
    const id = setTimeout(() => setSeen(true), 2000);
    return () => clearTimeout(id);
  }, [ready]);
  useEffect(() => setMinimized(false), [open]);
  const [lang, setLang] = useState<"fa" | "en">("fa");
  const [time, setTime] = useState("");
  const en = lang === "en";
  // با تغییر اندازه یا زبان، جای المان‌ها از نو چیده می‌شود
  const layout = `${lang}-${drag}-${drag ? size.w : 0}`;
  const t = (fa: string, e: string) => (en ? e : fa);
  useEffect(() => { try { if (localStorage.getItem("lang") === "en") setLang("en"); } catch { } }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = en ? "ltr" : "rtl";
    const tick = () => setTime(new Date().toLocaleTimeString(en ? "en-US" : "fa-IR", { hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, [lang, en]);
  const toggleLang = () => { const next = en ? "fa" : "en"; setLang(next); try { localStorage.setItem("lang", next); } catch { } };

  useEffect(() => {
    const ro = new ResizeObserver(() => desk.current && setSize({ w: desk.current.clientWidth, h: desk.current.clientHeight }));
    if (desk.current) ro.observe(desk.current);
    const sync = () => { const id = location.hash.slice(1).split("/")[0]; setOpen(id in panels ? id : null); };
    sync();
    addEventListener("hashchange", sync);
    return () => { ro.disconnect(); removeEventListener("hashchange", sync); };
  }, []);
  useEffect(() => {
    if (!themeReady) return;
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { }
  }, [dark, themeReady]);

  const close = () => { location.hash = "desk"; };
  const Panel = open ? panels[open] : null;
  const dock = [
    { id: "desk", label: t("خانه", "Home"), Icon: Home, color: "#4B5563" },
    { id: "about", label: t("درباره من", "About"), Icon: User, color: "#8B5CF6" },
    { id: "skills", label: t("مهارت‌ها", "Skills"), Icon: Code2, color: "#0F766E" },
    { id: "experience", label: t("تجربه‌ها", "Experience"), Icon: Briefcase, color: "#B45309" },
    { id: "social", label: t("پیدا کردن من", "Find me online"), Icon: Link2, color: "#64748B" },
    { id: "theme", label: t("تم", "Theme"), Icon: dark ? Sun : Moon, color: "#64748B" },
    { id: "projects", label: t("پروژه‌ها", "Projects"), Icon: Folder, color: "#2447D8" },
    { id: "contact", label: t("صحبت کنیم", "Let’s talk"), Icon: Mail, color: "#15803D" },
  ];

  return (
    <Lang.Provider value={lang}>
      <MotionConfig reducedMotion="user">
        <main className="dots relative min-h-[100svh] w-full overflow-x-clip pb-28 lg:h-[100svh] lg:min-h-[680px] lg:pb-0">
          <div ref={spot} className="spotlight hidden lg:block" aria-hidden />
          <motion.div
            ref={desk}
            animate={open && !minimized
              ? { scale: 0.975, y: 8, filter: "blur(5px)", opacity: 0.82 }
              : { scale: 1, y: 0, filter: "blur(0px)", opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto flex min-h-[100svh] w-full max-w-[1450px] flex-col lg:block lg:h-[100svh]"
          >
            <div className="menubar sticky top-0 z-30 mx-auto flex h-9 w-full max-w-[1450px] items-center justify-between px-4 pt-3 text-sm lg:absolute lg:inset-x-0 lg:pt-5">
              <strong className="reference-logo"><span>AB</span><b>{t(personal.name, personal.nameEn)}</b></strong>
              <div className="flex items-center gap-1">
                <button onClick={toggleLang} className="rounded px-2 transition hover:bg-ink/10">{en ? "فارسی" : "English"}</button>
                <button onClick={(e) => toggleTheme(e.currentTarget)} aria-label={t("تغییر تم", "Toggle theme")} className="rounded p-1.5 transition hover:bg-ink/10">{dark ? <Sun size={15} /> : <Moon size={15} />}</button>
                <time className="hidden px-2 sm:inline">{time}</time>
              </div>
            </div>

            <motion.header initial={{ opacity: 0, y: 30 }} animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }} transition={{ delay: 0.15, duration: 0.6 }} className="relative z-10 order-1 px-5 pt-6 text-center max-lg:[&_p]:mx-auto max-lg:[&_p]:justify-center max-lg:[&_div]:justify-center lg:text-start lg:absolute lg:start-[5%] lg:top-[14%] lg:w-[30%] lg:p-0">
              <p className="flex flex-wrap items-center gap-3 text-2xl text-ink/50">{t("سلام، من", "Hey, I’m")} <strong className="text-ink">{t("ابوالفضل", "Abolfazl")}</strong>{t("هستم", "")}
                {personal.available && <span className="reference-chip bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">{t("آماده همکاری", "Available for work")}</span>}
              </p>
              <h1 className={`mt-4 font-display uppercase text-balance ${en ? "text-5xl font-medium leading-[0.95] sm:text-7xl xl:text-9xl" : "text-4xl font-black leading-snug xl:text-7xl xl:leading-snug"}`}>{t("طراح وب‌سایت", "Web Designer")}</h1>
              <p className="mt-5 max-w-md text-ink/60">{t(personal.intro, personal.introEn)}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="reference-chip bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300">{t("طراحی سایت", "Web Design")}</span>
                <span className="reference-chip bg-orange-100 text-orange-700 dark:bg-orange-400/15 dark:text-orange-300">{t("رابط کاربری", "UI / UX")}</span>
                <span className="reference-chip bg-violet-100 text-violet-700 dark:bg-violet-400/15 dark:text-violet-300">{t("طراحی واکنش‌گرا", "Responsive")}</span>
              </div>
            </motion.header>

            <div className="order-3 mt-6 grid grid-cols-3 justify-items-center gap-2 px-3 lg:static lg:mt-0 lg:block">
              {folders.map((f) => <DeskFolder key={f.id + layout} ready={ready} seen={seen} f={f} size={size} desk={desk} drag={drag} en={en} />)}
            </div>

            <Portrait key={"portrait" + lang} ready={ready} seen={seen} alt={t("تصویر ابوالفضل اصلی بیگی", "Portrait of Abolfazl Asli Beygi")} />

            <motion.aside key={"note" + layout} drag={drag} dragConstraints={desk} dragMomentum={false} initial={seen ? { rotate: -3 } : { rotate: -18, scale: 0, opacity: 0 }} animate={ready ? { rotate: -3, scale: 1, opacity: 1, transition: { type: "spring", delay: 0.9 } } : { rotate: -18, scale: 0, opacity: 0 }} whileDrag={{ rotate: 0 }}
              className="order-4 mx-5 mt-6 rounded-lg bg-[#FFF3B0] dark:bg-[#3a3416] dark:text-amber-100 dark:ring-1 dark:ring-amber-200/20 p-4 text-sm text-neutral-900 shadow-lg lg:absolute lg:bottom-24 lg:start-[5%] lg:m-0 lg:w-52 lg:cursor-grab">
              <b className="block">{t("تمرکز فعلی", "Current focus")}</b>{t("طراحی و ساخت وب‌سایت‌های مدرن با React، Next.js و Nuxt", "Designing and building modern websites with React, Next.js and Nuxt")}
            </motion.aside>
          </motion.div>

          <Dock ready={ready} dark={dark} items={dock} open={open ?? "desk"} onSelect={(id, el) => {
            if (id === "desk") return close();
            if (id === "theme") return toggleTheme(el);
            if (id === "social") return (location.hash = "contact");
            setMinimized(false);
            if (id !== open) location.hash = id;
          }} />

          <Boot onDone={() => setReady(true)} />

          <AnimatePresence>
            {Panel && open && <Window key={open} title={titles[open]} onClose={close} minimized={minimized} onMinimize={() => setMinimized(true)}><Panel /></Window>}
          </AnimatePresence>
        </main>
      </MotionConfig>
    </Lang.Provider>
  );
}
