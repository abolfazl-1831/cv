import { z } from "zod";
export const contactSchema = z.object({
  name: z.string().trim().min(2, "نام خود را کامل بنویسید.|Enter your full name.").max(80),
  email: z.string().trim().email("ایمیل معتبر وارد کنید.|Enter a valid email."),
  subject: z.string().trim().min(3, "موضوع حداقل ۳ حرف باشد.|Subject needs 3+ characters.").max(120),
  phone: z.string().trim().max(20).optional(),
  message: z.string().trim().min(10, "پیام حداقل ۱۰ حرف باشد.|Message needs 10+ characters.").max(3000),
});
export type ContactData = z.infer<typeof contactSchema>;
