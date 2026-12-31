"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, type ContactData } from "@/lib/schema";
import { useT } from "@/lib/i18n";
import { email, social } from "@/data/social";

const fields = [["name", "نام و نام خانوادگی", "Full name"], ["email", "ایمیل", "Email"], ["subject", "موضوع", "Subject"], ["message", "پیام", "Message"]] as const;

export default function Contact() {
  const { t } = useT();
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState("");
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactData>({ resolver: zodResolver(contactSchema) });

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

  const copy = (text: string) => navigator.clipboard.writeText(text).then(() => setCopied("ok"), () => setCopied("failed"));

  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div className="space-y-5">
        <h2 className="text-4xl font-black leading-snug md:text-5xl md:leading-snug">{t("ایده‌ای برای", "Have an idea")} <span className="text-ink/45">{t("ساختن داریم؟", "to build?")}</span></h2>
        <p>{t("اگر به دنبال توسعه یک وب‌سایت، اپلیکیشن یا یک تجربه دیجیتال متفاوت هستید، خوشحال می‌شوم با هم صحبت کنیم.", "Looking for a website, app or a different kind of digital experience? Let’s talk.")}</p>
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {[{ label: "Email", url: `mailto:${email}`, value: email }, ...social.map((s) => ({ ...s, value: s.url.replace("https://", "") }))].map((c) => (
            <li key={c.label} className="flex items-center justify-between gap-3 hov rounded-xl px-4 py-4">
              <a href={c.url} target="_blank" rel="noreferrer" dir="ltr" className="min-w-0 break-all"><small className="block text-ink/50">{c.label}</small>{c.value}</a>
              <button type="button" onClick={() => copy(c.label === "Email" ? email : c.url)} className="btn">{t("کپی", "Copy")}</button>
            </li>
          ))}
        </ul>
        <p role="status">{copied === "ok" ? t("کپی شد", "Copied") : copied && t("کپی نشد", "Copy failed")}</p>
      </div>
      <form onSubmit={send} noValidate className="card h-fit space-y-4">
        {fields.map(([key, fa, en]) => (
          <label key={key} className="block">
            {t(fa, en)}
            {key === "message"
              ? <textarea rows={5} className="field" aria-invalid={!!errors[key]} {...register(key)} />
              : <input type={key === "email" ? "email" : "text"} dir={key === "email" ? "ltr" : "auto"} className="field" aria-invalid={!!errors[key]} {...register(key)} />}
            {errors[key] && <span role="alert" className="text-sm text-red-700">{t(...(errors[key]!.message!.split("|") as [string, string]))}</span>}
          </label>
        ))}
        <button disabled={isSubmitting} className="btn bg-ink text-paper disabled:opacity-50">{isSubmitting ? t("در حال ارسال…", "Sending…") : t("ارسال پیام", "Send message")}</button>
        <p role="status">{status === "sent" ? t("پیام ارسال شد.", "Message sent.") : status && t(`ارسال نشد. به ${email} ایمیل بزنید.`, `Not sent. Email ${email} instead.`)}</p>
      </form>
    </div>
  );
}
