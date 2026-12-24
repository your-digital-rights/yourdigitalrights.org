---
version: 1
slug: "src-pages-d-domain-js"
primary_target: "src/pages/d/[domain].js"
related_targets: ["src/pages/index.js","src/pages/r/[uuid]/index.js"]
---

## Scope
Whole site redesign, shipped in one release on a branch. The primary surface is the organization page (`/d/[domain]`); the home page, request pages (`/r/[uuid]`, `/r/[uuid]/delete`), about, contribute, donate, privacy, privacy-alerts, stats and thankyou follow the same system. UI moves from MUI to shadcn/ui (Tailwind, Radix). Functionality, URLs, SEO tags and translations stay the same.

## Mode
Operate. The visitor completes one task: send a deletion or access request.

## Audience and job
A visitor arriving from search on an organization page. In seconds they must understand what the service is (free, independent, sent from their own email) and send the request.

## Constraints
Current logo, brand blue #005ea5, orange #ea9e13, green #00ae8d, Source Sans Pro. Orange and green never carry white text or sit as text on white. All copy comes from the existing message catalogue; any new string is Yoav's decision. WCAG 2.2 AA.

## Direction contract

THESIS: Each organization page reads like a consumer test report on getting your data back from that organization: facts, the legal deadline and the request form on one ruled sheet. It refuses the category default of a centred hero, a floating form card and trust badges.

OWN-WORLD: Pale blue-grey paper (#f4f7fa), ink #14212e, brand blue for headings, links and the primary action, one circular blue deadline seal, report tables with one-pixel rules under a three-pixel ink head rule, square corners, orange only as the selected choice with dark text, green only for "ready" status. Source Sans Pro at 900 for headings, tabular figures everywhere numbers appear.

STORY: The visitor sees which organization the report is about, how long it has to comply under the law, and what the service does in three steps; they fill in the form beside the facts and press Review and Send, which opens the request in their own email.

FIRST VIEWPORT: Blue header with the logo and navigation; the organization's logo and name, then the 52px blue headline and the subtitle at left, the deadline seal at right; a white search strip sits under the header; below the head, the About table and How it works on columns 1 to 5, the request form on columns 7 to 12, starting inside the first viewport at 1440 by 900 with Request type and Full name visible, Review and Send closing the form.

FORM: Consumer test report, position 3 in the dealt order, seed:4097bce83c35e4cb.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Signature interaction
The deadline seal reads the regulation chosen in the form: changing Regulation updates the seal's number and law name (GDPR 30, CCPA 45, and so on, from the existing regulation data), so the report always states the deadline that applies to this request.

## Open decisions
Copy is not locked; any text change needs Yoav's approval and goes through Crowdin.
