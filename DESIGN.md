---
name: Kamux Smart Check-in
description: Trade-in check-in app for Kamux salespeople, styled after the lime windscreen sticker on every car on the lot.
colors:
  kamux-green: "#005834"
  kamux-green-deep: "#004428"
  sticker-lime: "#a7d500"
  lime-wash: "#f3fadc"
  pass-green: "#2f7d0c"
  pass-wash: "#eaf5dd"
  lot-ground: "#eef0ec"
  card-white: "#ffffff"
  hairline: "#d6dbd5"
  hairline-soft: "#e7eae5"
  ink: "#14201a"
  muted-ink: "#56625b"
  risk-red: "#c8102e"
  risk-red-wash: "#fdebee"
  risk-orange: "#b45200"
  risk-orange-wash: "#fff1e0"
typography:
  display:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "52px"
    fontWeight: 800
    lineHeight: 1
  headline:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "34px"
    fontWeight: 800
    lineHeight: 1
  title:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "20px"
    fontWeight: 800
    lineHeight: 1
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "6px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "28px"
components:
  button-primary:
    backgroundColor: "{colors.kamux-green}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.sm}"
    height: "54px"
  button-sticker:
    backgroundColor: "{colors.sticker-lime}"
    textColor: "{colors.kamux-green-deep}"
    rounded: "{rounded.sm}"
    height: "54px"
  button-secondary:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    height: "46px"
  card:
    backgroundColor: "{colors.card-white}"
    rounded: "{rounded.md}"
    padding: "16px"
  sticker:
    backgroundColor: "{colors.sticker-lime}"
    textColor: "{colors.kamux-green-deep}"
    rounded: "{rounded.md}"
    padding: "18px 16px 16px"
  input:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
---

# Design System: Kamux Smart Check-in

## Overview

**Creative North Star: "The Lot Sticker"**

Every car on a Kamux lot wears a lime windscreen sticker with a big italic number on it. The app makes that sticker its one signature: the vehicle card on the start screen, the docked progress strip during the check-in, and the verdict on the result screen are all the same die-cut lime (or risk-coloured) field with the plate set huge in Barlow Condensed italic caps.

Around the sticker the app is a calm working tool: a dark green shell (header, login, bottom action bar), a light neutral ground for reading outdoors in daylight, and white cards with a hairline. It's made for one hand, in the open air, by someone without technical training.

**Key Characteristics:**
- One sticker per screen, always tied to the car or its verdict.
- Dark green shell, light ground, white work cards.
- Condensed italic caps only for the plate, numbers, titles and the verdict; Barlow for everything you read or tap.
- Large targets (46-54px), state shown with colour plus a check mark.

## Colors

Committed Kamux palette: green owns the shell, lime owns the sticker and "done", red and orange appear only for risk.

### Primary
- **Kamux Green** (#005834): header, login screen, bottom bar, primary buttons, headings.
- **Kamux Green Deep** (#004428): text on lime.

### Secondary
- **Sticker Lime** (#a7d500): the sticker field, the selected plate chip, the Finish and Sign-in actions, focus rings.
- **Lime Wash** (#f3fadc): voice drafts, the test-drive brief and voice notes, the total row.

### Neutral
- **Lot Ground** (#eef0ec): page background.
- **Card White** (#ffffff): work cards and inputs.
- **Hairline** (#d6dbd5) and **Hairline Soft** (#e7eae5): card borders and row dividers.
- **Ink** (#14201a) and **Muted Ink** (#56625b): body text and secondary text.

### State
- **Pass Green** (#2f7d0c), **Risk Red** (#c8102e) and **Risk Orange** (#b45200), each with its wash: the OK / Not OK / Can't check answers, the verdict sticker and finding categories.

### Named Rules
**The One Sticker Rule.** Lime fields belong to the car or to completion. Never use lime as decoration on a card that isn't the sticker.
**The Risk Only Rule.** Red and orange mean risk or a blocked check, nothing else.

## Typography

**Display Font:** Barlow Condensed ExtraBold Italic (self-hosted TTF)
**Body Font:** Barlow Regular and SemiBold (self-hosted TTF)

**Character:** The condensed italic is Kamux's own signage voice; Barlow keeps forms and data plain and readable.

### Hierarchy
- **Display** (800 italic caps, 44-54px, 1.0): the plate and the verdict.
- **Headline** (800 italic caps, 34px): screen titles.
- **Title** (800 italic caps, 20px): section headings.
- **Body** (400/600, 17px, 1.4): questions, values, buttons.
- **Label** (600, 14px): field labels, hints, counts.

### Named Rules
**The Signage Rule.** Condensed italic never goes on a control label, a field or a sentence; plate chips, the timer and sticker numbers are the only exceptions.

## Layout

A single centred column with a max width of 560px and 16px side gutters (safe-area aware). Section headings sit 28px above and 10px below their content. On the check screen the sticker docks under the header (sticky) and a dark green action bar is fixed at the bottom; the voice button floats above it on the right. On phones, report tables collapse into labelled stacks.

## Elevation & Depth

Mostly flat with hairline borders. A single soft "sticker lift" shadow raises the stickers and lime actions off the ground; the shell bars and the voice sheet carry larger soft shadows.

### Shadow Vocabulary
- **Sticker lift** (`0 1px 0 rgba(0,40,20,.06), 0 6px 16px -6px rgba(0,40,20,.22)`): stickers, the selected chip, lime buttons.
- **Shell** (`0 -8px 20px -10px rgba(0,40,20,.45)`): the bottom action bar.
- **Sheet** (`0 -10px 40px rgba(0,0,0,.2)`): the voice sheet.

## Shapes

Small die-cut radii: 4px for controls, 6px for cards and stickers, 12px only on the top of the bottom sheet. The login label sticker sits at a -2deg tilt, the only rotated element.

## Components

- **Buttons:** primary dark green, sticker lime for the final action of a screen, secondary white with a hairline. Pressing scales them to 0.97.
- **Answer group:** three equal buttons. The selected one fills with its state colour and gets a check mark.
- **Plate chips:** condensed italic plates; the selected one turns into a lime sticker.
- **Cards:** white, 1px hairline, 6px radius, 16px padding. Never nested; the vehicle sticker holds one white data panel.
- **Photo tiles:** grid of angle diagrams; a taken photo shows a green border and a pass wash.
- **Voice sheet:** bottom sheet with a grabber, draggable to close.

## Do's and Don'ts

- Do show which car is being checked on every check-in screen.
- Do pair every state colour with a word or a mark.
- Don't add a coloured bar down one side of a box; use a full border or a wash.
- Don't replace Barlow with the system font.
- Don't restyle the PDF report from here; it keeps its own look.
