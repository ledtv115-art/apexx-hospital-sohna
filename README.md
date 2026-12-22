# Apexx Hospital Sohna — Website

A modern, responsive multi-page hospital website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

For a production build:

```bash
npm run build
npm start
```

## Central Configuration

All editable hospital information is located in a single file:

- `src/data/hospital.ts`

From there you can update:
- **Hospital details** (name, address, phone, WhatsApp, Google Maps links, domain)
- **Departments** — currently marked `confirmed: false` until verified by hospital management. Flip `confirmed: true` once confirmed to list them in the footer and remove the enquiry badge.
- **Doctors** — add ONLY verified doctors to the `doctors` array with `confirmed: true`. While empty, the website displays a clean enquiry section (`ENQUIRE ABOUT OUR DOCTORS`).
- **Facilities** — replace representative placeholder images and set `confirmed: true` / `isRepresentative: false` as verified.
- **Gallery** — replaceable temporary visuals live inside `public/images/representative/`. Add verified hospital photos in `public/images/verified/` and update the paths in `src/data/hospital.ts`.
- **Social Links** — add verified official social profiles in `socialLinks`.

## Verified Details Configured

- **Name:** APEXX HOSPITAL SOHNA
- **Address:** Gurjar Pratihar Marg, Gahlot Vihar, Baluda, Sohna, Haryana 122103
- **Phone / WhatsApp:** +91 82956 62001
- **WhatsApp Link:** https://wa.me/918295662001
