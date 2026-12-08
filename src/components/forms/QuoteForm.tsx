'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { servicesData } from '@/data/services';
import {
  formMessages,
  quoteFormSchema,
  type QuoteFormValues,
} from '@/lib/validation';
import { openWhatsAppEnquiry, prepareQuoteEnquiry, type PreparedEnquiry } from '@/lib/enquiry';
import { trackQuoteSubmissionSuccess } from '@/lib/analytics';
import { Button } from '@/components/ui/Button';
import { FormField, inputBaseClasses } from './FormField';
import { EnquiryPreview } from './EnquiryPreview';

export function QuoteForm() {
  const [prepared, setPrepared] = useState<PreparedEnquiry | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      name: '',
      company: '',
      email: '',
      phone: '',
      service: '',
      campaignType: '',
      location: '',
      dates: '',
      headcount: '',
      budget: '',
      description: '',
      preferredContact: 'WhatsApp',
      consent: false,
    },
  });

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('service');
    if (!param) return;
    const matched = servicesData.find(
      (s) => s.title.toLowerCase() === param.toLowerCase() || s.slug === param
    );
    if (matched) {
      setValue('service', matched.title);
    }
  }, [setValue]);

  function onSubmit(values: QuoteFormValues) {
    const enquiry = prepareQuoteEnquiry(values);
    setPrepared(enquiry);
    trackQuoteSubmissionSuccess(values.service || undefined);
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
        <FormField id="quote-name" label="Contact Name" required error={errors.name?.message}>
          <input
            id="quote-name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'quote-name-error' : undefined}
            className={inputBaseClasses}
            placeholder="Your full name"
            {...register('name')}
          />
        </FormField>

        <FormField
          id="quote-company"
          label="Company / Brand Name"
          required
          error={errors.company?.message}
        >
          <input
            id="quote-company"
            type="text"
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? 'quote-company-error' : undefined}
            className={inputBaseClasses}
            placeholder="Brand or organisation"
            {...register('company')}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="quote-email" label="Email Address" required error={errors.email?.message}>
          <input
            id="quote-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'quote-email-error' : undefined}
            className={inputBaseClasses}
            placeholder="name@company.com"
            {...register('email')}
          />
        </FormField>

        <FormField id="quote-phone" label="Phone Number" required error={errors.phone?.message}>
          <input
            id="quote-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
            className={inputBaseClasses}
            placeholder="+91 98765 43210"
            {...register('phone')}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="quote-service"
          label="Primary Service Required"
          required
          error={errors.service?.message}
        >
          <select
            id="quote-service"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'quote-service-error' : undefined}
            className={inputBaseClasses}
            {...register('service')}
          >
            <option value="">Select a service</option>
            {servicesData.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="quote-type"
          label="Campaign Type / Format"
          required
          error={errors.campaignType?.message}
        >
          <input
            id="quote-type"
            type="text"
            aria-invalid={Boolean(errors.campaignType)}
            aria-describedby={errors.campaignType ? 'quote-type-error' : undefined}
            className={inputBaseClasses}
            placeholder="e.g. Mall sampling, gated-community outreach"
            {...register('campaignType')}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="quote-location"
          label="Proposed Location(s)"
          required
          error={errors.location?.message}
        >
          <input
            id="quote-location"
            type="text"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? 'quote-location-error' : undefined}
            className={inputBaseClasses}
            placeholder="City, venue, or neighbourhood"
            {...register('location')}
          />
        </FormField>

        <FormField id="quote-dates" label="Target Dates / Timeline" optional>
          <input
            id="quote-dates"
            type="text"
            className={inputBaseClasses}
            placeholder="e.g. Next month, 3-day weekend"
            {...register('dates')}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <FormField id="quote-headcount" label="Estimated Headcount" optional>
          <input
            id="quote-headcount"
            type="text"
            className={inputBaseClasses}
            placeholder="e.g. 6 promoters"
            {...register('headcount')}
          />
        </FormField>

        <FormField id="quote-budget" label="Indicative Budget" optional>
          <input
            id="quote-budget"
            type="text"
            className={inputBaseClasses}
            placeholder="If defined"
            {...register('budget')}
          />
        </FormField>

        <FormField id="quote-preferred" label="Preferred Contact" required>
          <select id="quote-preferred" className={inputBaseClasses} {...register('preferredContact')}>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Phone">Phone</option>
            <option value="Email">Email</option>
          </select>
        </FormField>
      </div>

      <FormField
        id="quote-description"
        label="Campaign Brief & Requirements"
        required
        error={errors.description?.message}
      >
        <textarea
          id="quote-description"
          rows={5}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'quote-description-error' : undefined}
          className={inputBaseClasses}
          placeholder="Tell us about your audience, objectives, and staffing expectations."
          {...register('description')}
        />
      </FormField>

      <div className="space-y-1.5">
        <label className="flex items-start gap-3 text-sm text-[#2F3D36]">
          <input
            id="quote-consent"
            type="checkbox"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'quote-consent-error' : undefined}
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
          <p id="quote-consent-error" role="alert" className="text-xs font-medium text-[#8B2626]">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      <div className="pt-2">
        <Button type="submit" variant="primary">
          Send Quote via WhatsApp
        </Button>
      </div>
    </form>
  );
}
