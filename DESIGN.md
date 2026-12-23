---
name: YourDigitalRights.org
description: Free, independent data deletion and access requests, laid out as a consumer test report on each organization.
colors:
  paper: "#f4f7fa"
  surface: "#ffffff"
  ink: "#14212e"
  ink-2: "#2a3949"
  ink-3: "#566475"
  rule: "#c5d0db"
  rule-soft: "#dde4eb"
  brand: "#005ea5"
  brand-hover: "#004a83"
  brand-tint: "#e3eef7"
  brand-on: "#ffffff"
  brand-on-soft: "#cfe2f1"
  orange: "#ea9e13"
  orange-hover: "#d98f0a"
  orange-tint: "#fdebc6"
  green: "#00ae8d"
  green-ink: "#06261f"
  danger: "#b3261e"
typography:
  display-hero:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4rem"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
  display:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.25rem"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 900
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  headline-sm:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 900
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  step-figure:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 900
    lineHeight: 1
    fontFeature: "\"tnum\""
  figure:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 900
    lineHeight: 1
    fontFeature: "\"tnum\""
  title:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.4
  lead:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.5
  body-long:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"tnum\""
  label:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.25
  button:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1
  report-title:
    fontFamily: "Source Sans Pro, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  full: "9999px"
spacing:
  row: "10px"
  field: "20px"
  gutter: "24px"
  stack: "40px"
  section: "56px"
  section-lg: "80px"
  page-margin: "20px"
  page-margin-sm: "32px"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.brand-on}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.brand-hover}"
  button-primary-disabled:
    backgroundColor: "{colors.brand-tint}"
    textColor: "{colors.ink-3}"
  button-donate:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "40px"
  button-donate-hover:
    backgroundColor: "{colors.orange-hover}"
  button-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 24px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.brand-tint}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 14px"
    height: "48px"
  choice-option:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
    height: "48px"
  choice-option-selected:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.ink}"
  status-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
  status-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
  deadline-seal:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.brand-on}"
    rounded: "{rounded.full}"
    size: "188px"
  site-header:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.brand-on}"
    height: "72px"
  report-section-title:
    textColor: "{colors.ink}"
    typography: "{typography.report-title}"
    padding: "14px 0 10px"
  fact-row:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "10px 0"
  request-form-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px 28px 28px"
  brand-band:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.brand-on}"
    padding: "56px 0"
  subscription-slip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "36px 40px 40px"
---

# Design System: YourDigitalRights.org

## Overview

**Creative North Star: "The Consumer Test Report"**

Every page reads like a consumer test report: a ruled sheet of facts, a legal deadline stamped in a seal, and the action set beside the evidence. The organization page is the model. It states whose report it is, how many days the law gives the organization to comply, and puts the request form next to the facts, so a visitor arriving from search can act without reading anything else. The rest of the site (home, request pages, about, donate, stats, footer) is laid on the same sheet with the same rules.

The world is pale blue-grey paper, dark ink, and the brand blue doing almost all of the signalling: headings, links, the primary action, the header, and the one circular seal. Structure comes from rules, not boxes: a three-pixel ink rule opens every report section, and one-pixel rules separate rows. Corners are square. Orange and green are spent sparingly and always carry dark text. The world refuses the category default of a centred hero, a floating rounded form card, soft drop shadows and trust badges. Trust is carried by facts in tables, not by decoration.

