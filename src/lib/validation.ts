import { z } from 'zod';

export const formMessages = {
  required: 'Please complete this field.',
  email: 'Enter a valid email address.',
  phone: 'Enter a valid contact number, including country code where applicable.',
  consentLabel:
    'I have read the Privacy Policy and agree to share these details with Shre Dhruti Agency for this enquiry.',
  consentRequired: 'Please confirm your consent before preparing your enquiry.',
  reviewNotice:
    'Your message is ready on WhatsApp. Click "Send on WhatsApp" below if WhatsApp did not open automatically, or copy the message.',
  copySuccess: 'Message copied.',
  copyFailure: 'Unable to copy automatically. Select and copy the message below.',
} as const;

const requiredText = z.string().trim().min(1, formMessages.required);
const emailField = z
  .string()
  .trim()
  .min(1, formMessages.required)
  .email(formMessages.email);
const phoneField = z
  .string()
  .trim()
  .min(1, formMessages.required)
  .regex(/^\+?[\d\s\-()]{7,20}$/, formMessages.phone);
const consentField = z.boolean().refine((val) => val === true, {
  message: formMessages.consentRequired,
});

export const contactFormSchema = z.object({
  name: requiredText,
  company: z.string().trim().optional(),
  email: emailField,
  phone: phoneField,
  subject: requiredText,
  message: requiredText,
  consent: consentField,
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const quoteFormSchema = z.object({
  name: requiredText,
  company: requiredText,
  email: emailField,
  phone: phoneField,
  service: requiredText,
  campaignType: requiredText,
  location: requiredText,
  dates: z.string().trim().optional(),
  headcount: z.string().trim().optional(),
  budget: z.string().trim().optional(),
  description: requiredText,
  preferredContact: z.enum(['WhatsApp', 'Phone', 'Email']),
  consent: consentField,
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export const recruitmentFormSchema = z.object({
  name: requiredText,
  email: emailField,
  phone: phoneField,
  city: requiredText,
  role: requiredText,
  experience: requiredText,
  availability: requiredText,
  languages: requiredText,
  notes: z.string().trim().optional(),
  consent: consentField,
});

export type RecruitmentFormValues = z.infer<typeof recruitmentFormSchema>;
