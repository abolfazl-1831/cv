"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Briefcase, Code2, Folder, Mail, User, Wrench } from "lucide-react";
import { useT } from "@/lib/i18n";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { skills, toolbox } from "@/data/skills";
import { experience } from "@/data/experience";
import Contact from "./Contact";
import SkillLogo from "./SkillLogo";
import { ArrowLeft, ChevronDown, GraduationCap, ArrowUpLeft, X } from "lucide-react";

const row = "hov rounded-2xl px-5 py-5";
const Head = ({ small, big }: { small: string; big: string }) => (
  <header className="mb-10"><p className="text-lg">{small}</p><h2 className="text-4xl font-black leading-tight text-ink/45 md:text-6xl md:leading-tight">{big}</h2></header>
);
const Tags = ({ items }: { items: string[] }) => (
  <ul dir="ltr" className="flex flex-wrap gap-2">{items.map((i) => <li key={i} className="rounded-full border border-ink/10 bg-paper px-4 py-1.5 text-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">{i}</li>)}</ul>
);

function FullScreenShot({ src, alt }: { src: string; alt: string }) {
  const image = useRef<HTMLImageElement>(null);
  const [fitHeight, setFitHeight] = useState(false);
  const syncSize = () => {
    const element = image.current;
    if (element?.complete) setFitHeight(element.naturalHeight < window.innerHeight);
  };
  useEffect(() => {
    addEventListener("resize", syncSize);
    return () => removeEventListener("resize", syncSize);
  }, []);
  return (
    <Image
      ref={image}
      src={src}
      alt={alt}
      width={768}
      height={2306}
      unoptimized
      onLoad={syncSize}
      style={fitHeight
        ? { width: "100%", height: "100%", objectFit: "contain" }
        : { width: "auto", height: "auto", maxWidth: "none" }}
      className="mx-auto block shadow-2xl"
    />
  );
}

