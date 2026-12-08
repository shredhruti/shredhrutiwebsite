'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  formMessages,
  recruitmentFormSchema,
  type RecruitmentFormValues,
} from '@/lib/validation';
import { openWhatsAppEnquiry, prepareRecruitmentEnquiry, type PreparedEnquiry } from '@/lib/enquiry';
import { trackRecruitmentSubmissionSuccess } from '@/lib/analytics';
import { Button } from '@/components/ui/Button';
import { FormField, inputBaseClasses } from './FormField';
import { EnquiryPreview } from './EnquiryPreview';

const roleOptions = [
  'Brand Promoter',
  'Event Host / Anchor',
  'Retail & Sampling Promoter',
  'Lookwalker',
  'Event Support Personnel',
];

export function RecruitmentForm() {
  const [prepared, setPrepared] = useState<PreparedEnquiry | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RecruitmentFormValues>({
    resolver: zodResolver(recruitmentFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      city: '',
      role: '',
      experience: '',
      availability: '',
      languages: '',
      notes: '',
      consent: false,
    },
  });

  function onSubmit(values: RecruitmentFormValues) {
    const enquiry = prepareRecruitmentEnquiry(values);
    setPrepared(enquiry);
    trackRecruitmentSubmissionSuccess(values.role || undefined);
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
        <FormField id="recruit-name" label="Full Name" required error={errors.name?.message}>
          <input
            id="recruit-name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'recruit-name-error' : undefined}
            className={inputBaseClasses}
            placeholder="Your full name"
            {...register('name')}
          />
        </FormField>

        <FormField id="recruit-city" label="City / Location" required error={errors.city?.message}>
          <input
            id="recruit-city"
            type="text"
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? 'recruit-city-error' : undefined}
            className={inputBaseClasses}
            placeholder="Your current city"
            {...register('city')}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="recruit-email" label="Email Address" required error={errors.email?.message}>
          <input
            id="recruit-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'recruit-email-error' : undefined}
            className={inputBaseClasses}
            placeholder="you@example.com"
            {...register('email')}
          />
        </FormField>

        <FormField id="recruit-phone" label="Phone Number" required error={errors.phone?.message}>
          <input
            id="recruit-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'recruit-phone-error' : undefined}
            className={inputBaseClasses}
            placeholder="+91 98765 43210"
            {...register('phone')}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="recruit-role" label="Preferred Role" required error={errors.role?.message}>
          <select
            id="recruit-role"
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? 'recruit-role-error' : undefined}
            className={inputBaseClasses}
            {...register('role')}
          >
            <option value="">Select a role</option>
            {roleOptions.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="recruit-experience"
          label="Relevant Experience"
          required
          error={errors.experience?.message}
        >
          <input
            id="recruit-experience"
            type="text"
            aria-invalid={Boolean(errors.experience)}
            aria-describedby={errors.experience ? 'recruit-experience-error' : undefined}
            className={inputBaseClasses}
            placeholder="e.g. Fresher, 1 year in mall promotions"
            {...register('experience')}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="recruit-availability"
          label="Availability"
          required
          error={errors.availability?.message}
        >
          <input
            id="recruit-availability"
            type="text"
            aria-invalid={Boolean(errors.availability)}
            aria-describedby={errors.availability ? 'recruit-availability-error' : undefined}
            className={inputBaseClasses}
            placeholder="e.g. Weekends, full-time campaign dates"
            {...register('availability')}
          />
        </FormField>

        <FormField
          id="recruit-languages"
          label="Languages Spoken"
          required
          error={errors.languages?.message}
        >
          <input
            id="recruit-languages"
            type="text"
            aria-invalid={Boolean(errors.languages)}
            aria-describedby={errors.languages ? 'recruit-languages-error' : undefined}
            className={inputBaseClasses}
            placeholder="e.g. English, Hindi, Telugu"
            {...register('languages')}
          />
        </FormField>
      </div>

      <FormField id="recruit-notes" label="Additional Notes" optional>
        <textarea
          id="recruit-notes"
          rows={4}
          className={inputBaseClasses}
          placeholder="Share any relevant campaign or event experience."
          {...register('notes')}
        />
      </FormField>

      <div className="space-y-1.5">
        <label className="flex items-start gap-3 text-sm text-[#2F3D36]">
          <input
            id="recruit-consent"
            type="checkbox"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'recruit-consent-error' : undefined}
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
          <p id="recruit-consent-error" role="alert" className="text-xs font-medium text-[#8B2626]">
            {errors.consent.message}
          </p>
        ) : null}
      </div>

      <div className="pt-2">
        <Button type="submit" variant="primary">
          Apply via WhatsApp
        </Button>
      </div>
    </form>
  );
}
