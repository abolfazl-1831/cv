import { contactSchema } from "@/lib/schema";

export async function POST(req: Request) {
  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid" }, { status: 400 });
  const { RESEND_API_KEY: key, CONTACT_TO: to, CONTACT_FROM: from } = process.env;
  if (!key || !to || !from) return Response.json({ error: "not configured" }, { status: 503 });

  const { name, email, subject, message, phone } = parsed.data;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, reply_to: email, subject, text: `${name} <${email}>${phone ? `\n${phone}` : ""}\n\n${message}` }),
  });
  return Response.json({ ok: res.ok }, { status: res.ok ? 200 : 502 });
}
