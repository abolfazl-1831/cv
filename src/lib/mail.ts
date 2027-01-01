import nodemailer from "nodemailer";

const gmailUser = process.env.GMAIL_USER ?? "abolfazl21756@gmail.com";
const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

export function createMailTransport() {
  if (!gmailAppPassword) throw new Error("GMAIL_APP_PASSWORD is not configured");

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });
}

export async function sendContactEmail({
  name,
  email,
  subject,
  message,
  phone,
}: {
  name: string;
  email: string;
  subject: string;
  message: string;
  phone?: string;
}) {
  const transporter = createMailTransport();

  await transporter.sendMail({
    from: `"Portfolio Contact" <${gmailUser}>`,
    to: "abolfazl.asli1831@gmail.com",
    replyTo: email,
    subject: `پیام جدید فرم تماس: ${subject}`,
    text: `نام: ${name}\nایمیل: ${email}${phone ? `\nتلفن: ${phone}` : ""}\nموضوع: ${subject}\n\n${message}`,
  });
}
