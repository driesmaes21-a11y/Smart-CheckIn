# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
A Kamux salesperson with no technical background who takes in a used car. Standing next to the car on the lot, phone in one hand, they work through the intake on an iPhone (installed as a home-screen web app) and hand off a technical report.

## Product Purpose
Smart Check-in turns the Kamux technical intake report into the phone app that produces it. The salesperson signs in, enters plate and mileage, runs an OBD read, works through a checklist with model-specific questions, takes photos, records voice notes and signs off. The result is a PDF report. Success: a complete, trustworthy report without the salesperson needing technical knowledge, and nothing important left unchecked.

## Positioning
Model questions come from Kamux's own defect database (in the real tool; in the demo, example data), so the checklist asks what actually goes wrong on that specific car instead of a generic list.

## Operating Context
- Outdoors on a car lot, often one-handed, variable light, possibly gloves.
- iPhone Safari, added to the home screen, runs full screen and offline after first visit.
- Output is a PDF downloaded to Files and shared or printed.

## Capabilities and Constraints
- Single static `index.html` (HTML/CSS/JS inline), `pdf.js`, service worker `sw.js`, `manifest.json`. Hosted on GitHub Pages from `main`. No build step.
- All current functions must keep working: login (demo accounts), plate/km entry, OBD read, checklist with standard/model/km questions, photos, voice notes (speech recognition, English), not-checked and missing-photo review, sign-off, report screen, PDF export.
- Vehicle data comes from `demo-db.js`, a demo database standing in for Kamux's own database: model profiles with common problems (matched on make, VIN model code and model year), the 3 demo vehicles, and VIN decoding tables. All of it is example data.
- VIN entry: typed, or scanned with the camera (barcode via ZXing, printed VIN via Tesseract OCR, both loaded from jsDelivr on first use). A VIN outside the demo database is decoded offline (make for about 70 manufacturers; model for the VW Group, Mercedes-Benz and Tesla; model year only for makes that record it in European VINs; country of manufacture); an optional online lookup uses NHTSA vPIC (free, US government; sends the VIN to that service; limited detail for European cars). No free European VIN database without registration was found (December 2026).
- OBD: real Bluetooth Low Energy ELM327 adapters via Web Bluetooth (reads stored fault codes, readiness monitors, check-engine light, battery voltage, VIN and odometer where the car reports them). Web Bluetooth works in Chrome on Android and computers and in the Bluefy browser on iPhone; Safari on iPhone does not support it, so the demo data stays available. Not yet tested with a physical adapter.
- Languages: English and Finnish (EN/FI toggle) must both stay supported.
- The PDF report's look stays as it is; redesign scope is the app UI only.

## Brand Commitments
- App UI follows Apple's iOS design language (Human Interface Guidelines), chosen by the user on 2026-12-01: system font, iOS components, light and dark appearance.
- Kamux identity in the app: Kamux logo and app icons, Kamux green (#005834) as the tint in light mode, Kamux lime (#a7d500) as the tint in dark mode.
- The PDF report keeps the Kamux report look (dark green, lime, Barlow).
- Voice: calm, practical tool for a non-technical salesperson.

## Evidence on Hand
- Demo data only (example cars, accounts, defects). Not an official Kamux tool; this disclaimer must stay visible.
- Student concept by BIPKamux-2 (SEAMK BIP 2026), a school project presented to Kamux, not a production deployment.
- Do not invent real Kamux statistics, customers or claims.

## Product Principles
1. Nothing gets forgotten: the app makes gaps (unchecked items, missing photos) impossible to miss before sign-off.
2. No technical knowledge needed: plain language, one clear next step at a time.
3. Built for the lot: big targets, readable outdoors, works one-handed and offline.
4. The app and the report are one system: what you see on screen is what lands in the PDF.

## Accessibility & Inclusion
Outdoor use: high contrast, touch targets at least 44px, no reliance on color alone for risk levels.
