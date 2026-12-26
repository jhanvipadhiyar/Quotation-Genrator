# Diya Enterprise — Aluminum Quotation Generator

A fast, simple, offline-ready web application to automate aluminum profile, glass shutter, hardware, and labour quotations — designed for easy day-to-day use on desktop, tablet, or phone.

## Features

- **Matches the official Diya Enterprise quotation layout** — vector `de` logo, business address & phone, bordered metadata box, `Sr. No. | Particulars | Qty. | Rate | Amount` table, `—` for flat charges like Transport, Indian number formatting (`₹ 19,090.00`), and automatic **Amount in words** (Thousand, Lakh, Crore).
- **Size & Measurement Calculator** — enter shutter / door Width, Height, and Qty in **Inches, mm, or Feet** (with automatic unit conversion) to calculate:
  - Glass Area (Sq. Ft.) with configurable rounding
  - Profile Running Feet (Rft) & Bars/Lengths with wastage allowance
  - Hinges (including automatic 3rd hinge above a configurable height)
  - Connectors & Labour based on your shop's formula
- **Auto-Sync or Manual Override** — linked items fill automatically from measurements, or switch any row to **Manual** or **Flat (—)** anytime.
- **One-Click Print / Save PDF** — clean A4 `@media print` stylesheet.
- **WhatsApp Ready** — send a formatted text summary via WhatsApp or download a high-resolution **PNG image** (generated offline on HTML5 Canvas, no external server required).
- **Optional Extras** — Discount, CGST/SGST (5%, 12%, 18%, 28%), Measurement table attachment, Terms/Notes, and Signature line.
- **Saved History & Backups** — save, search, reopen, duplicate, delete, and export/import JSON backups (stored locally in `localStorage`).
- **Rates & Business Setup** — edit company name, address, phone, GSTIN, custom logo upload, quote numbering, default item rates, and calculation rules.

## How to Use

Open `index.html` in any modern browser — no build step, server, or internet connection required!

You can also deploy it directly with **GitHub Pages** (`Settings → Pages → Deploy from branch main`).

## Project Files

- `index.html` — App structure, editor workspace, live A4 sheet, History, and Rates & Setup views
- `styles.css` — Responsive design system and print-accurate A4 styles
- `app.js` — Measurement calculator, Indian number-to-words converter, state management, history, settings, WhatsApp share, and Canvas PNG exporter
