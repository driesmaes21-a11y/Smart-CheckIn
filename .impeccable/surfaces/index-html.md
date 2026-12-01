---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Smart Check-in app (index.html)

Scope: the whole app UI (login, vehicle start, check-in, voice sheet, result, report screen). Mode: Operate. The PDF (pdf.js) is out of scope and stays unchanged.

Audience and task: Kamux salesperson on the lot, iPhone, one hand, daylight. Look up a car, run checks, photos, OBD, voice notes, see the risk verdict, export the PDF.

Constraints: all functions, EN/FI, Kamux green/lime and Barlow are binding. Static single file, offline.

## Direction contract

THESIS: The interface is the lime windscreen sticker every car on a Kamux lot wears: big italic plate and numbers on a die-cut lime field. One sticker follows the car through the flow (vehicle card, docked progress sticker, verdict sticker). It refuses the grey iOS settings-list the app had become.

OWN-WORLD: Committed palette. Dark green shell (header, login, bottom action bar), a light neutral ground for daylight reading, white work cards with a hairline. Lime is reserved for the sticker and for "done". Barlow for all UI text and data; Barlow Condensed ExtraBold Italic caps only for the plate, the sticker numbers, screen titles and the verdict. Small 4-6px radii like die-cut corners; one soft offset sticker shadow. Red/orange only for risk.

STORY: The salesperson sees which car they are on at every moment, how far they are, and what still blocks a complete report; then gets one clear verdict and next action.

FIRST VIEWPORT: Check screen: green header; under it a sticky lime sticker with plate (large italic), car name, answered x/y, timer and a segmented progress track; then the photo grid; bottom green bar with count and Finish. Start screen: title, plate search, then the vehicle sticker card with the plate huge and the check-in mix; primary action at the bottom.

FORM: Kamux lot windscreen sticker, my top-ranked grounded candidate (position 1), chosen by the user over the assigned roll. seed:bd6551aca7af5834

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
