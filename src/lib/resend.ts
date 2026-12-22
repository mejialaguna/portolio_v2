'use server';

import { Resend } from 'resend';

import { contactFormSchema, type TContactForm } from './validations';

export async function sendEmail(formData: TContactForm) {
  const parsed = contactFormSchema.safeParse(formData);
  const { RESEND_KEY, EMAIL_KEY, RESEND_EMAIL } = process.env;
  if (!parsed.success || !RESEND_KEY || !EMAIL_KEY || !RESEND_EMAIL) {
    return { sent: false };
  }

  const { name, email, subject, message } = parsed.data;
  const resend = new Resend(RESEND_KEY);
  const { data, error } = await resend.emails.send({
    to: EMAIL_KEY,
    from: RESEND_EMAIL,
    replyTo: email,
    subject,
    text: `Sender: ${name} (${email})\n\n${message}`,
  });
  return { sent: Boolean(data?.id && !error) };
}
