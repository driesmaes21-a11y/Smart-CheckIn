---
name: Kamux Smart Check-in
description: Trade-in check-in web app for Kamux salespeople, built in Apple's iOS design language with Kamux green as the tint.
colors:
  tint-light: "#005834"
  tint-dark: "#a7d500"
  grouped-bg-light: "#f2f2f7"
  grouped-bg-dark: "#000000"
  cell-light: "#ffffff"
  cell-dark: "#1c1c1e"
  label-light: "#000000"
  label-dark: "#ffffff"
  secondary-label-light: "rgba(60,60,67,.78)"
  secondary-label-dark: "rgba(235,235,245,.72)"
  separator-light: "rgba(60,60,67,.29)"
  separator-dark: "rgba(84,84,88,.65)"
  green-light: "#1e7b34"
  green-dark: "#30d158"
  red-light: "#d70015"
  red-dark: "#ff453a"
  orange-light: "#c93400"
  orange-dark: "#ff9f0a"
typography:
  large-title:
    fontFamily: "-apple-system, SF Pro Display, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.1
  headline:
    fontFamily: "-apple-system, SF Pro Text, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
  body:
    fontFamily: "-apple-system, SF Pro Text, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.3
  subheadline:
    fontFamily: "-apple-system, SF Pro Text, system-ui, sans-serif"
    fontSize: "0.882rem"
    fontWeight: 400
  footnote:
    fontFamily: "-apple-system, SF Pro Text, system-ui, sans-serif"
    fontSize: "0.765rem"
    fontWeight: 400
rounded:
  control: "10px"
  cell: "12px"
  capsule: "25px"
  sheet: "16px"
spacing:
  inset: "16px"
  cell-gap: "8px"
  section: "26px"
components:
  button-prominent:
    backgroundColor: "{colors.tint-light}"
    textColor: "{colors.cell-light}"
    rounded: "{rounded.capsule}"
    height: "50px"
  button-tinted:
    backgroundColor: "rgba(0,88,52,.1)"
    textColor: "{colors.tint-light}"
    rounded: "{rounded.capsule}"
    height: "50px"
  cell:
    backgroundColor: "{colors.cell-light}"
    rounded: "{rounded.cell}"
    padding: "12px 16px"
  text-field:
    backgroundColor: "rgba(118,118,128,.12)"
    textColor: "{colors.label-light}"
    rounded: "{rounded.control}"
    padding: "11px 14px"
---

# Design System: Kamux Smart Check-in

## Overview

**Creative North Star: "A native iPhone tool with a Kamux tint"**

The app follows Apple's Human Interface Guidelines so it feels like a native iPhone app: the system font, grouped inset lists, a translucent navigation bar and bottom toolbar, segmented controls for answers, a switch for "Remember me", and a sheet with a grabber for voice notes. Kamux shows up only where Apple puts brand identity: the logo in the navigation bar and on the sign-in screen, and the tint colour on actions, links, selection and progress. The PDF report preview keeps the Kamux report header because it mirrors the document.

**Key Characteristics:**
- System font (SF Pro on iPhone); text scales with the iOS Text Size setting through `-apple-system-body` and rem units.
- Light and dark appearance from `prefers-color-scheme`; reduced motion, reduced transparency and increased contrast are handled.
- Every control is at least 44 pt tall, apart from segmented-control segments (40 pt inside a 44 pt track).

## Colors

iOS system palette, plus Kamux green as the tint (Kamux lime in dark mode).

