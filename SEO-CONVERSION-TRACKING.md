# Lead & Engagement Conversion Tracking Specification — Shre Dhruti Agency

**Domain:** `https://shredhruti.com`  
**Implementation:** [src/lib/analytics.ts](file:///D:/Projects/Shre%20Dhruti%20Agency/src/lib/analytics.ts) & [src/components/seo/google-analytics.tsx](file:///D:/Projects/Shre%20Dhruti%20Agency/src/components/seo/google-analytics.tsx)

---

## 1. Strict Privacy & PII Rules

- `trackEvent()` enforces a `BLOCKED_PII_KEYS` allow/deny filter (`name`, `full_name`, `email`, `phone`, `mobile`, `whatsapp`, `message`, `notes`, `description`, `company`, `address`, `document`, `resume`).
- **Never** send names, phone numbers, email addresses, company names, uploaded files, or free-text form messages to Google Analytics.
- **Only post-validation success:** `ContactForm`, `QuoteForm`, and `RecruitmentForm` use `react-hook-form` + `zodResolver`. Conversion events fire inside `onSubmit` **only after** client validation succeeds and the enquiry payload is prepared (`prepareQuoteEnquiry` / `prepareContactEnquiry` / `prepareRecruitmentEnquiry`). Failed submissions never trigger conversion events.

---

## 2. Tracked Events & Business Separation

| Business Interaction | GA4 Event Name | `event_category` | Non-PII Parameters Sent | Mark as GA4 Key Event? |
| :--- | :--- | :--- | :--- | :--- |
| **Quote Form Submitted** | `generate_lead` | `business_enquiry` | `lead_type: 'business_quote'`, `service_category` | **Yes (Primary B2B Lead)** |
| **Contact Form Submitted** | `contact_form_submit` | `business_enquiry` | `lead_type: 'business_contact'`, `subject_category` | **Yes (Primary B2B Lead)** |
| **Request a Quote CTA Click** | `request_quote_click` | `business_enquiry` | `cta_location`, `service_slug` | Optional (Micro-conversion) |
| **WhatsApp Link Click** | `whatsapp_click` | `contact_channel` | `cta_location` (`header` / `footer` / `floating_or_cta` / `page_body`) | **Yes (Direct Lead Intent)** |
| **Phone Number Click (`tel:`)** | `phone_click` | `contact_channel` | `cta_location` | **Yes (Direct Lead Intent)** |
| **Email Link Click (`mailto:`)** | `email_click` | `contact_channel` | `cta_location` | Optional (Micro-conversion) |
| **Service Detail Page View** | `service_view` | `engagement` | `service_slug` | No (Engagement) |
| **Campaign Detail Page View** | `campaign_view` | `engagement` | `campaign_slug` | No (Engagement) |
| **Careers / Join Team Form** | `careers_application_submit` | `careers` | `lead_type: 'careers_application'`, `role_category` | **No — Keep separate from B2B leads** |

---

## 3. GA4 Key Events Configuration (Requires Client Account Access)

Once `NEXT_PUBLIC_GA_MEASUREMENT_ID` is live and events appear in GA4:
1. Go to **GA4 → Admin → Data display → Events**.
2. Toggle **Mark as key event** for:
   - `generate_lead`
   - `contact_form_submit`
   - `whatsapp_click`
   - `phone_click`
3. **Do NOT** mark `careers_application_submit` as a business lead key event, ensuring job-seeker enquiries never inflate corporate B2B lead reporting.
4. Create a custom Exploration report filtering `event_category = business_enquiry` vs. `event_category = careers` so marketing and HR metrics remain cleanly separated.
