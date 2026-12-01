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

THESIS: A native-feeling iPhone tool: Apple's iOS design language end to end, so a salesperson who uses an iPhone already knows every control. It refuses a custom brand skin on controls.

OWN-WORLD: iOS system palette and system font, grouped inset cells, translucent navigation bar and bottom toolbar, segmented controls, switch, sheet with grabber; light and dark. Kamux green (lime in dark) only as the tint; Kamux logo in the navigation bar.

STORY: The salesperson always sees which car is being checked and how far along they are, answers each check with one tap, and gets one clear verdict and next action.

FIRST VIEWPORT: Check screen: navigation bar with logo, language segmented control and user; translucent progress header with plate, car, timer, count and progress view; photo grid in a cell; bottom toolbar with voice button and prominent Finish.

FORM: Apple Human Interface Guidelines, pinned by the user. seed: none (pinned) "ik wil eigenlijk een volledige apple stijl"

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
