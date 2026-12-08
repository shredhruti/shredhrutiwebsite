import { siteConfig } from '@/config/site';
import type { ContactFormValues, QuoteFormValues, RecruitmentFormValues } from './validation';

export interface PreparedEnquiry {
  subject: string;
  body: string;
  whatsappHref: string;
}

function buildWhatsAppHref(subject: string, body: string): string {
  const fullText = `*${subject}*\n\n${body}`;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(fullText)}`;
}

export function openWhatsAppEnquiry(whatsappHref: string): void {
  if (typeof window !== 'undefined') {
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  }
}

export function prepareContactEnquiry(values: ContactFormValues): PreparedEnquiry {
  const subject = `[Website Contact] ${values.subject} — ${values.name}`;
  const lines = [
    'Dear Shre Dhruti Agency,',
    '',
    'I would like to connect regarding the following enquiry:',
    '',
    `Name: ${values.name}`,
    values.company ? `Company / Organisation: ${values.company}` : null,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Subject: ${values.subject}`,
    '',
    'Message:',
    values.message,
    '',
    '---',
    'Prepared via the Shre Dhruti Agency website contact form.',
  ].filter((line): line is string => line !== null);

  const body = lines.join('\n');
  return {
    subject,
    body,
    whatsappHref: buildWhatsAppHref(subject, body),
  };
}

export function prepareQuoteEnquiry(values: QuoteFormValues): PreparedEnquiry {
  const subject = `[Quote Enquiry] ${values.service} — ${values.company}`;
  const lines = [
    'Dear Shre Dhruti Agency,',
    '',
    'Please find our campaign and staffing requirements below for a quotation discussion:',
    '',
    `Contact Name: ${values.name}`,
    `Company / Brand: ${values.company}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Preferred Contact Method: ${values.preferredContact}`,
    '',
    `Service Required: ${values.service}`,
    `Campaign Type / Format: ${values.campaignType}`,
    `Proposed Location(s): ${values.location}`,
    values.dates ? `Estimated Dates / Timeline: ${values.dates}` : null,
    values.headcount ? `Estimated Personnel Count: ${values.headcount}` : null,
    values.budget ? `Indicative Budget Range: ${values.budget}` : null,
    '',
    'Campaign Brief & Requirements:',
    values.description,
    '',
    '---',
    'Prepared via the Shre Dhruti Agency Request a Quote page.',
  ].filter((line): line is string => line !== null);

  const body = lines.join('\n');
  return {
    subject,
    body,
    whatsappHref: buildWhatsAppHref(subject, body),
  };
}

export function prepareRecruitmentEnquiry(values: RecruitmentFormValues): PreparedEnquiry {
  const subject = `[Team Interest] ${values.role} — ${values.name} (${values.city})`;
  const lines = [
    'Dear Shre Dhruti Agency,',
    '',
    'I would like to express my interest in promotional staffing and event opportunities:',
    '',
    `Full Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `City / Location: ${values.city}`,
    `Preferred Role: ${values.role}`,
    `Relevant Experience: ${values.experience}`,
    `Availability: ${values.availability}`,
    `Languages Spoken: ${values.languages}`,
    values.notes ? `\nAdditional Notes:\n${values.notes}` : null,
    '',
    '---',
    'Prepared via the Shre Dhruti Agency Join Our Team page.',
  ].filter((line): line is string => line !== null);

  const body = lines.join('\n');
  return {
    subject,
    body,
    whatsappHref: buildWhatsAppHref(subject, body),
  };
}
