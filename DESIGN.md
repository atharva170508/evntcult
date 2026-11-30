---
version: 4.0
name: EvntCult · Halfpenny
description: "Warm paper, deep aubergine ink and flat violet blocks. Instrument Serif headlines over Instrument Sans, IBM Plex Mono for codes. Structure from 1px hairlines and whitespace: no gradients, glows, blur or heavy shadows."
colors:
  paper: "#F6F3EC"
  card: "#FFFFFF"
  sunken: "#ECE7DC"
  mist: "#E3DCCD"
  ink: "#1A1033"
  ink-2: "#3A3152"
  ink-muted: "#5E5670"
  hairline: "rgba(26, 16, 51, 0.14)"
  hairline-strong: "rgba(26, 16, 51, 0.28)"
  violet: "#4B2BD6"
  violet-hover: "#3F22BF"
  on-violet: "#FFFFFF"
  on-violet-muted: "#D9D2FF"
  violet-soft: "#E9E4FF"
  mint: "#B8F5D4"
  coral: "#FFB8A3"
  sun: "#FFE08A"
  night: "#1A1033"
  night-2: "#241A45"
  live: "#0F7A4D"
  warn: "#8A3A1E"
  danger: "#B4232C"
  danger-soft: "#FDE2E0"
  gold-ink: "#7A5A00"
  gold-soft: "#FFF0C4"
  dark-ground: "#140F24"
  dark-card: "#1E1736"
  dark-violet: "#6A4BF0"
typography:
  display-hero:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "clamp(48px, 6.2vw, 84px)"
    fontWeight: 400
    lineHeight: 0.96
    letterSpacing: "-0.02em"
  display:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "clamp(36px, 4.4vw, 56px)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "clamp(28px, 3.6vw, 44px)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Instrument Serif, ui-serif, Georgia, serif"
    fontSize: "clamp(22px, 2.2vw, 28px)"
    fontWeight: 400
    lineHeight: 1.14
    letterSpacing: "-0.01em"
  heading-sans:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  lead:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0"
  micro:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.35
  code:
    fontFamily: "IBM Plex Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.35
rounded:
  field: "10px"
  tile: "10px"
  button-sm: "12px"
  card: "16px"
  event-card: "20px"
  sheet: "24px"
  panel: "32px"
  pill: "999px"
spacing:
  gutter: "clamp(20px, 3.5vw, 40px)"
  section: "clamp(88px, 10vw, 140px)"
  header: "72px"
  shell: "1200px"
  shell-wide: "1320px"
  prose: "680px"
components:
  button-accent:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.on-violet}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 20px"
  button-accent-hover:
    backgroundColor: "{colors.violet-hover}"
    textColor: "{colors.on-violet}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 20px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 20px"
  button-soft:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  button-danger:
    backgroundColor: "transparent"
    textColor: "{colors.danger}"
    rounded: "{rounded.pill}"
  button-sm:
    rounded: "{rounded.button-sm}"
    height: "36px"
    padding: "0 14px"
  card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.card}"
  event-card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.event-card}"
    padding: "10px"
  hero-block:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.on-violet}"
    rounded: "{rounded.panel}"
  pass-header:
    backgroundColor: "{colors.night}"
    textColor: "{colors.on-violet}"
  field:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 14px"
  chip-neutral:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
  chip-accent:
    backgroundColor: "{colors.violet-soft}"
    textColor: "{colors.violet}"
    rounded: "{rounded.pill}"
  chip-live:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.live}"
    rounded: "{rounded.pill}"
  chip-warn:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.warn}"
    rounded: "{rounded.pill}"
  chip-danger:
    backgroundColor: "{colors.danger-soft}"
    textColor: "{colors.danger}"
    rounded: "{rounded.pill}"
  nav-link-active:
    backgroundColor: "{colors.sunken}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  segmented:
    backgroundColor: "{colors.sunken}"
    rounded: "{rounded.pill}"
    padding: "4px"
  segmented-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
  tab-bar:
    backgroundColor: "{colors.paper}"
    height: "60px"