### Primary
- **Kamux Green** (#005834, light) / **Kamux Lime** (#a7d500, dark): prominent buttons, links, selected chips, progress, icons.

### Neutral
- **Grouped Background** (#f2f2f7 / #000), **Cell** (#fff / #1c1c1e), **Fill** (rgba(118,118,128,.12)): page, list cells, text fields and segmented tracks.
- **Label** and **Secondary Label** (78% opacity, raised from Apple's 60% for 4.5:1 contrast on small text).
- **Separator** (rgba(60,60,67,.29)): 0.5px hairlines inside cells.

### State
- **Green** (#1e7b34 / #30d158), **Red** (#d70015 / #ff453a), **Orange** (#c93400 / #ff9f0a): answers, verdict and finding categories. The light values are Apple's increased-contrast variants, darkened where needed to reach 4.5:1.

### Named Rules
**The Tint Rule.** Kamux green marks what you can tap or what is selected; it is never decoration.

## Typography

**Font:** the system font (`-apple-system`), with no custom faces in the app UI.

### Hierarchy
- **Large Title** (700, 2rem): screen titles.
- **Headline** (600, 1rem): questions, sheet title, plate in the progress header.
- **Body** (400, 1rem = 17 pt by default): content and buttons.
- **Subheadline** (0.882rem): hints and secondary values.
- **Footnote** (0.765rem): uppercase section headers, captions.

## Layout

A single column, max 600px, 16px insets and safe-area padding. Section headers sit outside their cells (inset grouped style). On the check screen a translucent progress header sticks under the navigation bar, and a translucent bottom toolbar holds the voice button and Finish.

## Elevation & Depth

Two layers, as in Apple's Liquid Glass model. The content layer is flat: opaque cells on a grouped background. The functional layer floats above it in glass (`backdrop-filter: blur(24px) saturate(1.4)`, a translucent fill, a 0.5px top highlight and a soft shadow): the navigation bar, the floating progress panel, the round voice button and the voice sheet. The bottom toolbar has no bar of its own; a scroll edge effect (blur and fade) sits behind the floating buttons. With Reduce Transparency the glass turns opaque.

## Shapes

10px controls and fields, 12px cells, capsule buttons and chips, 16px top corners on the sheet.

## Components

- **Prominent button:** tint capsule, for the main action of a screen.
- **Tinted button:** 10% tint capsule, for secondary actions such as View Technical Report.
- **Plain button:** tint text, no background, for Back and New Check-in.
- **Segmented control:** for OK / Not OK / Can't check and EN / FI. The selected segment is a raised white pill with coloured semibold text.
- **Switch:** iOS switch for Remember Me.
- **Sheet:** grabber, Close leading, centred title, swipe down, Escape key or scrim tap to close; focus moves in and back.
- **Symbol icons:** own SVG icons drawn in the style of SF Symbols (24 grid, 1.9 stroke, round caps), sized to the adjacent text: camera, document, share, send, back, plus, warning, seal and the mic. SF Symbols themselves may not be used on the web.
- **Floating toolbar:** glass voice button on the leading edge, prominent Finish capsule on the trailing edge.
- **Button budget:** one prominent (filled) button per screen; other actions are tinted or plain.
- **Navigation bar:** back button with the previous screen's name on the leading edge (or the logo on the start screen), an inline title that appears when the large title scrolls under the bar, and an account button on the trailing edge. The account menu (glass popover) holds language, History and Sign Out. Screens push and pop with a horizontal slide (View Transitions); a swipe from the left edge goes back.
- **Sheet detents:** the voice sheet rests at medium (about 58% of the screen) and expands to large when dragged up, scrolled or typed in.
- **Feedback:** section headers show "x of n" and a green check when complete; completing a section shows a glass HUD for 1.8s; the chosen segment pops; OBD and PDF show an activity indicator.
- **History:** a grouped list (risk dot, plate, car, date, mileage, risk level, chevron); recent items on the start screen; empty state with an icon and one action; destructive actions are plain red buttons with a confirmation.
- **Photo viewer:** full-screen black viewer with Close, title, and a bottom bar with Retake, Mark Up and Delete. Delete shows an Undo toast for 5 seconds. Mark Up offers Pen and Circle in system red (#ff3b30) plus Undo; Done burns the marks into the photo.
- **VIN scanner:** a scan button inside the right edge of the plate/VIN field opens a full-screen camera with a 4.6:1 frame and a dimmed surround. Status text in Kamux lime under the frame; on a hit the frame turns lime, the camera pauses and a floating sheet shows the VIN in SF Mono (editable) with the decoded make and model year, plus Use This VIN and Scan Again.
- **Decoded-VIN notice:** for a VIN outside the demo database, an info panel (fill background, info icon) inside the vehicle card explains what was decoded and which demo profile applies, with an optional online lookup button and its source line.
- **OBD card:** one prominent Connect OBD Adapter button (Bluetooth symbol) above a tinted Use Demo Data button; where Web Bluetooth is missing, an info panel explains why and only the demo button shows. Progress uses the activity indicator with the current step; errors are red text with Try Again; results list codes, readiness, voltage, odometer and the car's VIN (SF Mono) with a red mismatch warning. A collapsible adapter log sits at the bottom.
- **Verdict cell:** state-tinted header with a large title, then the next action and the totals.

## Do's and Don'ts

- Do keep brand colour to the tint; let the system palette do the rest.
- Do test both appearances and the largest text size.
- Don't put blur on content cells; only on bars that float over content.
- Don't restyle the PDF report from here.
