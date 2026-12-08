'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  contactFormSchema,
  formMessages,
  type ContactFormValues,
} from '@/lib/validation';
import { openWhatsAppEnquiry, prepareContactEnquiry, type PreparedEnquiry } from '@/lib/enquiry';
import { trackContactSubmissionSuccess } from '@/lib/analytics';
import { Button } from '@/components/ui/Button';
import { FormField, inputBaseClasses } from './FormField';
import { EnquiryPreview } from './EnquiryPreview';

export function ContactForm() {
  const [prepared, setPrepared] = useState<PreparedEnquiry | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      consent: false,
    },
  });

  function onSubmit(values: ContactFormValues) {
    const enquiry = prepareContactEnquiry(values);
    setPrepared(enquiry);
    trackContactSubmissionSuccess(values.subject ? 'custom_subject' : 'general');
    openWhatsAppEnquiry(enquiry.whatsappHref);
  }

  if (prepared) {
    return <EnquiryPreview enquiry={prepared} onEdit={() => setPrepared(null)} />;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6 rounded-[var(--radius-xl)] border border-[var(--border-default)] bg-white p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="contact-name" label="Full Name" required error={errors.name?.message}>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={inputBaseClasses}
            placeholder="Your full name"
            {...register('name')}
          />
        </FormField>

        <FormField
          id="contact-company"
          label="Company / Organisation"
          optional
          error={errors.company?.message}
        >
          <input
            id="contact-company"
            type="text"
            autoComplete="organization"
            className={inputBaseClasses}
            placeholder="Brand or company name"
            {...register('company')}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="contact-email" label="Email Address" required error={errors.email?.message}>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={inputBaseClasses}
            placeholder="name@company.com"
            {...register('email')}
          />
        </FormField>

        <FormField id="contact-phone" label="Phone Number" required error={errors.phone?.message}>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            className={inputBaseClasses}
            placeholder="+91 98765 43210"
            {...register('phone')}
          />
        </FormField>
      </div>

      <FormField id="contact-subject" label="Subject" required error={errors.subject?.message}>
        <input
          id="contact-subject"
          type="text"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          className={inputBaseClasses}
          placeholder="How can we support your campaign?"
          {...register('subject')}
        />
      </FormField>

      <FormField id="contact-message" label="Message" required error={errors.message?.message}>
        <textarea
          id="contact-message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={inputBaseClasses}
          placeholder="Share your requirements, preferred location, or questions."
          {...register('message')}
        />
      </FormField>

      <div className="space-y-1.5">
        <label className="flex items-start gap-3 text-sm text-[#2F3D36]">
          <input
            id="contact-consent"
            type="checkbox"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
            className="mt-1 h-4 w-4 shrink-0 rounded border-[var(--border-default)] accent-[var(--brand-primary)]"
            {...register('consent')}
          />
          <span>
            {formMessages.consentLabel}{' '}
            <Link href="/privacy-policy" className="font-medium text-[var(--brand-primary)] underline">
              Privacy Policy
            </Link>
          </span>
        </label>
        {errors.consent ? (
          <p id="contact-consent-error" role="alert" className="text-xs font-medium text-[#8B2626]">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      <div className="pt-2">
        <Button type="submit" variant="primary">
          Send via WhatsApp
        </Button>
      </div>
    </form>
  );
}