---

# EvntCult · Halfpenny

The design system shipped on 30 Nov 2026 ("Halfpenny"). It replaces every earlier direction: the dark neon-yellow app, the cream-and-lavender "Concourse" look, the charcoal-and-gold editorial look. If code and this file ever disagree, the code in `src/app/globals.css`, `tailwind.config.ts` and `src/components/ui/` is the source of truth; update this file to match.

## Overview

**Creative north star: "the printed ticket stub."** EvntCult should feel like good paper ephemera: a warm off-white page, deep aubergine ink, one confident violet block per screen, and small flat pills in mint, coral and sun. It is calm, legible and quietly playful, never glossy.

- **Flat, not lit.** Depth comes from 1px hairlines, tonal wells and whitespace. There are no gradients, glows, blur, frosted glass or heavy drop shadows anywhere.
- **Serif for voice, sans for work.** Instrument Serif carries headlines and event titles (often with one word in italic). Instrument Sans does everything functional. IBM Plex Mono is only for codes, times on tickets and tabular data.
- **Violet is the one loud colour.** It's used for the hero block, the primary call to action and selected states. Mint, coral and sun are only for small status and category pills, always with ink text.
- **For everyone.** EvntCult is for any live event in a city: concerts, hackathons, workshops, sports, live nights. Copy never says college, campus, student, fest or club.
- **Light first, dark optional.** The default is paper. Dark mode (a deep aubergine ground) is offered from the header's theme switch and keeps the same structure.

## Colors

All colours are CSS variables in `src/app/globals.css` (`--c-*`, as space-separated RGB so Tailwind can apply opacity) with Tailwind names in `tailwind.config.ts`. Always use the token (`bg-canvas`, `text-ink`, `bg-violet`, `border-line`), never a raw hex, so dark mode keeps working.

