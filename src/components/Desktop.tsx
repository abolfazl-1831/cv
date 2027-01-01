"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useMotionValue, useTransform } from "framer-motion";
import { Briefcase, CalendarDays, Folder, Home, Link2, Mail, Moon, Sun, User, Wrench, Code2 } from "lucide-react";
import { personal } from "@/data/personal";
import { panels, titles } from "./Panels";
import Window from "./Window";
import Dock from "./Dock";
import Boot from "./Boot";
import { Lang, type Pair } from "@/lib/i18n";

const folders = [
  { id: "projects", label: ["پروژه‌ها", "Projects"] as Pair, color: "#7C9CFF", x: 0.08, y: 0.09 },
  { id: "skills", label: ["مهارت‌ها", "Skills"] as Pair, color: "#5ED6C1", x: 0.08, y: 0.21 },
  { id: "toolbox", label: ["جعبه ابزار", "Toolbox"] as Pair, color: "#F2C14E", x: 0.08, y: 0.33 },
  { id: "about", label: ["درباره من", "About me"] as Pair, color: "#C3A6FF", x: 0.08, y: 0.45 },
  { id: "experience", label: ["تجربه‌ها", "Experience"] as Pair, color: "#FF9B58", x: 0.08, y: 0.57 },
];
type Item = (typeof folders)[number];
type Size = { w: number; h: number };