**Key Characteristics:**
- Pale paper ground (#f4f7fa) with white surfaces for the form panel and alternating page bands.
- Brand blue headings at weight 900, tight leading, slight negative tracking.
- Sections open on a three-pixel ink rule with a small tracked-caps title.
- Square corners on every control and panel. Circles only where the shape means something.
- Tabular figures everywhere numbers appear.
- Flat: no card shadows, depth from paper versus surface and from rules.

## Colors

A cool, near-monochrome paper-and-ink palette with one dominant brand blue and two warm-and-fresh accents held on a short leash.

### Primary
- **Report Blue** (#005ea5): headings (h1 and section headings), links, the primary button, the site header, the donate closing band, step numbers, figures on the about page, and the deadline seal. Hover state is **Deep Report Blue** (#004a83).
- **Blue Wash** (#e3eef7): hover fill for outline buttons, ghost buttons, table rows and unselected choice options, and the disabled fill of the primary button.
- **On Blue** (#ffffff) and **Soft On Blue** (#cfe2f1): text on Report Blue. Soft On Blue carries body text and disclaimers inside the brand band.

### Secondary
- **Seal Orange** (#ea9e13): the selected option in the request-type toggle, and the Donate buttons (header, mobile menu, footer roadmap button, donate page). Always with ink text. **Pressed Orange** (#d98f0a) is the Donate button hover. **Orange Wash** (#fdebc6) is the text-selection highlight and the disabled Donate fill.

### Tertiary
- **Status Green** (#00ae8d) with **Green Ink** (#06261f): the brand green and its text colour, defined as tokens and kept for a "ready" status. No surface in the current build uses them.

### Neutral
- **Report Paper** (#f4f7fa): page background, the mobile menu sheet, and the footer.
- **Sheet White** (#ffffff): the request form panel, the search strip under the header, inputs, and alternating full-width bands (How it works, timeline, donate sections).
- **Ink** (#14212e): primary text, section head rules, input borders, outline button borders, and the fill of the selected request status chip (with Sheet White text).
- **Ink 2** (#2a3949): body copy and leads.
- **Ink 3** (#566475): fact-table labels, helper text, placeholders, disclaimers on paper.
- **Rule** (#c5d0db): one-pixel row rules, form panel side borders, the scrollbar thumb.
- **Soft Rule** (#dde4eb): muted fills and loading placeholders on paper.
- **Danger** (#b3261e): invalid input borders and the destructive button.

### Named Rules

**The Dark-Text Accent Rule.** Orange and green never carry white text and never appear as text on white. They are fills, and the text on them is Ink or Green Ink.

**The Blue Carries Meaning Rule.** Brand blue is the only colour used for headings, links and the primary action. If something is blue, it is a heading, a link, the main action or the seal.

The direction contract limited orange to the selected choice. The build also fills every Donate button with orange, which is the existing site's established donate colour. That is the one deviation from the brief, and it is recorded here as the system.

## Typography

**Display, Body and Label Font:** Source Sans Pro (self-hosted from `fonts/` at 400, 400 italic, 600, 700 and 900, with `ui-sans-serif, system-ui, sans-serif` fallback). One family does everything. Weight carries the hierarchy: 900 for headings and figures, 700 for labels, buttons and titles, 600 for navigation and choice options, 400 for reading text.

### Hierarchy
- **Display Hero** (900, 4rem, line-height 1, -0.02em): the home page and thank-you headline only. Drops to 2.75rem on phones.
- **Display** (900, 3.25rem, line-height 1.02, -0.015em): the h1 on organization pages and content page heads, in Report Blue, measure capped near 22 to 24 characters. Drops to 2.375 to 2.5rem on phones. Request pages and the delete page use 2.875rem.
- **Headline** (900, 2.25rem, line-height 1.08, -0.01em): section headings in blue on content pages (2rem on phones, 2.5rem for How it works on desktop). The donate closing band heading uses the same weight in white at 2rem to 2.75rem. The subscription slip heading is blue at 2rem.
- **Figure** (900, 2.25rem, line-height 1, tabular): impact numbers on the about page. The seal number uses the same treatment at 4.25rem.
- **Title** (700, 1.25rem): h3 headings inside report sections. Accordion questions use 700 at 1.125rem.
- **Lead** (400, 1.1875rem): the subtitle under a display heading, in Ink 2, measure about 58 to 60 characters.
- **Body Long** (400, 1.0625rem, line-height 1.625): running prose on content pages and in report sections, measure about 65 characters.
- **Body** (400, 1rem, line-height 1.5, tabular figures): fact tables, inputs, form copy, table cells.
- **Label** (700, 0.9375rem, line-height 1.25): form field labels, legends, status chips. Helper text sits under it at 0.875rem in Ink 3.
- **Report Title** (700, 0.875rem, line-height 1, 0.08em tracking, uppercase): the title of a report section, directly under its ink rule. Table column heads use the same idea at 0.8125rem and 0.06em.

### Named Rules

**The Tabular Figures Rule.** The body sets `font-variant-numeric: tabular-nums` globally, so every number (deadlines, counts, dates, references) lines up in columns.

**The Weight Not Size Rule.** One family, five weights. A new level of hierarchy is made with weight and colour first, size second.

## Layout

The page sits on one shared measure: a 1248px container, centred, with 20px side margins on phones, 32px from 640px, and none from 1280px. From the desktop breakpoint (1024px) content uses a 12-column grid with a 24px gutter.

On the organization page the facts (How it works steps first, then the About table and In their own words) take columns 1 to 5, so the three steps sit beside the form on the first screen, column 6 is left empty as air, and the request form takes columns 7 to 12. On phones the form comes first and the facts follow, so the form starts high on the first screen. The page head uses the 12-column grid from 768px: heading and lead on columns 1 to 9, seal on columns 10 to 12. On phones the seal sits beside the lead.

Content pages (about, donate) use columns 1 to 7 for prose and columns 9 to 12 for a sticky aside report (impact figures, ways to give). The footer uses columns 1 to 3 for links and 5 to 12 for the disclaimer.

Vertical rhythm: full-width bands use 56px vertical padding, 80px from 768px. Stacked report sections in a column sit 32px apart. Grid blocks that stack on phones sit 40 to 48px apart. Fact rows and step rows use 10px vertical padding, larger lists 16px. Form fields sit 20px apart.

Breakpoints are the Tailwind defaults: 640px, 768px, 1024px, 1280px.

### Named Rules

**The Ruled Sheet Rule.** Every block of content opens on a three-pixel Ink rule (`.report-section`) and divides its rows with one-pixel Rule lines. Blocks are separated by space and rules, never by boxes with backgrounds and shadows.

## Elevation & Depth

The world is flat. Depth comes from two tones of ground (Report Paper and Sheet White), from full-width alternating bands, and from rules. No card or panel carries a shadow.

**Shadow Vocabulary**
- **Seal ring** (`0 0 0 5px var(--paper), 0 0 0 7px var(--brand)`): a paper gap and a thin blue outer ring around the deadline seal, so it reads as a stamped seal. Used only on the seal.
- **Float** (`0 12px 28px rgba(20, 33, 46, 0.14)`, token `--shadow-float`): every layer that floats over the page. The organization search suggestions, the dropdown menus (language and send options) and the mobile menu sheet use it, and nothing else does.
- **Focus inset** (`inset 0 0 0 1px var(--brand)`): thickens a focused input border to two pixels without moving layout. Invalid inputs use the same inset in Danger.

Focus everywhere else is a 2px Report Blue outline at 2px offset, switching to white inside brand-blue areas (`.on-brand`).

### Named Rules

**The Flat Paper Rule.** Panels, cards and sections never cast shadows. A layer earns a shadow only when it genuinely floats over the page.

## Shapes

Corners are square. The shadcn radius token is set to zero, and every control, panel, menu, sheet, input and button inherits it. Borders do the shaping: one-pixel Ink borders on inputs, the search field, outline buttons and choice toggles, one-pixel Rule borders on the form panel sides and the organization logo tile.

Circles appear only where the shape carries meaning: the deadline seal, radio buttons (with a blue dot), and the markers on the request timeline.

### Named Rules

**The Square Corner Rule.** Every rectangle in the interface has square corners. A circle is reserved for the seal, radios and timeline markers.

## Components

### Buttons
Solid, square, bold. All buttons use 700 weight and a 150ms colour transition on the world's expo ease-out.
- **Primary** (Report Blue, white text, 48px high, 24px horizontal padding, 1.0625rem): the main action. Hover deepens to #004a83. Disabled turns Blue Wash with Ink 3 text at full opacity. The Review and Send control is a split button: a 56px primary button joined to a chevron trigger by a translucent white divider, opening a menu of send options.
- **Donate** (Seal Orange, Ink text, 40px high with 0.9375rem text in the header and footer, 48px and full width in the mobile menu): the only orange button. Hover is #d98f0a.
- **Outline** (Sheet White, one-pixel Ink border, Ink text): secondary actions such as Escalate. Hover fills Blue Wash.
- **On Blue** (transparent, white text, translucent white border): secondary actions inside brand bands.
- **Ghost** and **Link** variants: Ink text with a Blue Wash hover, and a blue underlined link.

### Inputs
Text inputs, textareas and native selects share one anatomy: 48px high (textarea grows from 112px), Sheet White fill, one-pixel Ink border, square corners, 14px side padding, Ink 3 placeholder. Hover and focus turn the border Report Blue, and focus adds the one-pixel inset so the border reads as two pixels. Invalid turns the border and inset Danger. Native selects carry a 20px Ink chevron at right. Labels sit above in Label style with a muted asterisk for required fields, helper text below in Ink 3.

### Choice toggle
The request-type control is a two-column segmented row inside a one-pixel Ink border, each option at least 48px high with 600 weight Ink text. Hover fills Blue Wash. The selected option fills Seal Orange and goes to 700 weight. Focus draws an Ink outline inset by 4px.

### Status chips
On request pages, each request status is a square chip, at least 44px high, with a one-pixel Ink border and Sheet White fill. Hover fills Blue Wash. The selected status fills Ink with Sheet White text.

### Menus
The language menu and the send-options menu open as square Sheet White panels with a one-pixel Rule border, 4px inner padding and the Float shadow. Items are square, and the focused item fills Blue Wash. The selected language carries a blue check.

### Report section and fact table
A report section is a three-pixel Ink top rule, then a tracked-caps Report Title, then content. A fact table row is a two-column grid (label at up to 40% width in Ink 3, value in Ink) with a one-pixel Rule above and 10px vertical padding. Numbered steps use the same row with a 900-weight blue number in a narrow left column. On the organization page the numbers are 1.75rem, each step a bold Ink title over one Ink 2 sentence.

### Request form panel
The form sits in a Sheet White panel that opens on the three-pixel Ink rule and closes with one-pixel Rule sides and bottom, 20px padding on phones and 28px from 640px. It opens with a short semibold instruction line, then the fields, a ruled follow-up section with radio options, and the split send button. Under the button a small Ink 3 note says where the request goes, with the organization's address in semibold Ink 2.

### Navigation
A 72px Report Blue header with the logo at left, 600-weight white links that grow a 2px white underline from the left on hover (200ms), and the language menu and Donate button at right. Below 1024px the links collapse into a right-side sheet on Report Paper with the Float shadow: full-width rows at least 48px high divided by Rule lines, with the Donate button full width. On organization pages a Sheet White search strip with a bottom Rule sits directly under the header.

### Tables
Data tables (stats) use 0.8125rem tracked-caps Ink column heads, one-pixel Rule row dividers, a Blue Wash hover on rows, tabular figures, and bold blue underlined links in cells.

### Accordion
FAQ items are rows divided by Rule lines. The question is 1.125rem bold Ink with a blue chevron at right. Hover and the open state turn the question blue, and the chevron rotates over 300ms.

### Brand band
The donate closing band is a full-width Report Blue section with a white headline, Soft On Blue body text and white focus outlines.

### Subscription slip
Privacy Alerts signup is set as the tear-off subscription slip of a consumer magazine: a Sheet White slip on Report Paper, edged with a two-pixel dashed Ink 3 cut line, with a line-drawn scissors icon sitting on the top edge near the left. The blue headline and Ink 2 pitch take the left half, the email field and Subscribe button the right. On phones they stack.

### Deadline Seal (signature)
A Report Blue disc, 120px on phones and 188px from 768px, wrapped in the seal ring. Inside, stacked and centred: a tracked-caps label ("Time to comply"), the number of days in 900 weight (2.5rem on phones, 4.25rem on desktop) with tabular figures, and a short line naming the law. It reads the regulation chosen in the form and re-renders when it changes, fading and scaling the number in over 500ms on the expo ease-out, and announces the change politely to screen readers. It appears on the organization page head and on request pages, at the right of the head on wider screens.

## Do's and Don'ts

### Do:
- **Do** open every content block with the three-pixel Ink rule and a tracked-caps Report Title (0.875rem, 700, 0.08em).
- **Do** set headings in Report Blue (#005ea5) at weight 900 with negative tracking.
- **Do** put Ink (#14212e) text on Seal Orange (#ea9e13) and Green Ink (#06261f) text on Status Green (#00ae8d).
- **Do** keep every corner square (0px radius) and every control at least 44px high, 48px for inputs and primary buttons.
- **Do** separate rows with one-pixel Rule (#c5d0db) lines and separate blocks with space.
- **Do** use the expo ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) for state changes, 150ms for controls, and keep the reduced-motion override in place.
- **Do** show numbers with tabular figures.

### Don't:
- **Don't** put white text on orange or green, or set orange or green as text on white.
- **Don't** round corners on buttons, inputs, panels or menus, and don't add a second circular element beyond the seal, radios and timeline markers.
- **Don't** give panels or cards drop shadows. Floating layers (suggestions, menus, the mobile sheet) use only the Float shadow (`0 12px 28px rgba(20, 33, 46, 0.14)`).
- **Don't** introduce a centred hero, a floating rounded form card, or trust badges.
- **Don't** use orange for anything except the selected choice and Donate buttons.
- **Don't** add a second typeface. Source Sans Pro carries every role.
