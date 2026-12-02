# Kamux Smart Check-in: project overview

Student concept by BIPKamux-2 (SEAMK BIP 2026), presented to Kamux. Demo data only; not an official Kamux tool.
Status as of 2 December 2026 (after pull request #5).

## 1. What it is

A phone web app (PWA) that a Kamux salesperson uses while taking in a used car on the lot. It replaces the paper or spreadsheet technical intake report. The salesperson signs in, enters the plate or VIN and the mileage, reads the car's fault codes, works through a checklist and takes photos. They can also record voice notes. At the end they sign off and get a PDF technical report.

**Users:** Kamux salespeople with no technical background. They stand next to the car, often hold the phone in one hand, work outdoors in changing light and may wear gloves.

**Main idea:** the checklist is not generic. Besides the standard questions it asks about the problems that are known for this model, model year and engine. In the real tool these would come from Kamux's own defect database; in the demo they are example data.

**Principles:**
1. Nothing gets forgotten: unchecked items and missing photos are flagged before sign-off.
2. No technical knowledge needed: plain language, one clear next step.
3. Built for the lot: large touch targets, high contrast, works one-handed and offline.
4. The app and the report are one system: what is on screen ends up in the PDF.

## 2. Where it runs

- Hosted on **GitHub Pages** from the `main` branch of `driesmaes21-a11y/Smart-CheckIn`. There is no build step.
- On iPhone: open the link in Safari, then Share > Add to Home Screen. The app then runs full screen and works offline after the first visit.
- Languages: English and Finnish (EN/FI switch in the account menu). Speech recognition for voice notes is English only.

## 3. User flow (screens)

1. **Sign in.** The Demo button fills in a demo account (Aleksi Virtanen, Kamux Seinäjoki, KMX-SP-0417; or Emma Laine, Kamux Tampere, KMX-SP-0233). There is also a "Remember me" switch.
2. **Start: vehicle and mileage.**
   - Enter the plate or VIN, or tap one of the 3 demo cars.
   - The scan button in the field opens the camera VIN scanner.
   - Enter the mileage.
   - Read the car with OBD, either from a real Bluetooth adapter or with demo data.
   - Recent check-ins are listed at the bottom.
3. **Check.** The checklist is grouped by section: Documents, Exterior, Interior, Engine bay, Test drive.
   - Each question is answered OK, Not OK or Can't check, and can have several photos.
   - A floating progress panel sits at the top and a voice-note button at the bottom.
   - Finish opens a review of unchecked items and missing required photos.
4. **Result.** Verdict (risk level), findings with estimated repair costs, the next action and sign-off.
5. **Report.** The technical report on screen, with PDF export and sharing.
6. **History.** Saved check-ins on the device. You can open, delete or clear them.

### Demo vehicles

| Plate | Car | VIN | Notes |
|---|---|---|---|
| ETS-625 | Audi A3 Sportback e-tron (2015, plug-in hybrid) | WAUZZZ8V1GA015268 | 174,000 km, demo OBD codes |
| SRA-461 | Volkswagen Golf 1.4 TSI | WVWZZZAUZFP579141 | petrol |
| YNB-113 | Polestar 2 | YSMVSEGE1PL157998 | 69,000 km, electric: no engine oil question |

### Checklist

- **13 standard questions**:
  - documents (2)
  - exterior (4)
  - interior (3)
  - engine bay (2, one of them the engine oil level and condition, with a dipstick photo)
  - test drive (2)
- **Model questions** from the profile in the demo database (known problems for that model, model year and engine).
- **Mileage questions:** clutch from 100,000 km (manual gearbox only), suspension from 150,000 km, oil service from 200,000 km.
- Questions marked "engine only" are skipped for electric cars.

## 4. Features

### Design (Apple iOS style)
- Follows Apple's Human Interface Guidelines:
  - system font and grouped inset lists
  - segmented controls for answers, an iOS switch, and sheets with a grabber
  - light and dark appearance
  - support for Reduce Motion, Reduce Transparency and Increase Contrast
- **Liquid Glass**, a translucent blurred layer, is used only on the floating layer: the navigation bar, the progress panel, the voice button and the sheet.
- Kamux identity:
  - logo and app icon
  - Kamux green (#005834) as the tint in light mode, Kamux lime (#a7d500) in dark mode
- Accessibility: touch targets at least 44 pt, text contrast at least 4.5:1, text scales with the iOS text size setting.
- Own icons drawn in the style of SF Symbols. SF Symbols themselves may not be used on the web.
- The PDF keeps the Kamux report look (dark green, lime, Barlow font).
- Full design rules: `DESIGN.md`. Product context: `PRODUCT.md`.

### Navigation and feedback
- iOS-style navigation:
  - back button with the previous screen's name
  - a large title that shrinks into the bar when you scroll
  - swipe from the left edge to go back
  - horizontal slide between screens
- Account menu with language, History and Sign out.
- The voice-note sheet opens half height and expands to full height when dragged up or when you type.
- Feedback:
  - each section shows "x of n" and a check mark when complete
  - a short confirmation (HUD) appears when a section is done
  - the chosen answer pops
  - a spinner shows during OBD reads and PDF export

### Photos
- Several photos per question, shown as thumbnails with an "Add another photo" button.
- Fixed angle photos of the car: 8 angles around the car, dashboard with odometer, engine bay and underside (front and rear, on ramps).
- Full-screen photo viewer:
  - retake
  - mark up with a red pen or circle (the marks are burned into the photo)
  - delete with Undo
- **Photo notes in the report and PDF** prevent confusion:
  - OK (green): "Checked: OK. This photo is evidence of the check, not a fault."
  - Not OK (red): "Shows a fault: Finding n."
  - Can't check (orange): "Could not be fully checked."

### Check-in history
- Each finished check-in is saved on the phone in the browser database (IndexedDB), photos included.
- A list shows a risk dot, plate, car, date, mileage and risk level. Check-ins can be reopened or deleted.
- Data stays on that device and browser only. There is no server and no sync between phones.

### VIN scanner and decoding
- The scanner reads:
  - the **barcode** on the windscreen or door sticker, using the ZXing library
  - the **printed VIN**, using Tesseract OCR
- Both libraries load from jsDelivr on first use.
- Every VIN is validated (17 characters, no I/O/Q; the check digit is checked where it applies).
- A VIN outside the demo database is decoded **offline** (`demo-db.js`):
  - make: about 70 manufacturers
  - model: VW Group (Audi, VW, Škoda, SEAT), Mercedes-Benz and Tesla
  - model year: only for makes that record it in European VINs; for the others the app asks the user to check the registration document
  - country of manufacture
- Optional **online lookup** via NHTSA vPIC:
  - free, run by the US government
  - the VIN is sent to that service
  - gives limited detail for European cars
- No free European VIN database without registration was found:
  - vindecoder.eu needs an account and offers 20 free lookups
  - Traficom open data has no VINs
  - freevindecoder.eu has no API a browser app can use

### OBD (Bluetooth)
- Connects to **Bluetooth Low Energy ELM327** adapters through Web Bluetooth. Reads:
  - stored fault codes
  - readiness monitors
  - the check-engine light
  - battery voltage
  - the car's VIN, with a warning if it differs from the check-in
  - the odometer, where the car reports it
- A demo list of 25 common fault codes has EN/FI descriptions and example repair costs. Unknown codes get a generic description.
- **Limitation:** Safari on iPhone has no Web Bluetooth, so the app explains this and offers the demo data instead. It works in Chrome on Android and computers, and in the **Bluefy** browser on iPhone.
- Not yet tested with a physical adapter or a real car.
- A collapsible adapter log helps with troubleshooting.

### Voice notes and report
- Speech recognition (English) turns spoken notes into text. The text can be edited.
- PDF export uses jsPDF and contains the vehicle data, OBD results, findings with costs, answers, photos with notes, the voice notes and the sign-off.

## 5. Technical structure

| File | Contents |
|---|---|
| `index.html` | The whole app: HTML, CSS and JavaScript inline (about 1,600 lines). Screens, questions, EN/FI texts, scanner, OBD, history |
| `demo-db.js` | Demo database `window.KMX_DB`: model profiles with known problems, the 3 demo cars, the VIN decoding tables (WMI, model codes, countries) and the fault codes |
| `pdf.js` | PDF report built with jsPDF |
| `sw.js` | Service worker for offline use (cache `sci-v13`; raise the number on every release so phones load the new version) |
| `manifest.json` | PWA installation (name, icons, full screen) |
| `DESIGN.md`, `PRODUCT.md`, `.impeccable/` | Design system and product context |
| `.claude/skills/` | The `impeccable` and `apple-design` Claude skills |

**External libraries (loaded only when needed):** jsPDF, ZXing 0.21.3 and Tesseract.js 5.1.1.

**Privacy:** everything stays on the device. Only the optional NHTSA lookup sends the VIN to an external service.

### Changing the data
- To add a car or model profile, edit `demo-db.js`. A profile has make, model, VIN codes (WMI and model codes), years, engine, fuel and a list of known problems.
- New standard questions go **at the end** of the `STD` list in `index.html`, so that saved check-ins keep their answers on the right questions. Add the Finnish text too.

## 6. Development history

| PR | Change |
|---|---|
| #1 | Redesign in full Apple iOS style with Liquid Glass and symbol-style icons |
| #2 | iOS navigation, sheet detents, animation and feedback, check-in history, photo viewer with markup |
| #3 | VIN scanner (barcode and OCR) and demo vehicle database; lighter, smoother screen transitions |
| #4 | Expanded offline VIN decoder; Bluetooth OBD adapter connection |
| #5 | Several photos per question, standard engine oil question, photo notes in the report and PDF |

## 7. Tested and not tested

**Tested automatically** in a headless browser:
- all screens, light and dark
- navigation and transitions (timed)
- history
- photos, the viewer and undo
- the VIN scanner with a simulated camera
- the VIN decoder with sample VINs from 8 makes
- OBD against a simulated ELM327 adapter (5 scenarios)
- PDF export
- EN/FI texts complete

**Not tested yet:**
- a real iPhone in daylight on a car lot
- the camera scanner on a real car
- a physical OBD adapter
- the live NHTSA service

## 8. Ideas for next steps

- Test with a cheap BLE ELM327 adapter (Vgate iCar Pro BLE or similar) in Bluefy or Chrome on Android.
- User test with a salesperson: time per check-in, what gets missed.
- In a real version:
  - connect to Kamux's defect database and a licensed VIN service
  - add central storage of reports
  - add sign-in through Kamux accounts
- Optional: more model profiles, Finnish speech recognition.
