"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Briefcase, Code2, Folder, Mail, User, Wrench } from "lucide-react";
import { useT } from "@/lib/i18n";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { skills, toolbox } from "@/data/skills";
import { experience } from "@/data/experience";
import Contact from "./Contact";

const row = "hov rounded-2xl px-5 py-5";
const Head = ({ small, big }: { small: string; big: string }) => (
  <header className="mb-10"><p className="text-lg">{small}</p><h2 className="text-4xl font-black leading-tight text-ink/45 md:text-6xl md:leading-tight">{big}</h2></header>
);
const Tags = ({ items }: { items: string[] }) => (
  <ul dir="ltr" className="flex flex-wrap gap-2">{items.map((i) => <li key={i} className="rounded-full border border-ink/10 bg-paper px-4 py-1.5 text-sm shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">{i}</li>)}</ul>
);

function Projects() {
  const { t, p } = useT();
  const read = () => { const n = location.hash.split("/")[1]; return n !== undefined && projects[+n] ? +n : null; };
  const [active, setActive] = useState<number | null>(read);
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const sync = () => { setActive(read()); top.current?.scrollIntoView(); };
    addEventListener("hashchange", sync);
    return () => removeEventListener("hashchange", sync);
  }, []);
  const x = active === null ? null : projects[active];

  return (
    <div ref={top}>
      {!x ? (
        <>
          <Head small={t("نمونه", "Case")} big={t("کارها", "Studies")} />
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8">
            {projects.map((item, i) => (
              <li key={i}>
                <a href={`#projects/${i}`} className="hov group flex flex-col items-center gap-3 rounded-2xl p-5 text-center">
                  <span className="relative mt-3 block aspect-[4/3] w-full max-w-40 rounded-xl rounded-ss-none bg-ink/25 transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-105">
                    <span className="absolute -top-2.5 start-0 h-4 w-2/5 rounded-t-lg bg-ink/25" />
                    <span className="absolute inset-x-0 bottom-0 h-[86%] rounded-xl border-t border-white/40 bg-ink/10 shadow-lg" />
                  </span>
                  <strong>{p(item.name)}</strong>
                  <small className="text-ink/50">{p(item.category)}</small>
                </a>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <article className="space-y-8">
          <a href="#projects" className="btn">{t("→ همه پروژه‌ها", "← All projects")}</a>
          <Head small={p(x.category)} big={p(x.name)} />
          <Image src={x.image} alt={p(x.name)} width={640} height={400} className="w-full rounded-[20px] border border-ink/10 shadow-xl" />
          <p className="text-2xl font-bold leading-10">{p(x.summary)}</p>
          <div className="grid gap-5 md:grid-cols-[2fr_1fr]">
            <section className="card"><h3 className="mb-3 font-bold">{t("درباره پروژه", "About the project")}</h3><p className="text-ink/70">{p(x.details)}</p></section>
            <section className="card"><h3 className="mb-3 font-bold">{t("تکنولوژی‌ها", "Tech stack")}</h3><Tags items={x.tech} /></section>
          </div>
          <div className="flex flex-wrap gap-3">
            {x.demo && <a href={x.demo} target="_blank" rel="noreferrer" className="btn">{t("دمو", "Live demo")}</a>}
            {x.source && <a href={x.source} target="_blank" rel="noreferrer" className="btn">{t("کد منبع", "Source")}</a>}
            <a href={`#projects/${(active! + 1) % projects.length}`} className="btn">{t("پروژه بعدی", "Next project")}</a>
          </div>
        </article>
      )}
    </div>
  );
}

function About() {
  const { t, p } = useT();
  return (
    <>
      <Head small={t("درباره من", "About")} big={t("سلام، ابوالفضل‌ام", "Hello, I’m Abolfazl")} />
      <p className="mb-6 max-w-2xl text-xl font-bold leading-9">{t(personal.intro, personal.introEn)}</p>
      <div className="grid gap-3 md:grid-cols-2">
        {personal.about.map(([k, v]) => <div key={k[1]} className="card lift"><h3 className="font-bold">{p(k)}</h3><p className="text-ink/70">{p(v)}</p></div>)}
      </div>
    </>
  );
}

function Skills() {
  const { t } = useT();
  return (
    <>
      <Head small={t("مهارت‌ها و", "Skills &")} big={t("تکنولوژی‌ها", "Technologies")} />
      {Object.entries(skills).map(([group, items]) => (
        <div key={group} className={`${row} grid gap-3 md:grid-cols-[13rem_1fr]`}>
          <h3 dir="ltr" className="font-bold">{group}</h3>
          <Tags items={items.map((s) => (s.level ? `${s.name} (${s.level})` : s.name))} />
        </div>
      ))}
    </>
  );
}

function Experience() {
  const { t, p } = useT();
  return (
    <>
      <Head small={t("رزومه", "Resume")} big={t("تجربه‌ها", "Experience")} />
      {experience.map((e, i) => (
        <details key={i} open={i === 0} className={`${row} border-b border-ink/10`}>
          <summary className="flex cursor-pointer flex-wrap justify-between gap-2"><strong className="text-xl">{p(e.company)}</strong><span>{p(e.position)}</span><small>{p(e.period)}</small></summary>
          <p className="mt-4">{p(e.description)}</p>
          <ul className="my-3 list-inside list-disc marker:text-cobalt">{e.responsibilities.map((r) => <li key={r[1]}>{p(r)}</li>)}</ul>
          <Tags items={e.tech} />
        </details>
      ))}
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

export const titles: Record<string, string> = { projects: "~/work", skills: "skills.ts", about: "about.md", experience: "resume", toolbox: "toolbox", contact: "contact" };
export const panels: Record<string, () => React.JSX.Element> = { projects: Projects, skills: Skills, about: About, experience: Experience, toolbox: Toolbox, contact: Contact };
export const folders = [
  { id: "projects", title: "پروژه‌ها", file: "projects.ts", Icon: Folder },
  { id: "skills", title: "مهارت‌ها", file: "skills.ts", Icon: Code2 },
  { id: "toolbox", title: "ابزارها", file: "toolbox", Icon: Wrench },
  { id: "about", title: "درباره من", file: "about.md", Icon: User },
  { id: "experience", title: "تجربه‌ها", file: "resume", Icon: Briefcase },
  { id: "contact", title: "تماس", file: "contact", Icon: Mail },
];
