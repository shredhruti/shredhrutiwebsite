# Image SEO, Asset Optimisation & Privacy Audit — Shre Dhruti Agency

**Official Domain:** `https://shredhruti.com`  
**Audit Date:** 2026-12-09  
**Total Public Assets (`public/`):** `70` files (`12,853 KB` total source storage, served via Next.js AVIF/WebP responsive pipeline)

---

## 1. Folder-by-Folder Asset Inventory & Filenames

| Folder | File Count | Filename Standard | Optimisation & Usage |
|---|---:|---|---|
| `public/brand/` | 4 | Descriptive (`shre-dhruti-clean-vector.svg`, `shre-dhruti-clean-inverse.svg`, `shre-dhruti-lotus-watermark.svg`, `favicon.ico`) | Clean SVG vectors; unused legacy logos already removed |
| `public/clients/` | 14 | Brand-slug filenames (`himalaya.png`, `ikea.jpg`, `asian-paints.png`, `phonepe.png`, `upgrad.png`, `kushals.png`, `euler.png`, `mebaz.png`, `kinder-creamy.jpg`, `ibaco.jpg`, `cmr-shopping-mall.jpg`, `ktm.png`, `instamart.png`, `reebok.png`) | Used in `ClientLogoMarquee` & `/clients` directory; served via AVIF/WebP |
| `public/images/founder/` | 1 | `rekha-pandre.webp` | Founder editorial portrait with dedicated OpenGraph reuse on `/founder` |
| `public/images/hero/` | 7 | Discipline-descriptive WebP (`brand-promotions.webp`, `event-staffing.webp`, `retail-promotions.webp`, `automotive-promotions.webp`, `community-activations.webp`, `event-hosting.webp`, `marketing-campaigns.webp`) | Slide 1 uses `priority` for LCP; Slides 2–7 mount on demand |
| `public/images/services/` | 9 | Service-slug WebP (`brand-activations.webp` … `retail-promotions.webp`) | Used in `ServicesEditorialGrid`, `/services/[slug]` hero, and OpenGraph tags |
| `public/images/campaigns/` | 34 | Campaign-descriptive WebP & JPG (`ktm-mall-showcase.webp`, `novotel-event-staffing.jpg`, `western-digital-exhibition.jpg`, `himalaya-mothers-day.jpg`, etc.) | Linked to 28+ documented campaigns & 2-photo galleries (e.g. `cmr-bike-lookwalkers`); zero meaningless camera/hash filenames |

---

## 2. Privacy, Anonymisation & Metadata Verification

1. **Pixel-Level Face Blurring:**
   - All campaign photographs containing field promoters or attendees have face anonymisation **permanently baked into the image pixels** in `public/images/`.
   - **Zero** CSS-only blur overlays are relied upon, and **zero** unblurred original files exist anywhere in `public/`.
2. **Binary EXIF / GPS Metadata Scan:**
   - Scanned all JPEG files across `public/` for `Exif` APP1 headers: **`0` JPEGs contain embedded binary EXIF or GPS coordinate tags** (`JPEGs with EXIF: []`).
   - Client-approved visible geolocation stamps (e.g., Secunderabad, Kondapur, Kukatpally, Uppal, Kurnool, Bengaluru) remain preserved cleanly as part of the campaign proof.
3. **No Broken Right-Click Blocking:**
   - Right-click context menus remain fully intact for accessibility, usability, and search engine compliance.

---

## 3. Alt Text, Image Sitemap & OpenGraph Coverage

- **Alt Text Audit:**
  - Every meaningful image (`BrandLogo`, `FounderPortrait`, `ServicesEditorialGrid`, `CampaignCard`, `CampaignGallery`, `CinematicHero`, `EditorialHero`, `clients/page.tsx`) carries concise, descriptive `alt` text describing the campaign, brand, and setting without keyword stuffing.
  - Purely decorative or duplicate marquee items (`Footer.tsx` lotus watermark, `ClientLogoMarquee` duplicate track, `CampaignMarquee` duplicate track) use `alt=""`.
- **Image Sitemap (`src/app/sitemap.ts`):**
  - Added `images` URLs to all photographed static pages, all 9 `/services/[slug]` routes, and all 28+ photographed `/campaigns/[slug]` routes so `sitemap.xml` emits `<image:image><image:loc>` entries for `https://shredhruti.com`.
- **OpenGraph Social Images (`src/lib/seo.ts`):**
  - `1200×630` OpenGraph and `summary_large_image` Twitter metadata configured globally, with service-specific and campaign-specific photos on detail routes.

---

## 4. Remaining Advisory Items

- **Source JPEG Compression:** 9 newer campaign `.jpg` files in `public/images/campaigns/other-approved-campaigns/` are `436 KB – 541 KB` at rest. In runtime serving, Next.js `images: { formats: ['image/avif', 'image/webp'] }` already reduces browser transfer by **88%–91%** (`275 KB` total images on `/`, `79 KB` on `/services/brand-activations`, `454 KB` on `/campaigns`). Optionally re-encoding those 9 source JPEGs to `.webp` can further shrink git repo storage.