### Primary
- **Halfpenny Violet** (#4B2BD6, hover #3F22BF): the hero block, primary buttons (`accent` variant), selected tabs and links on hover, focus rings, text selection and the caret. White text on violet is 8.0:1. Secondary text on violet uses **On-violet Muted** (#D9D2FF, 5.6:1).
- **Violet Soft** (#E9E4FF): the `accent` chip background, with violet text (6.5:1).

### Neutral
- **Paper** (#F6F3EC): the page ground (`bg-canvas`), the header and the phone tab bar.
- **Card White** (#FFFFFF): cards, inputs, event cards (`bg-surface`).
- **Sunken** (#ECE7DC) and **Mist** (#E3DCCD): wells, the active nav pill, segmented controls and soft buttons; Mist is their hover.
- **Aubergine Ink** (#1A1033): all primary text (16.3:1 on paper), the `primary` button, the selected segment. **Ink 2** (#3A3152, 10.9:1) for secondary text. **Ink Muted** (#5E5670, 6.2:1 on paper) for metadata and placeholders.
- **Night** (#1A1033, with #241A45 and #140F24): the dark header strip of a pass and other "printed ticket" surfaces, with white text.
- **Hairline** (ink at 14%) and **Hairline Strong** (ink at 28%): every border, divider and card edge.

### Status pills
- **Mint** (#B8F5D4) with **Live Green** (#0F7A4D): live, confirmed, free.
- **Coral** (#FFB8A3) with **Warn Brown** (#8A3A1E, 4.7:1): needs attention, waitlist, drafts.
- **Sun** (#FFE08A): a category accent, ink text only (14:1).
- **Danger** (#B4232C on #FDE2E0, 5.3:1): destructive actions and errors.
- **Gold** (#7A5A00 on #FFF0C4): certificates.

Known issue: Live Green on Mint is 4.4:1, just under the 4.5:1 needed for small text. Use it at 14px semibold or larger, or use ink text on mint.

### Dark mode
Set by adding `.dark` to `<html>`. The ground becomes #140F24, cards #1E1736, ink becomes paper (16.9:1), Ink Muted becomes #B0A8C4 (8.2:1), violet lifts to #6A4BF0 (white text 5.4:1) and the soft tints become deep versions of themselves. White cards and pills that sit on violet stay white with dark text in both modes.

## Typography

Loaded with `next/font/google` in `src/app/layout.tsx`: **Instrument Serif** 400 regular and italic (`--font-serif`, Tailwind `font-display`), **Instrument Sans** 400/500/600 (`--font-sans`, the body default), **IBM Plex Mono** 400/500 (`--font-mono`). System fallbacks are set in `tailwind.config.ts`.

- **Display scale (serif, weight 400):** `text-display-2xl` 48–84px for the homepage hero, `text-display-xl` 36–56px for page titles (`PageHero`) and section headings, `text-display-lg` 28–44px, `text-display-md` 22–28px for event titles on cards. Tight negative tracking, line-height about 1.
- **Italic accent:** wrap one word of a serif headline in `<em>` ("Your hosted *events.*"). One per headline at most.
- **Sans scale:** `text-h3` 22px/600, `text-h4` 16px, `text-lead` 18px, `text-body` 16px (line-height 1.55), `text-small` 14px, `text-micro` 13px.
- **Labels are sentence case,** 14px weight 500 (`.tr-meta`, `.eyebrow`). Never tracked all-caps.
- **Mono** only for pass codes, event codes, times on tickets, money columns and counters (`tabular-nums`).
- Headings use `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- Phone fields are 16px (`pointer: coarse`) so iOS never zooms on focus.

## Layout

- **Shell:** content sits in a centred column of 1200px (`max-w-shell`, 1320px for wide views like the calendar) with a fluid gutter `px-gutter` (20–40px). Long text is capped at 680px (`max-w-prose`).
- **Header:** sticky, 72px, paper background with no blur. Signed in: logo on the left, the five main links as pills in the middle on `md+` (Home, Discover, Calendar, My Passes, Certificates), then search, Host an Event (organizers) or Apply to host (everyone else), notifications and the account menu. Logged out: only the logo, Log in and Sign up, with no menu and no search.
- **Footer:** an inset violet block with the wordmark, the Terms & Conditions link, "Made by Synchronous Labs", the tagline "Many minds. One momentum.", evntcult@gmail.com and the theme switch. No page links.
- **Phones:** below `md` the header collapses to logo, search and avatar, and a fixed **tab bar** with the same five destinations sits at the bottom (paper, 1px top hairline, 60px tabs, the active icon on a faint violet pill, safe-area padding). Sub-pages get a top-left Back button.
- **Sections** are separated by generous space (`py-section`, 88–140px on landing pages) and hairlines, not boxes.
- **Breakpoints** are Tailwind's defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280). Every screen must work at 320px with no sideways scroll.
- Respect `env(safe-area-inset-*)` on the header, tab bar and page sides (notched phones, installed app).

## Elevation & Depth

Flat. The only "shadows" are 1px rings: `shadow-card` is a ring in Hairline, `shadow-raised` / `shadow-pop` / `shadow-float` are a ring in Hairline Strong, and `shadow-button` / `shadow-accent` / `shadow-glow` are `none`. Depth comes from tone instead: paper → white card → sunken well, and violet or night blocks for emphasis. Hover raises nothing; it strengthens the border (`hover:border-line-strong`) or shifts the background to Sunken or Mist.

Focus is a 2px paper gap plus a 2px violet ring (`--focus-ring`); fields use a 1px violet border (`--focus-field`).

## Shapes

- **Radii:** fields and small tiles 10px, small buttons 12px, cards 16px, event cards 20px, sheets 24px, the hero block and big panels 32px, and pills and regular buttons fully round.
- **Pills everywhere small:** nav links, chips, segmented controls and buttons are capsules.
- **Event cards** are white with 20px corners and an inset 4:3 cover (a poster image or the generated `EventArt`), category and status pills, and a serif title. The cover zooms 3% on hover.
- **Passes** look like printed tickets: a night-coloured header strip, a white body, and a monospace code.

## Components

Shared building blocks live in `src/components/ui/`. Use them rather than restyling raw elements.

- **Button** (`Button`, `LinkButton`, `buttonClass(variant, size)`). Variants: `accent` (violet, the main call to action), `primary` (ink), `secondary` (transparent with a 20% ink border), `ghost`, `soft` (sunken), `danger` (red text, border), `light` (white, for use on violet). Sizes: `sm` 36px with 12px corners, `md` 44px and `lg` 48px, both fully round. One `accent` button per view.
- **Chip** tones: `neutral`, `outline`, `accent` (violet on violet-soft), `live` (mint), `warn` (coral), `danger`, `dark` (night), `white`.
- **PageHero:** the masthead for every page. A serif `text-display-xl` title with one italic word, an optional mint/coral/sun/violet pill eyebrow, a one-line muted subtitle, actions on the right, and a hairline underneath.
- **Card** (`.card`): white, 16px, hairline border. `.well` is a sunken 16px area. `.field` is the input style (white, 10px, strong hairline, violet border on focus).
- **Segmented control** (`.ui-seg`): a sunken capsule; the selected item is an ink pill with paper text that slides between options.
- **Switch and checkbox** (`.ui-switch`, `.ui-checkbox`): violet when on; the checkmark draws in.
- **Event card** (`components/landing/EventCard.tsx`) and **PassCard** (`components/dashboard/PassCard.tsx`) as described under Shapes.
- **Logged-out homepage** (`components/landing/PublicLanding.tsx`): a violet 32px-corner hero introducing EvntCult, beside a glimpse of the signed-in home (made-up content, tagged "Example"); then **OnePass** (what it is, with a 5-step timeline from sign-up to door, updates and questions); then **Photo Vault** (an example photo grid with your photos picked out by face identification); then an aubergine "Organizers keep 100%" block (zero platform cut, no middlemen, no hidden fees); then a sign-up close. No real events and no hosting links.
- **Logo** (`BrandLogo`): the lowercase serif wordmark "evntcult" in ink (white on violet), with the pass emblem (`LogoIcon`).
- **Motion:** easing `cubic-bezier(0.22, 1, 0.36, 1)`; durations 160ms (tap), 180–250ms (UI, menus), 550ms (entrances). Buttons press to 98.5%. Entrances are short fades and rises (`Entrance`, `Reveal`). Looping animation is only for things that are genuinely live (the gate scanner line, a live sweep). Everything respects `prefers-reduced-motion`.

## Do's and Don'ts

**Do**
- Use tokens and Tailwind names (`bg-canvas`, `text-ink`, `bg-violet`, `border-line`), never raw hex, so dark mode works.
- Keep one violet call to action per view; put everything else in `secondary`, `soft` or `ghost`.
- Write sentence case, short and plain. Name things by what people do: "Claim your seat in one tap", "Show pass", "Open pass", "Host an Event".
- Give every interactive element a visible violet focus ring and a 44px touch target on phones.
- Check contrast against the numbers above; ink on any pill colour is always safe.
- Build pictures in code (`EventArt`, the coded pass) instead of stock photos or mockup images.

**Don't**
- No gradients, glows, blur, glassmorphism, neon, heavy or coloured drop shadows, or infinite pinging dots.
- No crimson or other new accent colours. Violet is the only strong colour; mint, coral and sun are only for small pills.
- No tracked all-caps labels and no emoji as icons.
- No college, campus, student, fest or club wording in the interface.
- Don't show real event names, dates, venues, people or counts to logged-out visitors; anything real sits behind the login. Labelled examples are fine.
- Don't show "Host an Event" to anyone who isn't a verified organizer. Signed-in people see "Apply to host"; visitors see neither.
- Don't restyle a shared component locally; change it in `src/components/ui/` so every screen stays in step.
