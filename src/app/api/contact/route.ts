import { contactSchema } from "@/lib/schema";
import { sendContactEmail } from "@/lib/mail";

export async function POST(req: Request) {
  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return Response.json({ error: "invalid" }, { status: 400 });

  try {
    await sendContactEmail(parsed.data);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact email failed:", error);
    return Response.json({ error: "email failed" }, { status: 502 });
  }
}
