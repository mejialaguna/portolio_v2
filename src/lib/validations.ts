import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, 'Enter your name.').max(100),
  email: z.string().trim().email('Enter a valid email address.').max(254),
  subject: z.string().trim().min(1, 'Enter a subject.').max(100),
  message: z.string().trim().min(1, 'Enter a message.').max(1000),
});

export type TContactForm = z.infer<typeof contactFormSchema>;
