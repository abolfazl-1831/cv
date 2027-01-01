"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Copy, Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { contactSchema, type ContactData } from "@/lib/schema";
import { useT } from "@/lib/i18n";
import { email, phone, social } from "@/data/social";

const fields = [
  ["name", "نام و نام خانوادگی", "Full name", "text"], ["email", "ایمیل", "Email", "email"],
  ["subject", "موضوع", "Subject", "text"], ["phone", "شماره تماس (اختیاری)", "Phone (optional)", "tel"],
  ["message", "پیام", "Message", "text"],
] as const;
const icons: Record<string, typeof Mail> = { Email: Mail, Telegram: Send, LinkedIn: Linkedin, GitHub: Github };
const tile = "grid size-11 shrink-0 place-items-center rounded-xl border border-ink/10 bg-paper shadow-sm";

export default function Contact() {
  const { t } = useT();
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState("");
  const [time, setTime] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactData>({ resolver: zodResolver(contactSchema) });

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Tehran", hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);

  const send = handleSubmit(async (data) => {
    setStatus("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  });

  const copy = (key: string, text: string) => navigator.clipboard.writeText(text).then(() => setCopied(key), () => setCopied("failed"));
  const channels = [
    { label: "Email", url: `mailto:${email}`, value: email, text: email },
    ...social.map((s) => ({ ...s, value: s.url.replace("https://", ""), text: s.url })),
  ];

  return (
    <div className="space-y-10">
      <div className="grid items-start gap-8 md:grid-cols-[3fr_2fr]">
        <div>
          <span className="reference-chip bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">{t("آماده همکاری", "Available for new opportunities")}</span>
          <p className="mt-5 text-xl">{t("می‌خواهید سایت بسازید؟", "Need a website?")}</p>
          <h2 className="text-4xl font-black leading-snug md:text-5xl md:leading-snug">{t("بیایید یک چیز", "Ready to build something")} <span className="text-ink/45">{t("عالی بسازیم؟", "great together?")}</span></h2>
          <p className="mt-3 text-ink/70">{t("هر راهی برایتان راحت‌تر است پیام بدهید.", "Pick whichever channel suits you.")}</p>
          <ul className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
            {channels.map((c) => {
              const Icon = icons[c.label] ?? Mail;
              return (
                <li key={c.label} className="hov flex items-center gap-3 rounded-xl py-4">
                  <span className={tile}><Icon size={18} /></span>
                  <a href={c.url} target="_blank" rel="noreferrer" dir="ltr" className="min-w-0 flex-1 break-all text-start"><small className="block uppercase text-ink/50">{c.label}</small>{c.value} ↗</a>
                  <button type="button" onClick={() => copy(c.label, c.text)} className="btn !px-3"><Copy size={15} />{copied === c.label ? t("کپی شد", "Copied") : t("کپی", "Copy")}</button>
                </li>
              );
            })}
          </ul>
          <p role="status">{copied === "failed" && t("کپی نشد", "Copy failed")}</p>
        </div>
        <aside className="dots card space-y-5 text-center">
          <p dir="ltr" className="mx-auto grid size-32 place-items-center rounded-[28px] bg-ink font-display text-6xl text-paper shadow-xl">AA</p>
          <p className="text-xs uppercase text-ink/50">Abolfazl Asli Beygi</p>
          <div className="rounded-2xl border border-ink/10 bg-paper p-4 text-start">
            <small className="text-ink/50">{t("ساعت محلی · ایران", "Local time · Iran")}</small>
            <p className="text-3xl font-black">{time}</p>
            {phone && <a href={`tel:${phone}`} className="btn mt-3 w-full"><Phone size={16} /><span dir="ltr">{phone}</span></a>}
          </div>
        </aside>
      </div>
      <form onSubmit={send} noValidate className="card">
        <h3 className="font-bold">{t("درخواست همکاری", "Send me a proposal")}</h3>
        <p className="mb-5 text-sm text-ink/60">{t("چند خط درباره پروژه‌تان بنویسید.", "Leave a few lines about your project.")}</p>
        <div className="grid gap-4 md:grid-cols-2">
          {fields.map(([key, fa, en, type]) => (
            <label key={key} className={`block text-sm font-bold ${key === "message" ? "md:col-span-2" : ""}`}>
              {t(fa, en)}
              {key === "message"
                ? <textarea rows={6} className="field font-normal" aria-invalid={!!errors[key]} {...register(key)} />
                : <input type={type} dir={type === "text" ? "auto" : "ltr"} className="field font-normal" aria-invalid={!!errors[key]} {...register(key)} />}
              {errors[key] && <span role="alert" className="text-red-600">{t(...((errors[key]!.message ?? "|").split("|") as [string, string]))}</span>}
            </label>
          ))}
        </div>
        <button disabled={isSubmitting} className="btn mt-5 !rounded-full !border-transparent bg-ink text-paper hover:!bg-ink/85 disabled:opacity-50"><Send size={16} />{isSubmitting ? t("در حال ارسال…", "Sending…") : t("ارسال پیام", "Send message")}</button>
        <p role="status">{status === "sent" ? t("پیام ارسال شد.", "Message sent.") : status && t(`ارسال نشد. به ${email} ایمیل بزنید.`, `Not sent. Email ${email} instead.`)}</p>
      </form>
    </div>
  );
}
