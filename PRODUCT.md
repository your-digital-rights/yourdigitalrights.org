# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: a person who has just searched for how to delete their account at, or get their data from, one specific organization (for example "delete my Facebook account"). They land on that organization's page (`/d/[domain]`, 40,000+ pages, the main search-traffic entry), want to send a legally binding deletion or access request to that one organization, and need to feel sure it is safe and will work. Mostly first-time, often on mobile, in any of 26 languages.

Secondary: visitors who start from the home page search, people following up on a request they already sent (`/r/[uuid]`), donors, and press.

## Product Purpose

YourDigitalRights.org automates data-protection requests (erasure and access) under GDPR, CCPA and 25+ other laws. The visitor picks an organization, fills in a short form, and the service prepares a correctly worded request that is sent from the visitor's own email. An optional follow-up assistant reminds the visitor when the legal deadline passes and helps escalate to the relevant regulator. Success is a request sent, and an organization that complies.

## Positioning

All confirmed true, and together the reason to trust it:
- Free.
- Run by Conscious Digital, a registered nonprofit.
- Open source: all code, data and methods are public.
- The request is sent from the visitor's own email; the service does not send it on their behalf.
- Collects no personal data by default, no ads, never sells data. Follow-up data is only stored if the visitor opts in, and auto-deletes after 120 days.

## Operating Context

The visitor uses the site alongside their own email client (mailto) or Gmail, and later returns via a request link to follow up or escalate. Pages are statically generated per organization and per locale; SEO (URLs, canonical, hreflang, sitemap) is critical. Copy is managed in the repo (`lang/*.json`) across 26 locales (no right-to-left languages today).

## Capabilities and Constraints

- Functionality stays the same through the redesign: search, organization pages, add-organization form, request form (regulation choice, identifying info, follow-up opt-in), send via email client or Gmail, thank-you, request status and escalation, privacy alerts newsletter, donate, about, stats, contribute.
- Stack: Next.js (Pages Router) with react-intl (FormatJS) for translations; the redesign moves the UI from MUI to shadcn/ui (Tailwind, Radix). A separate App Router migration plan exists in `docs/app-router-plan.md`.
- Public URL patterns, canonical rules, hreflang and sitemap must not change.
- Delivery: the whole redesign ships as one release, built on a branch.
- Open decision: copy is not locked for the redesign; any text change needs Yoav's approval and must be translated into all 25 other locales in the same change.

## Brand Commitments

- Name "YourDigitalRights.org" and the current logo stay (`public/images/logo.svg`, `public/images/type.svg`, `public/images/LogoType_dark.svg`).
- Current brand colours and font stay (decided 2026-12-21): brand blue #005ea5, orange accent #ea9e13, green #00ae8d, and Source Sans Pro (self-hosted in `fonts/`). The orange and green fail contrast as text on white or behind white text, so they carry dark text or act as fills and accents only. The page design itself is new.
- Operated by Conscious Digital.

## Evidence on Hand

- Impact figures in copy: 410,000+ requests submitted, 1,800+ regulator complaints, 41,000+ organizations in the database, 25+ laws covering 4+ billion people. These stay in the redesign.
- Press logos ("As featured on": Fast Company, Business Insider, Wired, How-To Geek, The Sun, Vanity Fair, Norton) in `public/images/press/`; these stay.
- Founder photos (`public/images/yoav.webp`, `public/images/rafa.webp`), sponsor logos (`public/images/sponsors/`), mascot illustrations (`public/images/mascot_new.svg`).
- No testimonials or user reviews exist; do not invent any.

## Product Principles

1. The organization page is the front door: a visitor who arrives from search should be able to send their request without needing anything else on the site.
2. Trust is earned through verifiable facts (nonprofit, open source, sent from your own email, no data kept), never through vague reassurance.
3. Privacy in practice: nothing in the product collects or exposes more personal data than the request needs.
4. Works for everyone, everywhere: every language, mobile first, regardless of legal knowledge.

## Accessibility & Inclusion

Serves a broad public in 26 languages, many on mobile; text expands considerably in some locales. Target WCAG 2.2 AA (assumed standard; not formally confirmed).
