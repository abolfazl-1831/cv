import { ArrowDown } from "lucide-react";
import { personal } from "@/data/personal";

export default function Hero() {
  return (
    <header className="mx-auto flex min-h-[92svh] max-w-6xl flex-col justify-center gap-8 px-5 py-16">
      {personal.available && (
        <p className="flex items-center gap-2" dir="ltr"><span className="size-2.5 rounded-full bg-emerald-600" />Available for new opportunities</p>
      )}
      <p className="text-5xl font-black leading-tight text-cobalt md:text-8xl md:leading-tight">{personal.name}</p>
      <div className="grid items-end gap-10 md:grid-cols-[3fr_2fr]">
        <div>
          <h1 className="text-2xl font-bold leading-relaxed md:text-3xl">{personal.headline}</h1>
          <p className="mt-4 max-w-xl">{personal.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#desk" className="btn bg-ink text-paper hover:bg-cobalt">فضای کارم را ببینید</a>
            <a href="#contact" className="btn hover:bg-desk">با هم همکاری کنیم</a>
          </div>
        </div>
        <pre dir="ltr" className="overflow-x-auto border-l-4 border-tab bg-ink p-5 text-sm leading-7 text-paper">{`// about-me.md
const developer = {
  name: "${personal.nameEn}",
  role: "Web Developer",
  interests: ["React", "JavaScript", "Web Apps"],
};`}</pre>
      </div>
      <a href="#desk" aria-label="رفتن به میز کار" className="self-center p-3"><ArrowDown /></a>
    </header>
  );
}
