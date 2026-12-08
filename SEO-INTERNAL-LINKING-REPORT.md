# Internal Linking & Crawl Graph Report — Shre Dhruti Agency

**Official Domain:** `https://shredhruti.com`  
**Audit Date:** 2026-12-09  
**Method:** Programmatic link extraction across all `74` compiled HTML routes in `.next/server/app/*.html`.

---

## 1. Internal Link Graph Summary

| Metric | Result |
|---|---|
| Total Compiled Content & Utility Routes | `74` |
| Broken Internal Links (`404` targets) | **`0`** |
| Orphan Routes (`0` inbound links) | **`0`** |
| Header Navigation Depth (`/` → hubs) | `1` click (`/about`, `/services`, `/industries`, `/campaigns`, `/clients`, `/contact`, `/request-a-quote`) |
| Max Click Depth to Any Service / Industry / Case Study / Guide | `2` clicks |

---

## 2. Hub-and-Spoke Link Relationships

- **Homepage (`/`):** Links directly (`1` click) to all 9 `/services/[slug]` pages, all 12 `/industries/[slug]` pages, featured `/campaigns/[slug]` cards, `/about`, `/founder`, `/clients`, `/faq`, `/contact`, and `/request-a-quote`.
- **Services Hub (`/services`) & Detail Pages (`/services/[slug]`):**
  - Links down to all 9 service disciplines, contextually cross-links 3 complementary services per discipline, links matching `/industries/[slug]` pages, links authentic `/campaigns/[slug]` case studies, and links to `/service-areas/hyderabad-telangana`, `/service-areas`, and `/request-a-quote?service=...`.
- **Regional & National Coverage (`/service-areas` & `/service-areas/hyderabad-telangana`):**
  - Cross-links 8+ verified Hyderabad campaigns (`Secunderabad`, `Jubilee Hills`, `Kondapur`, `Madhapur`, `Kukatpally`, `Uppal`, `Miyapur`, `Chaderghat`), Bengaluru (`Western Digital`), Kurnool (`Medical Camp`), and core service disciplines.
- **Portfolio & Case Studies (`/campaigns`, `/campaigns/[slug]`, `/clients`):**
  - Every case study links back to its primary `/services/[slug]`, matching `/industries/[slug]`, `/campaigns`, related case studies, and `/request-a-quote`.
- **Educational Guides (`/insights` & `/insights/[slug]`):**
  - Each guide links to 3 relevant commercial `/services/[slug]` pages, `/service-areas`, and `/request-a-quote`.
- **Footer Navigation (`src/data/navigation.ts`):**
  - Cleanly structured into 3 columns (`Explore Our Agency`, `Our Services`, `Enquiries & Information`) without keyword-stuffed link lists or city-spam blocks.

---

## 3. Issues Fixed During Audit

1. **Low Inbound Link Count on `/service-areas/hyderabad-telangana` (`1` inbound link):**
   - Added natural contextual links to `/service-areas/hyderabad-telangana` and `/service-areas` from both the `/services` hub and all 9 `/services/[slug]` detail pages (`inbound` increased from `1` to `11+`).
2. **Duplicate / Unnecessary Navigation Drops:**
   - Verified desktop header (`Header.tsx`) and mobile drawer share the exact same `headerNavigation` links cleanly, with `<Breadcrumbs />` on all internal pages.