function DeskFolder({ f, size, desk, drag, en, ready, seen }: { ready: boolean; seen: boolean; f: Item; size: Size; desk: React.RefObject<HTMLDivElement | null>; drag: boolean; en: boolean }) {
  const left = size.w * 0.84 - 112;
  const x = useMotionValue(0), y = useMotionValue(0);
  const moved = useRef(false);
  // خط اتصال همراه پوشه حرکت می‌کند
  const path = useTransform([x, y], ([dx, dy]: number[]) => {
    const sx = size.w * (en ? 0.52 : 0.46), sy = size.h * 0.5, ex = left + (en ? 8 : 104) + dx, ey = size.h * f.y + 40 + dy;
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
        className="flex w-28 touch-manipulation flex-col items-center gap-1 hov group rounded-2xl p-3 [&:hover>b]:bg-ink/80 [&:hover>b]:text-paper"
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
  useEffect(() => {
    const move = (event: PointerEvent) => {
      desk.current?.style.setProperty("--mouse-x", `${event.clientX}px`);
      desk.current?.style.setProperty("--mouse-y", `${event.clientY}px`);
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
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
  const layout = `${lang}-${drag}-${size.w}x${size.h}`;
  const t = (fa: string, e: string) => (en ? e : fa);
  useEffect(() => { try { if (localStorage.getItem("lang") === "en") setLang("en"); } catch {} }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = en ? "ltr" : "rtl";
    const tick = () => setTime(new Date().toLocaleTimeString(en ? "en-US" : "fa-IR", { hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, [lang, en]);
  const toggleLang = () => { const next = en ? "fa" : "en"; setLang(next); try { localStorage.setItem("lang", next); } catch {} };

  useEffect(() => {
    const ro = new ResizeObserver(() => desk.current && setSize({ w: desk.current.clientWidth, h: desk.current.clientHeight }));
    if (desk.current) ro.observe(desk.current);
    const sync = () => { const id = location.hash.slice(1).split("/")[0]; setOpen(id in panels ? id : null); };
    sync();
    addEventListener("hashchange", sync);
    return () => { ro.disconnect(); removeEventListener("hashchange", sync); };
  }, []);
  useEffect(() => { document.documentElement.classList.toggle("dark", dark); }, [dark]);

  const close = () => { location.hash = "desk"; };
  const Panel = open ? panels[open] : null;
  const dock = [
    { id: "desk", label: t("خانه", "Home"), Icon: Home, color: "#4B5563" },
    { id: "about", label: t("درباره من", "About"), Icon: User, color: "#8B5CF6" },
    { id: "experience", label: t("تجربه‌ها", "Experience"), Icon: Briefcase, color: "#B45309" },
    { id: "social", label: t("پیدا کردن من", "Find me online"), Icon: Link2, color: "#64748B" },
    { id: "theme", label: t("تم", "Theme"), Icon: dark ? Sun : Moon, color: "#64748B" },
    { id: "projects", label: t("پروژه‌ها", "Projects"), Icon: Folder, color: "#2447D8" },
    { id: "mentor", label: t("رزرو منتوری", "Book mentoring"), Icon: CalendarDays, color: "#64748B" },
    { id: "contact", label: t("صحبت کنیم", "Let’s talk"), Icon: Mail, color: "#15803D" },
  ];

  return (
    <Lang.Provider value={lang}>
    <MotionConfig reducedMotion="user">
      <main ref={desk} className="dots relative min-h-[100svh] overflow-x-clip pb-28 lg:h-[100svh] lg:min-h-[680px] lg:pb-0">
        <div className="sticky top-0 z-30 flex h-9 items-center justify-between border-b border-ink/10 bg-paper/70 px-4 text-sm backdrop-blur-xl lg:absolute lg:inset-x-0">
          <strong className="reference-logo"><span>AB</span><b>{t(personal.name, personal.nameEn)}</b></strong>
          <div className="flex items-center gap-1">
            <button onClick={toggleLang} className="rounded px-2 transition hover:bg-ink/10">{en ? "فارسی" : "English"}</button>
            <button onClick={() => setDark(!dark)} aria-label={t("تغییر تم", "Toggle theme")} className="rounded p-1.5 transition hover:bg-ink/10">{dark ? <Sun size={15} /> : <Moon size={15} />}</button>
            <time className="px-2">{time}</time>
          </div>
        </div>

        <svg className="noodles pointer-events-none absolute inset-0 z-[2] hidden size-full lg:block" aria-hidden="true">
          <path d="M 52% 50% C 66% 50%, 68% 13%, 82% 13%" />
          <path d="M 52% 50% C 65% 50%, 69% 29%, 82% 29%" />
          <path d="M 52% 50% C 64% 50%, 69% 45%, 82% 45%" />
          <path d="M 52% 50% C 64% 50%, 69% 61%, 82% 61%" />
          <path d="M 52% 50% C 64% 50%, 69% 77%, 82% 77%" />
          <path d="M 52% 50% C 42% 52%, 36% 72%, 26% 72%" />
        </svg>

        <motion.header initial={{ opacity: 0, y: 30 }} animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }} transition={{ delay: 0.15, duration: 0.6 }} className="relative z-10 px-6 pt-8 lg:absolute lg:start-[7%] lg:top-[18%] lg:w-[34%] lg:p-0">
          <p className="flex flex-wrap items-center gap-3 text-2xl text-ink/50">{t("سلام، من", "Hey, I’m")} <strong className="text-ink">{t("ابوالفضل", "Abolfazl")}</strong>
            {personal.available && <span className="rounded-full bg-emerald-500/10 px-3 text-sm text-emerald-700 dark:text-emerald-300">{t("آماده همکاری", "Available for work")}</span>}
          </p>
          <h1 className={`mt-4 font-display uppercase ${en ? "text-7xl font-medium leading-[0.95] xl:text-9xl" : "text-5xl font-black leading-snug xl:text-7xl xl:leading-snug"}`}>{t("توسعه‌دهنده وب", "Web Developer")}</h1>
          <p className="mt-5 max-w-md text-ink/60">{t(personal.intro, personal.introEn)}</p>
          <div className="mt-5 flex flex-wrap gap-2" dir="ltr">
            <span className="reference-chip bg-sky-100 text-sky-700">B2B</span>
            <span className="reference-chip bg-orange-100 text-orange-700">B2C</span>
            <span className="reference-chip bg-violet-100 text-violet-700">Design System</span>
          </div>
        </motion.header>

        <div className="mt-10 grid grid-cols-2 justify-items-center gap-6 lg:static lg:mt-0 lg:block">
          {folders.map((f) => <DeskFolder key={f.id + layout} ready={ready} seen={seen} f={f} size={size} desk={desk} drag={drag} en={en} />)}
        </div>

        <motion.figure key={"portrait" + layout} initial={seen ? false : { opacity: 0, y: 80, scale: 0.94 }} animate={ready ? { opacity: 1, y: 0, scale: 1, transition: { delay: 0.45, duration: 0.8 } } : { opacity: 0, y: 80, scale: 0.94 }} drag={drag} dragConstraints={desk} dragMomentum={false}
          className="portrait-stage mx-auto mt-8 w-[min(72vw,320px)] lg:absolute lg:start-[39%] lg:bottom-[11%] lg:m-0 lg:w-[300px] lg:cursor-grab">
          <img src="/portrait.png" alt={t("تصویر ابوالفضل اصلی بیگی", "Portrait of Abolfazl Asli Beygi")} draggable={false} className="h-auto w-full select-none" />
        </motion.figure>

        <motion.aside key={"note" + layout} drag={drag} dragConstraints={desk} dragMomentum={false} initial={seen ? { rotate: -3 } : { rotate: -18, scale: 0, opacity: 0 }} animate={ready ? { rotate: -3, scale: 1, opacity: 1, transition: { type: "spring", delay: 0.9 } } : { rotate: -18, scale: 0, opacity: 0 }} whileDrag={{ rotate: 0 }}
          className="mx-6 mt-6 bg-[#FFF3B0] p-4 text-sm text-neutral-900 shadow-lg lg:absolute lg:bottom-[29%] lg:start-[10%] lg:m-0 lg:w-52 lg:cursor-grab">
          <b className="block">{t("تمرکز فعلی", "Current focus")}</b>{t("ساخت وب‌سایت‌ها و وب‌اپلیکیشن‌ها با React و Next.js", "Building websites and web apps with React and Next.js")}
        </motion.aside>

        <Dock ready={ready} items={dock} open={open ?? "desk"} onSelect={(id) => {
          if (id === "desk") return close();
          if (id === "theme") return setDark(!dark);
          if (id === "mentor" || id === "social") return (location.hash = "contact");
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