function Projects() {
  const { t, p } = useT();
  const read = () => { const n = location.hash.split("/")[1]; return n !== undefined && projects[+n] ? +n : null; };
  const [active, setActive] = useState<number | null>(read);
  const [filter, setFilter] = useState("");
  const [selectedShot, setSelectedShot] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const sync = () => { setActive(read()); top.current?.scrollIntoView(); };
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (selectedShot === null) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setSelectedShot(null);
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [selectedShot]);
  const x = active === null ? null : projects[active];
  const categories = [...new Set(projects.map((i) => i.category[1]))];
  const meta = (item: (typeof projects)[number]) => (
    <dl className="my-5 divide-y divide-ink/10 border-y border-ink/10 text-sm">
      {([[t("کارفرما", "Client"), item.client], [t("نقش", "Role"), item.role], [t("پلتفرم", "Platform"), item.platform]] as const).map(([k, v]) => v && (
        <div key={k} className="flex justify-between gap-4 py-2"><dt className="text-ink/60">{k}</dt><dd className="font-bold">{p(v)}</dd></div>
      ))}
    </dl>
  );
  const shot = (item: (typeof projects)[number]) => (
    <div className="flex items-center rounded-2xl p-6 md:p-10" style={{ background: `radial-gradient(circle at 60% 0%, ${item.color ?? "#334155"}, #0b0b12 120%)` }}>
      <Image src={item.image} alt={p(item.name)} width={640} height={400} unoptimized className="w-full rounded-lg shadow-2xl" />
    </div>
  );
  const gallery = (item: (typeof projects)[number]) => item.gallery && (
    <section className="space-y-4">
      <h3 className="text-xl font-bold">{t("گالری پروژه", "Project gallery")}</h3>
      <p className="text-sm text-ink/60">{t("روی هر تصویر کلیک کنید تا نسخه تمام‌صفحه را ببینید.", "Click any image to view the full-page capture.")}</p>
      <div className="grid gap-4 md:grid-cols-3">
        {item.gallery.map((image, i) => (
          <button key={image.src} onClick={() => setSelectedShot(i)} className="group overflow-hidden rounded-2xl border border-ink/10 bg-ink/[0.04] text-start">
            <Image src={image.thumbnail} alt={p(image.alt)} width={768} height={432} unoptimized className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105" />
            <span className="block px-4 py-3 text-sm font-bold">{p(image.alt)}</span>
          </button>
        ))}
      </div>
    </section>
  );
  const links = (item: (typeof projects)[number]) => (
    <>
      {item.demo && <a href={item.demo} target="_blank" rel="noreferrer" className="btn">{t("مشاهده سایت ↗", "Visit ↗")}</a>}
      {item.source && <a href={item.source} target="_blank" rel="noreferrer" className="btn">{t("کد منبع ↗", "Source ↗")}</a>}
    </>
  );

  return (
    <div ref={top}>
      {!x ? (
        <>
          <Head small={t("نمونه", "Case")} big={t("کارها", "Studies")} />
          <p className="-mt-6 mb-6 text-ink/60">{t("برای دیدن جزئیات، هر پروژه را باز کنید.", "Open a folder to see the full case study.")}</p>
          <div className="mb-10 flex flex-wrap gap-6 border-b border-ink/10">
            {["", ...categories].map((key) => {
              const list = projects.filter((i) => !key || i.category[1] === key);
              return (
                <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)} className={`-mb-px border-b-2 pb-2 ${filter === key ? "border-ink font-bold" : "border-transparent text-ink/50"}`}>
                  {key ? p(list[0].category) : t("همه", "All")}<sup className="ms-1">{list.length}</sup>
                </button>
              );
            })}
          </div>
          <div className="space-y-12">
            {projects.map((item, i) => (!filter || item.category[1] === filter) && (
              <article key={i}>
                <div className="flex w-fit min-w-44 items-center gap-3 rounded-t-2xl bg-ink/10 px-5 py-3">
                  <small className="rounded-md bg-paper px-2">{String(i + 1).padStart(2, "0")}</small><strong>{p(item.name)}</strong>
                </div>
                <div className="lift grid gap-3 rounded-3xl rounded-ss-none bg-ink/[0.06] p-3 md:grid-cols-[2fr_3fr]">
                  <div className="p-4">
                    <p className="text-xs text-ink/50">{p(item.category)}</p>
                    <h3 className="mt-2 text-2xl font-black leading-9">{p(item.summary)}</h3>
                    <p className="mt-2 text-sm text-ink/60">{p(item.details)}</p>
                    <div className="mt-4"><Tags items={item.tech} /></div>
                    {meta(item)}
                    <div className="flex flex-wrap gap-2">
                      <a href={`#projects/${i}`} className="btn !border-transparent bg-ink text-paper hover:!bg-ink/85">{t("مشاهده پروژه", "View case study")}</a>
                      {links(item)}
                    </div>
                  </div>
                  {shot(item)}
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <article className="space-y-8">
          <a href="#projects" className="btn"><ArrowUpLeft size={16} />{t("همه پروژه‌ها", "All projects")}</a>
          <Head small={p(x.category)} big={p(x.name)} />
          {shot(x)}
          {gallery(x)}
          <p className="text-2xl font-bold leading-10">{p(x.summary)}</p>
          <p className="text-ink/70">{p(x.details)}</p>
          {meta(x)}
          <Tags items={x.tech} />
          <div className="flex flex-wrap gap-3">{links(x)}<a href={`#projects/${(active! + 1) % projects.length}`} className="btn">{t("پروژه بعدی", "Next project")}</a></div>
          {mounted && selectedShot !== null && x.gallery && createPortal(
            <div className="fixed inset-0 z-[9999] h-[100dvh] w-screen bg-black/95 backdrop-blur-sm" role="dialog" aria-modal="true" onClick={() => setSelectedShot(null)}>
              <button onClick={() => setSelectedShot(null)} className="fixed end-4 top-4 z-10 grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label={t("بستن", "Close")}><X size={20} /></button>
              <div className="h-full w-full overflow-auto" onClick={(event) => event.stopPropagation()}>
                <FullScreenShot src={x.gallery[selectedShot].src} alt={p(x.gallery[selectedShot].alt)} />
              </div>
            </div>,
            document.body
          )}
        </article>
      )}
    </div>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => <h3 className="mb-3 mt-10 text-xs font-bold uppercase text-ink/50">{children}</h3>;
const logoOf = (name: string) => skills.flatMap((g) => g.items).find((i) => i.name === name)?.logo;

function About() {
  const { t, p } = useT();
  const facts = [
    [t("فعالیت", "Currently"), t("طراح و توسعه‌دهنده وب", "Web designer & developer")],
    [t("تحصیلات", "Degree"), t("مهندسی کامپیوتر", "Computer Engineering")],
    [t("زبان‌ها", "Languages"), t("فارسی، انگلیسی", "Persian, English")],
    [t("دوره‌های تخصصی", "Courses"), t("۶ دوره تاپ‌لرن", "6 at Toplearn")],
  ];
  return (
    <div className="grid items-start gap-8 md:grid-cols-[3fr_2fr]">
      <div>
        <p className="text-lg">{t("درباره من", "About")}</p>
        <h2 className="text-4xl font-black leading-snug text-ink/45 md:text-5xl md:leading-snug">{t("سلام، ابوالفضل‌ام", "Hello, I’m Abolfazl")}</h2>
        <p className="mt-4 text-2xl font-bold leading-10">{t("وب‌سایت‌هایی طراحی می‌کنم که ", "I build websites that make ")}<mark className="bg-blue-500/15 text-inherit">{t("کار کردن با آن‌ها ساده است.", "things feel simple.")}</mark></p>
        <p className="mt-4 text-ink/70">{t(personal.intro, personal.introEn)}</p>
        <Label>{t("تمرکز من", "What I focus on")}</Label>
        <ul className="space-y-3">
          {personal.about.map(([k, v]) => (
            <li key={k[1]} className="card lift flex gap-4 !p-5"><ArrowLeft size={18} className="mt-1 shrink-0 text-cobalt ltr:rotate-180" /><div><strong>{p(k)}</strong><p className="text-sm text-ink/70">{p(v)}</p></div></li>
          ))}
        </ul>
        <Label>{t("تکنولوژی‌های اصلی", "Core stack")}</Label>
        <ul dir="ltr" className="card flex flex-wrap justify-around gap-4 !p-4">
          {["JavaScript", "React.js", "Next.js", "Nuxt", "Node.js", "Docker"].map((n) => <li key={n} className="flex flex-col items-center gap-2 text-xs"><SkillLogo name={n} logo={logoOf(n)} />{n}</li>)}
        </ul>
        <Label>{t("مسیر یادگیری", "Learning path")}</Label>
        <ul className="space-y-3">
          {experience.map((e) => (
            <li key={e.title[1]} className="card lift flex gap-4 !p-5"><GraduationCap className="shrink-0" /><div><strong>{p(e.title)}</strong><p className="text-sm text-ink/60">{p(e.org)} · {p(e.period)}</p></div></li>
          ))}
        </ul>
      </div>
      <aside className="space-y-4">
        <div className="card"><p className="mb-3 text-sm text-ink/60">{t("ابزارهای روزانه", "Tools I use daily")}</p><Tags items={["VS Code", "Figma", "Git", "Docker", "Photoshop"]} /></div>
        <dl className="card grid grid-cols-2 gap-4">{facts.map(([k, v]) => <div key={k}><dt className="text-xs text-ink/50">{k}</dt><dd className="text-sm font-bold">{v}</dd></div>)}</dl>
        <div className="card space-y-4"><p className="text-sm">{t("برای ساخت سایت یا همکاری، خوشحال می‌شوم صحبت کنیم.", "Happy to talk about a website or working together.")}</p><a href="#contact" className="btn !border-transparent bg-ink text-paper hover:!bg-ink/85">{t("ارتباط با من", "Let’s connect")}</a></div>
      </aside>
    </div>
  );
}

function Skills() {
  const { t, p } = useT();
  return (
    <>
      <Head small={t("مهارت‌ها و", "Skills &")} big={t("تکنولوژی‌ها", "Technologies")} />
      {skills.map((group) => (
        <section key={group.title[1]} className="mb-10">
          <h3 className="mb-4 border-b border-ink/10 pb-2 font-bold">{p(group.title)}</h3>
          <ul dir="ltr" className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
            {group.items.map((item) => (
              <li key={item.name} className="hov group flex flex-col items-center gap-2 rounded-2xl p-3 text-center dark:hover:bg-white/[0.06]">
                <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"><SkillLogo name={item.name} logo={item.logo} /></span>
                <strong className="text-sm leading-5">{item.name}</strong>
                {item.level && <small className="text-ink/50">{item.level}%</small>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

function Experience() {
  const { t, p } = useT();
  const orgs = [...new Set(experience.map((e) => e.org[1]))].map((key) => experience.filter((e) => e.org[1] === key));
  const box = "card !p-5";
  return (
    <>
      <Head small={t("رزومه", "Resume")} big={t("تجربه‌ها", "Experience")} />
      <p className="mb-8 text-lg leading-8 text-ink/70">{t("طراح و توسعه‌دهنده وب با مدرک مهندسی کامپیوتر و دوره‌های تخصصی در فرانت‌اند، بک‌اند و دات‌نت.", "Web designer and developer with a Computer Engineering degree and specialist courses in front-end, back-end and .NET.")}</p>
      <div className="border-t border-ink/10">
        {orgs.map((list, i) => (
          <details key={list[0].org[1]} open={i === 0} className="group border-b border-ink/10">
            <summary className="hov grid cursor-pointer list-none items-center gap-2 rounded-xl px-2 py-5 md:grid-cols-[1fr_1fr_auto_auto] md:gap-6">
              <strong className="text-xl">{p(list[0].org)}</strong>
              <span>{list.length > 1 ? t("دانشجوی دوره‌های تخصصی", "Specialist courses") : p(list[0].title)}</span>
              <small className="text-ink/60">{list.length > 1 ? t("۶ دوره سه‌ماهه", "6 × 3 months") : p(list[0].period)}</small>
              <ChevronDown size={18} className="transition-transform group-open:rotate-180" />
            </summary>
            <ul className="list-disc space-y-2 pb-6 ps-6 marker:text-cobalt">
              {list.map((e) => <li key={e.title[1]}>{list.length > 1 && <strong>{p(e.title)}: </strong>}{p(e.detail)}</li>)}
            </ul>
          </details>
        ))}
      </div>
      <div className="mt-10 grid items-start gap-5 md:grid-cols-[3fr_2fr]">
        <div className={`${box} space-y-6`}>
          {skills.slice(0, 5).map((g) => <div key={g.title[1]}><h3 className="mb-3 font-bold">{p(g.title)}</h3><Tags items={g.items.map((i) => i.name)} /></div>)}
        </div>
        <div className="space-y-4">
          <div className={box}><small className="text-ink/60">{t("تحصیلات", "Education")}</small><p className="mt-2 font-bold">{p(experience[0].title)}</p><p className="text-sm text-ink/60">{p(experience[0].org)}</p></div>
          <div className={box}><small className="text-ink/60">{t("زبان‌ها", "Languages")}</small>
            <p className="mt-2 flex justify-between"><span>{t("فارسی", "Persian")}</span><small>{t("زبان مادری", "Native")}</small></p>
            <p className="flex justify-between"><span>{t("انگلیسی", "English")}</span><small>90%</small></p>
          </div>
        </div>
      </div>
    </>
  );
}

function Toolbox() {
  const { t } = useT();
  return (
    <>
      <Head small={t("جعبه", "My")} big={t("ابزار", "Toolbox")} />
      {toolbox.map(([fa, en, value]) => <div key={en} className={`${row} flex justify-between gap-4 border-b border-ink/10`}><strong>{t(fa, en)}</strong><span dir="ltr">{value}</span></div>)}
    </>
  );
}

export const titles: Record<string, string> = { projects: "~/work", skills: "skills.ts", about: "about — abolfazl.md", experience: "resume", toolbox: "toolbox", contact: "contact" };
export const panels: Record<string, () => React.JSX.Element> = { projects: Projects, skills: Skills, about: About, experience: Experience, toolbox: Toolbox, contact: Contact };
export const folders = [
  { id: "projects", title: "پروژه‌ها", file: "projects.ts", Icon: Folder },
  { id: "skills", title: "مهارت‌ها", file: "skills.ts", Icon: Code2 },
  { id: "toolbox", title: "ابزارها", file: "toolbox", Icon: Wrench },
  { id: "about", title: "درباره من", file: "about.md", Icon: User },
  { id: "experience", title: "تجربه‌ها", file: "resume", Icon: Briefcase },
  { id: "contact", title: "تماس", file: "contact", Icon: Mail },
];
