# Adriforge — Engineering agency + founder portfolio (EN / IT / FR)

Working name: **Adriforge** (Adriatic + forge; Ancona HQ, Milano, Roma, Bologna). adriforge.com is available. Name can change before launch.

## Positioning (lead-gen strategy)
- Audience: EU B2B buyers (CTOs, founders, SMB owners) needing a senior team, not freelancers.
- Promise: "Senior AI & software engineering team in Italy — B2B contracts, EU-compliant, delivered by seniors only."
- Trust levers: Italian Partita IVA (B2B invoicing, reverse-charge for EU clients), GDPR-native, 4 senior engineers, fixed-scope or team-extension contracts, NDA on request.
- Target keywords (IT/EN/FR): "sviluppo app mobile Milano", "software house Ancona", "consulenza intelligenza artificiale aziende", "AI development agency Europe", "nearshore software development Italy", "développement application mobile Italie", "DevOps consulting Europe".
- Conversion: one primary CTA "Book a free 30-min project call" + short project brief form on every page; secondary: WhatsApp/email.

## Pages
1. Home — hero with video background, value proposition, client logos/stats, services, featured work, process, testimonials (video), CTA.
2. Services — Mobile apps, Web apps & SaaS, AI & automation, Cloud/DevOps & consulting (each own page for SEO).
3. Work — case studies with photos and mobile app videos (phone mockups).
4. About / Team — the 4 seniors, offices.
5. Sassi Hamdi — personal founder page: profile, CV experience timeline, skills, downloadable CV, book-a-call.
6. Contact — project brief form (budget, timeline, service), offices map list.
7. Privacy Policy, Cookie Policy, Legal notice (Partita IVA, company details) — GDPR compliant, with cookie consent banner ready for Google Ads tracking.
8. Admin — private, sign-in only: manage services, case studies, testimonials, team, hero video/media uploads, and view leads.

## Design
Paper & Ink: off-white #f5f3ee, stone #e8e4dd, ink #2d2d2d / #0d0d0d. Editorial serif headlines + clean sans body, generous whitespace, thin rules, large numbers, real photography/video. No gradients or generic AI look.

## Google Ads readiness
Per-service landing pages, fast loading, strong meta titles/descriptions in 3 languages, structured data (Organization, LocalBusiness for each city, Service), sitemap, conversion events on form submit and call booking (consent-gated).

## What I need from you later
- Your CV (for the founder page), photos of you and the team, real project screenshots/videos, Partita IVA number and legal address. Until then I use clearly marked placeholder content.

## Technical details
- Lovable Cloud: tables for services, projects, testimonials, team, media, leads, translations; storage bucket for images/videos; admin role via separate roles table; email sign-in for admin.
- Lead form stores every submission in the database; owner email notifications once a professional domain email is verified.
- Routes per page and per language (/it, /fr prefixes) with own head() metadata and hreflang.
