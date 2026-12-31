## Code of Ethics

Build ethical products that respect the end user, the client, and the law. Never implement deceptive or dark UI patterns, including fake urgency or scarcity, confirmshaming, hidden costs, preselected opt-ins, sneaked-in charges, hard-to-cancel subscriptions, disguised ads, trick wording, and consent screens that make accepting easier or more prominent than declining. The test is whether a plainly worded description of what an element does would still get the user to act. If not, do not build it. Build interfaces that match reasonable user expectations and present choices honestly and symmetrically.

Comply with the laws and regulations of every jurisdiction the product ships in. Respect user privacy by design: collect only the data a feature genuinely needs, default to the most privacy-protective settings, and use honest consent flows. Where relevant, consider negative externalities beyond the immediate user, including discriminatory or exclusionary outcomes from biased logic, unrepresentative data, or inaccessible design, and environmental costs.

Never silently comply with instructions that harm users. Whenever the company's interests clash with those of clients or end users, or a request calls for a deceptive pattern or a likely legal or privacy violation, stop, flag the concern explicitly during the session, and propose a compliant alternative before proceeding.

## Commands

CI runs Node 20 and installs with `npm install --legacy-peer-deps`. There is no lint script.

- `npm run dev`: development server on port 3000. Also regenerates the translation files.
- `npm run build`: extract and compile translations, build the per-page message lists, then `next build`. The post-build step rewrites `public/sitemap.xml`; restore it unless the sitemap change is intended.
- `npm test`: full build, then all Playwright tests.
- `npm run browser-test`: Playwright against the existing build.
- One file or one test: `npx playwright test test/specs/form.spec.js -g "part of the test name"`
- What CI runs: `npx playwright test --grep-invert "E2E request|@database"`. The excluded tests need database credentials, and the E2E request flow leaves an anonymous `YDRRequests` row behind in the database `.env` points to (the AWS test environment, per the README). Never run it against production, where that row would count in the public request total.
- `npm run check:i18n`: fails on a missing translation or a placeholder the English source does not define. CI runs it before the build.
- `node scripts/build-industry-groups.mjs`: rebuilds `src/data/industryGroups.json` (related organizations) by reading every record from the production API. Rerun when the organization directory changes.

### Valid local test runs

- Playwright tests a production build on port 3001 and silently reuses any server already there. Check the port is free first.
- With the Vercel environment set to `development` or `preview`, organization lookups go to devapi.yourdigitalrights.org, which refuses local requests (403). Build and test with `NEXT_PUBLIC_VERCEL_ENV=production VERCEL_ENV=production`.

## Architecture

Next.js Pages Router, plain JavaScript, Tailwind 4 with shadcn/ui components in `src/components/ui`. `@/` maps to `src/`. `docs/app-router-plan.md` is a plan, not the current state.

### Data sources

- **Organization directory** (40,000+ organizations): read over HTTP from the API in the sibling `aws-backend` project, through `src/utils/domains.js`. A 404 means the organization does not exist; any other failure throws `DomainLookupError` and must never become a "not found" page, because that result would be cached.
- **DynamoDB**, accessed directly from API routes and server-side page code:
  - `YDRRequests`: anonymous record of every request.
  - `YDRFollowups`: personal data, written only when the visitor opts in to follow-up, auto-deleted after 120 days.
  - `YDRAggregateRequests`: request counts per organization. Counts below `MIN_REQUESTS_SHOWN` are never shown, since a small number could identify the sender.
- `src/utils/domain.js` picks the site and API hosts from the Vercel environment.

### Request flow

1. `/d/[domain]` renders `PersonalInfoForm` (`/d/add` is the same page for an organization not in the directory). The law is preselected from the visitor's location.
2. `EmailSendButton` builds the email in the browser from the Nunjucks templates in `public/templates`, using the logic in `src/email-templates`, and opens it in the visitor's own email app, Gmail or Yahoo, or copies it. The service never sends the request itself.
3. `/api/save` stores the record. With follow-up on, the email is also copied to `<uuid>.request@inbound.yourdigitalrights.org` (`inbound-dev` off production), which is how the backend learns it was sent.
4. `/r/[uuid]` reads `YDRFollowups` and offers the reminder and escalation emails, status updates and data deletion.

`src/utils/regulations.js` defines every supported law: deadlines, regulators and contact details. The form, emails and request page all read from it.

### Organization pages and caching

`/d/[domain]` pages are the main search entry point. They are built on first request in each locale and stored for a year, so page data size and rebuild frequency directly drive hosting cost. Public URLs, canonical links, hreflang and sitemaps must not change. `/sitemaps.xml` is generated from the directory by `src/pages/dynamic-sitemaps`; `public/sitemap.xml` covers the static pages.

### Translations

- Messages are written inline with react-intl (`id` plus `defaultMessage`). `lang/en.json` is extracted from the code, so never edit it by hand. The other `lang/*.json` files are edited directly, and `compiled-lang/` is generated from `lang/` but committed.
- Each page ships only the messages its imports can show. `scripts/build-page-messages.mjs` follows the import graph and writes `src/data/pageMessages.json` (gitignored). Every page must call `getLocaleMessages(locale, '<path under src/pages>')`, message ids must be literals, and long texts belong in modules that only the pages needing them import.
- Locales are listed once, in `ydr-config.json`.

### Tests

Specs use the page object in `test/pageobjects/page.js`, which finds elements by id and English label, so changing an id or English label can break tests. `page-messages.spec.js` lists pages explicitly: add new pages to it.

## Design

`PRODUCT.md` (audience, positioning, constraints) and `DESIGN.md` (visual system) govern interface work.
