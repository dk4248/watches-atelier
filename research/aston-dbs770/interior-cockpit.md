# ASTON MARTIN DBS 770 ULTIMATE COUPE (MY2023): INTERIOR COCKPIT BRIEF FOR A TO-SCALE MODEL
(dashboard, instrument binnacle and TFT cluster, steering wheel, paddles, column stalks, pedals, centre stack and
console with every switch, infotainment, HVAC, audio, overhead items, airbags, door switch packs, power/USB, lighting,
armrest. Seats, belts, door-card trim, carpets, headliner trim, sill plaques are in the sibling report interior-cabin.md.)

STATUS: complete (draft 2, 25 Oct 2026); estimates flagged; see "Gaps and estimates".

## Conventions
- Units mm, kg, degrees. Vehicle frame (OEM body grid): origin on the ground plane, on the car's centre plane, directly
  below the FRONT axle centreline. +X REARWARD (rear axle at x = +2805, nose at x = -915), +Y to the driver's RIGHT,
  +Z UP. Kerb weight, standard ride height.
- The LEFT-hand-drive car is described: the driver sits at y < 0. RHD differences in section 15.
- Tags: [OFF] Aston Martin document or official press photo, [REV] journalist review / dealer / spec aggregator,
  [MEAS] measured from an image or derived from other numbers (arithmetic shown), [EST] engineering estimate (basis
  stated). Confidence H / M / L.
- "SL" = DBS Superleggera (2018-2023; plain "DBS" in MY22-23 in some markets), the parent car. "770" = DBS 770 Ultimate.
  A fact is attributed to the 770 only when the source is about the 770 or carry-over is confirmed (section 1).
- Image coordinates: "IMG-1 d(x, y)" = official 770 interior photo IMG-1 as displayed at 2000 x 1500 (x 1.28 for the
  2560 x 1920 file actually served at the cited URL - corrected from "x 2.56 for the native 5120 x 3840 file": JPEG
  header of https://preview.netcarshow.com/Aston_Martin-DBS770_Ultimate-2024-Interior.fe21421a.jpg reads 2560 x 1920,
  checked 2026-10-25; the d() coordinates and all mm/px scales below are unaffected); "IMG-2 (x, y)", "IMG-3 (x, y)"
  etc. = 1024 x 768 press images. See "Reference images".
- Image scale used for [MEAS]: the 8.0" infotainment screen (assumed 16:9 active area 177 x 100 mm, section 8.1).
  IMG-1: screen active area 312 px wide => 0.567 mm/px at the stack; IMG-2: 154 px => 1.149 mm/px. Parts at other
  depths are scaled with an [EST] depth factor stated in place. Typical uncertainty of [MEAS] sizes: +/-10 %.

## Sources (primary first)
1. [OFF] "DBS 770 ULTIMATE SPECIFICATION" (Aston Martin letterhead document, 6 Mar 2023, 6 pp), APAC press pack mirror:
   https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/DBS%20770%20ULTIMATE%20Specification.pdf
2. [OFF] Press release, 18 Jan 2023 (full DOCX in the same press pack: .../DBS770_Ultimate_Unveil.docx):
   https://www.astonmartin.com/en-us/our-world/news/2023/1/18/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martin-s-super-gt-flagship
3. [OFF] Aston Martin Aftersales Service Policy Letter SPL-30-1754 "DBS 770 Ultimate Essential Aftersales Launch
   Information", 28 Apr 2023 - its "New Features Introduced" list has only power increase and new battery (an
   aftersales-oriented list: it also omits the solid-mounted column and carbon paddles confirmed in src 1/2, so it is
   not an exhaustive change list):
   https://static.nhtsa.gov/odi/tsbs/2023/MC-10236664-0001.pdf
4. [OFF] DBS Superleggera Owner's Guide, 20MY, English (Europe), part no. LY73-19A321-AA, Issue 1 Aug 2019, 330 pp. This
   is the latest DBS owner's guide in Aston's official index (DBSSuperleggera: 19MY, 20MY only; no 770 guide):
   https://www.astonmartin.com/guides/LY73-19A321-AA.pdf ; index API
   https://www.astonmartin.com/api/v1/owner-guides/search?model=DBSSuperleggera . Page refs below are the guide's own
   (e.g. "4.5" = Controls, page 5).
5. [OFF] DB11 Owner's Guide 21MY (MY53-19A321-AA, Apr 2020): same interior dimensions, no CarPlay - used only as a
   cross-check: https://www.astonmartin.com/guides/MY53-19A321-AA.pdf
6. [OFF] DBS Superleggera launch release + Attachment 1 (spec) + Attachment 2 (design), 26 Jun 2018:
   https://www.astonmartin.com/en/our-world/news/2018/6/26/introducing-the-new-dbs-superleggera-two-illustrious-names-one-magnificent-super-gt
7. [OFF] Official 770 press photos (photographer Dominic Fraser, Nov 2022 - Mar 2023):
   IMG-1 https://preview.netcarshow.com/Aston_Martin-DBS770_Ultimate-2024-Interior.fe21421a.jpg (2560 x 1920 as served
   - corrected from 5120 x 3840, see Conventions; cockpit
   from behind the driver's seat, LHD, German-language cluster);
   IMG-2 .../big/DBS770Ultimate_13.jpg (cockpit straight-on), IMG-3 _15 (cockpit 3/4 from the left),
   IMG-4 _16 (steering wheel + right paddle close-up), IMG-5 _17 (PRND/START + HVAC close-up), IMG-6 _18 (armrest
   buckle), IMG-7 _19 (armrest), IMG-8 _14 (seats + console looking rearward), all 1024 x 768 at
   https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/big/
8. [OFF] 770 model-page overlay tiles (archived 26 Feb 2024), tile 4 "Interior jewellery" (buckle) and tile 3
   "Carbon fibre seats": https://web.archive.org/web/2024/https://www.astonmartin.com/en/models/dbs-770-ultimate/models-overlay-page---design-tile-4?m=1
   [link not reachable from the fact-check environment on 2026-10-25 (web.archive.org connection refused/blocked) -
   UNVERIFIED; the tile images themselves are live on astonmartin.com: .../overlays/design/interior-jewellery.jpg
   (980 x 1200) and .../overlays/design/carbon-fibre-seats.jpg, see Reference images]
9. [OFF via syndication] DB11 launch release (Mar 2016), Automotive World copy: 12" full-colour TFT cluster, 8" TFT
   infotainment, rotary control, touchpad (an OPTION on the DB11 at launch: "optional touchpad offering character
   recognition" - added 2026-10-25; standard on the SL per src 6 and on the 770 per src 1): https://www.automotiveworld.com/news-releases/aston-martin-unveils-db11-latest-illustrious-bloodline/
10. [REV] The Drive, DB11 at Geneva 2016 (Reichman: "we use the Daimler TFT screen in the dashboard, but we have placed an
    analog metal binnacle over it"; "crystalline push-button transmission controls"; Quiet Start "red button"):
    https://www.thedrive.com/new-cars/2387/behind-the-scenes-in-geneva-with-the-all-new-aston-martin-db11
11. [REV] Digital Trends, 2019 DBS Superleggera review: "hexagonal steering wheel (with a flat top and bottom)",
    "slender shifter paddles", cluster housing "with winglets that extend toward the driver", "Haptic glass buttons on the
    center console", "non touch-responsive infotainment", 8.0" centre screen, no CarPlay/Android Auto:
    https://www.digitaltrends.com/cars/2019-aston-martin-dbs-superleggera-review/
12. [REV] motor.es, DBS spy photo: dash and console = DB11; new instrument panel in three zones with a round centre:
    https://www.motor.es/noticias/aston-martin-dbs-superleggera-interior-fotos-espia-201847210.html
13. [REV] evo, DBS 770 Ultimate road test (P-R-N-D buttons divided by "that larger start/stop button"; HMI "recognisably
    past-gen Mercedes"; carbon in seat shells, door casings, centre console): https://www.evo.co.uk/aston-martin/dbs/770-ultimate
14. [REV] City AM, DBS 770 Ultimate review ("archaic Mercedes-Benz media system"; no Apple CarPlay / Android Auto):
    https://www.cityam.com/aston-martin-dbs-770-ultimate-review/
15. [REV] Top Gear, DBS Superleggera interior ("For DBS, read DB11"; cramped console; nowhere to slot the key):
    https://www.topgear.com/car-reviews/aston-martin/dbs-superleggera/interior
16. [REV] Automotive Interiors World, 18 Jan 2023 (paddles "located either side of the steering wheel"; Premium Audio
    std, B&O optional): https://www.automotiveinteriorsworld.com/news/displays/aston-martin-dbs-770-ultimate-delivers-revised-yet-classic-in-cabin-experience.html
17. [REV] CarExpert NZ, DBS Superleggera 2019 technology spec (centre display 8.0", touch pad):
    https://www.carexpert.co.nz/aston-martin/dbs-superleggera/2019/technology
18. [REV/photo] Wikimedia Commons, DBS Superleggera Coupe side elevation (frame anchors, section 2):
    https://upload.wikimedia.org/wikipedia/commons/8/8d/2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Side.jpg

======================================================================
## 1. Identity, scope and carry-over (what is 770-specific in the cockpit)
======================================================================
| Item | Value | Tag / source |
|---|---|---|
| Car | DBS 770 Ultimate Coupe, MY2023; 300 Coupes + 199 Volantes = 499; Gaydon; production Q1 2023, deliveries from Q3 2023 | [OFF] src 2 H |
| Cockpit statement | "a dazzling array of fresh design treatments ... while retaining the instantly recognisable cabin environment of the current DBS" | [OFF] src 2 H |
| 770-specific cockpit items | (a) "Carbon Fibre Gearshift paddles are also fitted as standard"; (b) "a tailor-made strap and buckle badge featuring a laser etched DBS 770 Ultimate logo found on the centre arm rest"; (c) "A bespoke trim split ... with contrast colours linked to welt and stitching"; (d) "a new solid mounted steering column" (mounting only, nothing visible) | [OFF] src 2 H |
| 770 standard cockpit spec | Interior Trim "Accelerate - Alcantara / Semi Aniline Leather"; Trim split Monotone; "Contrast Welt and Stitch" (matched to leather = no-cost option); Headlining Black Alcantara; Carpet Black 600GSM; Trim Inlay Piano Black; Interior Jewellery Dark Chrome; "Steering Wheel - Sports - Colour Keyed Leather"; "Infotainment - Touchpad"; "Audio - Aston Martin Premium Audio" | [OFF] src 1 H |
| 770 cockpit options | Trim inlays Dark Tamo Ash / Satin Chopped Carbon / 2x2 Twill Carbon Fibre; jewellery "Dark Chrome and 2x2 Twill Carbon Fibre"; wheels: "Colour keyed leather and Pure Black Alcantara Sports Wheel", "Heated and Colour keyed GT Wheel", "Colour Keyed Leather and 2x2 Twill Carbon Fibre Sports Wheel", "2x2 Twill Carbon Fibre and Pure Black Alcantara Sports Wheel"; Audio "Bang & Olufson Audio" [sic]; Q: tinted carbon interior pack gloss/satin (black, red, blue, green), Q painted trim inlays, "Q Carbon Fibre Steering Wheel - Featuring 12 o'clock Pinstripe Graphic" (only with the 2x2 carbon wheel) | [OFF] src 1 H |
| New electronics for 770 | NONE found: the aftersales launch letter's "New Features" list has only "Power Increase" (760 bhp / 566 kW / 770 PS at 6500 rpm; the 770 spec sheet src 1 prints "770PS / 759bhp / 566kW at 6500rpm" - same output, different bhp rounding) and a new Yuasa 70 Ah L3 AGM battery; workshop, electrical and parts manuals are "DBS" ones. The letter also omits the solid column and carbon paddles, so "no new electronics" is an inference, not a statement by Aston | [OFF] src 3 (letter content H); conclusion [EST M-H] (tag adjusted 2026-10-25) |
| Carry-over conclusion | Dashboard, binnacle and TFT, switchgear, infotainment head unit (Daimler-derived, 8" screen, control dial + touch pad), HVAC, audio hardware = MY22-23 DBS. The DBS shares dash and console with the DB11 except the instrument binnacle | [EST H] from src 1-3, 12, 13, 15 |
| SL launch cockpit spec (2018) | std: Sports Plus seats + "Obsidian Black leather sports steering wheel", Dark Chrome jewellery, Piano Black inlay, automatic temperature control, "Aston Martin premium audio system", "Touch pad", "8.0" LCD screen", DAB/AM/FM, Bluetooth, integrated sat-nav, 360-degree camera; options: "Carbon Fibre steering wheel", "Bang & Olufsen BeoSound audio system", ventilated seats | [OFF] src 6 H |

### 1.1 Differences 770 vs SL in this report's scope
| # | Item | SL | 770 | Source |
|---|---|---|---|---|
| 1 | Gearshift paddles | "Fixed, full-length paddle shifters" (material not stated) | carbon fibre, standard | [OFF] src 6 / src 2 |
| 2 | Armrest | plain leather lid | strap-and-buckle badge, laser-etched "DBS 770 ULTIMATE" | [OFF] src 2, 8 |
| 3 | Trim split / welt / stitch | Designer Specifications | bespoke split, contrast welt + stitch linked | [OFF] src 2 |
| 4 | Standard wheel | "Obsidian Black leather sports steering wheel" | "Sports - Colour Keyed Leather" (same Sports wheel, colour keyed) | [OFF] src 1, 6; same part [EST M] |
| 5 | Steering column | compliant mounts | "solid mounted" (invisible) | [OFF] src 2 |
| - | Everything else (binnacle, cluster, stack, HVAC, infotainment, audio, stalks, airbags) | | identical | [EST H] |

======================================================================
## 2. Cabin package and reference points
======================================================================
### 2.1 Official interior dimensions (SL owner's guide 12.41; DB11 21MY guide gives identical numbers)
| Quantity (SAE-style "effective") | Coupe | Tag |
|---|---|---|
| Front effective headroom | 980 mm (38.5 in) | [OFF] src 4, 5 H |
| Front effective leg-room | 1145 mm (45 in) | [OFF] H |
| Front effective shoulder-room | 1380 mm (54 in) | [OFF] H |
| Rear effective headroom | 635 mm (25 in) | [OFF] H |
| Couple distance ("distance between the hip point for the rear occupant and the hip point for the front seat occupant") | 635 mm (25 in) | [OFF] H (printed in both guides; agrees with the side-photo estimate below) |
| Rear effective shoulder-room | 1235 mm (48.5 in) | [OFF] H |

### 2.2 Exterior anchors (official + side photo src 18)
Wheelbase 2805, front overhang 915, length 4715, height 1285 (770 sheet) [OFF H]. In the side photo (displayed 2000 px
wide) the wheel centres are at px 398 and 1577 => 2805 / 1179 = 2.379 mm/px near the body side; ground at py 650.
x = (px - 398) * 2.379, z = (650 - py) * 2.379 [MEAS M, +/-30 mm]:
| Point | px | x | z |
|---|---|---|---|
| A-pillar foot (screen/pillar meets the wing) | (705, 262) | 730 | 923 |
| Front lower corner of the door glass | (790, 262) | 933 | 923 |
| Beltline along the door | py 262 | - | ~920 |
| Rear edge of door glass / B-pillar | px 1290 | 2122 | - |
| Roof highest point | (1150, 117) | ~1790 | 1268 (official 1285) |
| Rear quarter glass rear tip | px 1470 | 2550 | ~1060 |

### 2.3 Driver reference points (LHD) - estimates with derivation
| Point | x | y | z | Tag and derivation |
|---|---|---|---|---|
| Driver H-point (design seat position) | 1890 | -380 | 370 | [EST M/L]. x: rear passengers sit under the rear quarter glass (H-point x ~2450-2550); minus the official couple distance 635 => 1815-1915; also ~230 ahead of the B-pillar (2122), normal for long-door coupes. z: effective headroom 980 - 102 (SAE allowance) = 878 along a line 8 deg off vertical => headliner ~870 above the H-point; headliner at x ~2000 is ~1240 (roof 1268-1285 minus ~35 skin + headliner) => z ~370. y: shoulder room 1380 and a ~260-wide console => seat centrelines ~ +/-380 |
| Passenger H-point | 1890 | +380 | 370 | mirror [EST M/L] |
| Accelerator heel point (AHP) | ~1020 | ~-360 | ~180 | [EST M]: leg-room 1145 - 254 (SAE L33 allowance) = 891 H-point to ankle pivot; H30 (H-point over heel) ~190 for a low GT => horizontal ~870 |
| Steering-wheel centre (on the airbag face) | ~1450 | -380 | ~790 | [EST M]: typical sports-GT package: ~440 ahead of the H-point, ~610 above the AHP; IMG-1/IMG-2 show the rim top cutting the lower third of the binnacle, consistent with the eye point below |
| Column / wheel-plane angle | column ~22 deg above horizontal (wheel plane leans 22 deg from vertical, top towards the driver) | | | [EST M] (rim aspect in IMG-2 390/407 = 0.96 is consistent with a near-axial camera) |
| Column adjustment | electric reach + rake, memory, easy-entry tilt-away | | | [OFF] src 4 3.8-3.9; ranges not published |
| Driver's eye (mid eyellipse) | ~1930 | -380 | ~1020 | [EST L]: ~650 above the H-point at ~25 deg back angle; ~100 above the 920 beltline (Autocar: view is "letterbox-like") |

======================================================================
## 3. Dashboard (instrument panel) architecture
======================================================================
### 3.1 Layers (front to back, top to bottom)
| Layer | Shape / position | Material, finish, colour (770 std) | Tag |
|---|---|---|---|
| Dash top (defroster plane) | Long, nearly flat, gently domed shelf from the windscreen base (centre ~x 650-750, z ~900) back to the binnacle and screen (~x 1150); falls to the A-pillars and wraps round into the door cappings | Alcantara-look napped surface on the photo cars (std trim is Alcantara + semi-aniline leather; exact panel split not published) | [MEAS M] IMG-1/2; [OFF] src 1; split [EST M] |
| Defrost grilles | two long slots at the screen base, one either side of centre (seen as reflections IMG-1 d(700-1140, 330) and d(1450-1720, 330)) | black plastic | [MEAS M] |
| Dash-top speaker grilles | centre grille (round, ~Ø 110) on the centreline ahead of the screen (IMG-1 d(1340, 400)); a tweeter grille at each A-pillar base (IMG-1 d(480, 450) driver side) | dark perforated grille | [MEAS M]; speakers [OFF] src 4 8.3 |
| Binnacle hood ("hooded Sports binnacle") | driver side; cowl ~375 wide across its two forward-pointing "winglets" at the outer top corners (IMG-1 d(530,455), d(1110,455)); top edge a shallow arc; rises ~60-80 above the dash top; TFT recessed ~60-80 inside | covered in the dash trim (Alcantara/leather), contrast stitch round the winglet edges (photographed light blue) | [OFF] src 6 ("A hooded Sports binnacle shrouds the recessed instruments"); [REV] src 11 ("winglets that extend toward the driver"); size [MEAS M]: 610 px / 485 px x 300 mm TFT = 377 |
| Driver fascia | from the binnacle down round the column shroud to the knee bolster; carries the driver outboard vent; lamp switch / EPB at its lower left (not visible in any photo found) | leather, contrast welt | [MEAS M]; switch location [EST L] |
| Outboard vents | one at each dash end (section 3.3) | teardrop surround in the inlay material (carbon on photo car) | [MEAS M] |
| Centre stack ("waterfall") | one continuous sweep from the screen down to the console, framed both sides by raised "wings" that continue as the console sides | stack face: matte leather (PRND band) + gloss-black glass-look panels with Dark Chrome frames; wings in inlay material (2x2 twill carbon on photo car; Piano Black std) | [REV] src 10 ("waterfall-style center console"); [MEAS H] IMG-1/2/5 |
| Passenger fascia | broad plain panel sweeping out from the stack top to the passenger door; seamless passenger airbag door above; no glovebox (8.6); PAD key switch + airbag label on the passenger END face of the dash (visible with the door open) | Alcantara/leather, inlay band | [OFF] src 4 3.16, 3.20; [MEAS M] IMG-3 |
| Knee bolster | below the column, houses the driver knee airbag | leather | [OFF] src 4 3.10 |
| Kick panels / footwells | carpet-trimmed; house the 165 mm woofers (section 9) | carpet | [OFF] src 4 8.3; trim [EST] |

Stitch lines / welts [MEAS M IMG-1, IMG-7, IMG-8]: contrast welt + stitch along the stack/console side wings
(IMG-1 d(1700-1790, 600-1400): a single bright welt line), along the door top, round the binnacle winglets, two
parallel welt lines along the console side panels and round the armrest lid. Colour = customer choice (770 photo
car: light blue on dark green). Stitch: ~4 mm pitch, saddle-style on the armrest strap [MEAS L IMG-6].

### 3.2 Overall dash dimensions
| Quantity | Value | Tag |
|---|---|---|
| Width between door cards at shoulder | ~1380-1500 | [OFF] shoulder room 1380 |
| Dash top height near the binnacle | ~880-920 | [EST M] |
| Binnacle hood top | ~960-980 | [EST M] (below the ~1020 eye) |
| Centre stack width | ~235 at the PRND row; ~200 at the function panel; ~210 screen housing | [MEAS M] IMG-2: 205 px x 1.149 = 236; IMG-1: 430 px x 0.567 = 244 |
| Stack face length (screen top to console) | ~590 along the slope; ~420 projected height in IMG-2 (365 px x 1.149) | [MEAS M] / [EST M] |

### 3.3 Air vents: count, shape, position
| Vent | Count | Shape / size | Position (x, y, z) | Control | Tag |
|---|---|---|---|---|---|
| Centre face vents | 2, side by side under the screen | rounded-rectangle openings ~90 x 52 each (IMG-1 175 x 90 px x 0.567 = 99 x 51; IMG-2 77 x 46 px x 1.149 = 88 x 53), ~25 gap; horizontal vanes + one vertical-axis vane bar carrying a round knob (~Ø 22) at the centre of each; shared surround ~240 x 75 in the inlay material | x ~1200, y +/-60, z ~800 | knob (A): push up/down = vane angle, left/right = vent angle, rotate = open/close | [OFF] src 4 6.8 (functions); [MEAS M] sizes |
| Outboard face vents | 2, one at each dash end | rounded trapezoid ~95 x 70 opening in a teardrop/lozenge surround ~150 x 110; horizontal vanes; centre knob | x ~1250, y ~ +/-690, z ~800 | same knob | [MEAS M] IMG-1/2 driver side (IMG-2 (280-330, 340-400)), passenger by symmetry (seen IMG-3 (1000, 220)) |
| Windscreen defrost | 2 slots | ~350 x 15 | x ~800, y +/-220, z ~905 | DEMIST | [EST M] |
| Side-window demist | 2 | small slots at the dash ends | x ~1150, y +/-720, z ~880 | - | [EST M] |
| Footwell outlets | 2 | under the dash | x ~1250, z ~350 | air distribution | [EST L] |
No rear-seat vents in the SL/770 photos [EST M].

======================================================================
## 4. Instrument binnacle and TFT cluster
======================================================================
### 4.1 Hardware
| Item | Value | Tag |
|---|---|---|
| Display | Daimler-sourced full-colour TFT LCD; DB11 = "12" TFT". DBS keeps the TFT but adds its own three-window binnacle mask ("winglets"), unlike the DB11's single flat panel under a metal binnacle (the DB11 comparison is not confirmed by any source read: The Drive only says the DB11 has "an analog metal binnacle" over the Daimler TFT; motor.es only describes the DBS as three zones with a round centre - treat the DB11 contrast as [EST L], 2026-10-25) | [OFF] src 9 (DB11 12"); [REV] src 10, 11, 12. DBS size not separately published => 12" class [EST M] |
| Visible display width | ~300 mm across the three windows | [MEAS M]: cluster/wheel width ratio 0.60 in both IMG-1 (485/815) and IMG-2 (244/407); x 365 mm wheel x depth factor ~1.36 (cluster ~950 mm vs wheel ~700 mm from the camera) = 298 |
| Mask windows | CENTRE: circle ~Ø 115 (0.39 of the width) inside a raised polished ring bezel (IMG-4 shows a chrome ring) that stands slightly proud of the side windows; LEFT and RIGHT: trapezoids ~85 wide x ~60 tall, upper edges sloping down outward, lower edges straight, inner edges curving round the circle | [MEAS M] IMG-1/2/4 |
| Position | centred on the driver line y = -380; screen centre x ~1180, z ~865; face tilted ~15-20 deg back | [EST M] |
| Moving parts | NONE (no physical needles; everything is graphics) | [OFF] src 4 4.4 (all items are display items); [MEAS H] IMG-1/2/4 |
| Cooling | the cluster has its own fan (IP fuse F1 "Instrument Cluster Fan") | [OFF] src 4 12.24 |
| Brightness | twilight sensor at the top of the windscreen dims it at dusk; manual dimming with the illumination dial (A) | [OFF] src 4 4.19 |

### 4.2 Layout of the three windows (as in IMG-1/2/3, normal driving, km/h, German menu)
Owner's-guide item numbers [OFF src 4 4.4] mapped onto the press photos [MEAS M]:
| Zone | Element | Graphic | Live data |
|---|---|---|---|
| LEFT window | [1] coolant temperature gauge + [2] fuel gauge (+ in Sport+ only: transmission temperature gauge (C)) | THREE short HORIZONTAL BAR GAUGES stacked (IMG-1 d(600-690, 545/572/595)), each with a small pictogram at its left end and scale ticks/numbers above; white/grey bars on black (IMG-1 shows three bars, i.e. Sport+ layout [MEAS M]) | coolant temp, fuel, (gearbox temp) |
| | [5] CLOCK | "12:35pm" bottom-left, white, ~5 mm digits | local time (12 h + am/pm or 24 h) |
| | [8] ADS damping mode | small round red badge with damper pictogram, bottom right of the left window (IMG-1 d(692, 630)) | GT / Sport / Sport+ |
| | warning lamps: EPB fault, EPB applied, lamp failure, seat belt, ORC (airbag), EPAS, engine MIL, tyre pressure, ESP, ABS, brake | left window | event |
| | "ESP TRACK" / "ESP OFF" | left window | ESP state |
| CENTRE circle | [3] TACHOMETER (RPM x 1000) | needle-less: a coloured ring band round the outside (red in IMG-1/2/4), white numerals 0-8 inside it; scale runs CLOCKWISE from 0 at 6 o'clock (180 deg from 12) through 6 at 12 o'clock to 8 at ~2 o'clock (58 deg); ~29.75 deg per 1000 rpm; numerals 6-8 red; "RPM x1000" tiny legend at the bottom | rpm; the scale "Changes to speedometer when cruise control is set" [OFF src 4 4.4] (corrected from "cruise control / limiter is active [OFF 5.9]": the guide mentions cruise control only; limiter behaviour undocumented [EST L]) |
| | [7] COMBINED SPEEDOMETER AND GEAR INDICATOR | in the dark inner disc: large digital speed ("0"), "KM/H" below, a "P R N D" strip with the active letter larger/brighter, gear numeral ("1") at the bottom | speed; P/R/N/D; actual gear (D1, D2 ... M1-M8 in Touchtronic), target gear during a shift, "3 ^" upshift hint |
| RIGHT window | [4] INSTRUMENT CLUSTER MENU | vertical list, active entry in a rounded white outline box: "Navi / Radio / Media / Telefon" (IMG-3) with a small down-arrow | Trip / Navi / Radio / Media / Telephone / Service / Settings |
| | [6] DRIVE MODE | small round red badge with "S" (IMG-1 d(945, 630)) | GT / Sport / Sport+ |
| | [9] OUTSIDE TEMPERATURE | "21°C" bottom-right | ambient |
| | warning texts, ADS pop-up at ignition-on, TPMS view, park-assist prompts, "Key Not Found" | right window | event |
Tach angles [MEAS L from IMG-1 numeral positions about the dial centre d(820, 585)]: "2" 246 deg, "3" 276, "4" 303,
"5" 334, "6" 0, "7" 31, "8" 58 (clockwise from 12). Max engine speed 7200 rpm [OFF src 4 12.41]; maximum power at
6500 rpm [OFF src 1]. Whether the ring colour changes per drive mode (red only in Sport+?) is not documented [EST L].
Fonts: Aston's own sans-serif UI face on Daimler hardware ("we have created our own custom graphics for every
interface" [REV src 10]).

### 4.3 Menus (right window) [OFF src 4 4.12-4.15]
Trip (From Start, From Reset, Odometer, Range/Consumption) - Navi (next turn or heading) - Radio (station list) -
Media (track, source) - Telephone (network, contacts, call status) - Service (Messages, Tyre Pressure, Service
Reminder) - Settings (Assistance: ESP ON / TRACK / OFF, Blind Spot Assist ON/OFF; Instrument Cluster: Miles/Km,
MPG / L/100km; Factory settings). Driven by the RIGHT thumbwheel (roll = scroll, press = OK), MENU HOME, MENU BACK.
Note: there is NO physical ESP button; ESP modes are set in this menu [OFF src 4 4.15, 5.22].

### 4.4 Start-up / animation sequence
| Step | Behaviour | Tag |
|---|---|---|
| Unlock | white LEDs in the door handles (40 s); interior lamps on | [OFF] src 4 2.5 |
| Brake + START | START/STOP button bezel flashes RED once, steering lock releases, engine cranks; release START once cranking | [OFF] src 4 5.4 |
| Quiet Start | hold START 3 s: bezel flashes red twice; exhaust note reduced | [OFF] src 4 5.4 |
| Bulb check | ORC, ABS, etc. light at ignition then go out | [OFF] src 4 4.3 |
| ADS pop-up | damping mode shown briefly in the right window at ignition-on (ADS always starts in GT) | [OFF] src 4 5.16 |
| Infotainment boot | splash = chrome "DBS" logotype on black (photographed on IMG-1/2/3), then the last screen | [MEAS H] |
| Cluster welcome animation | not documented (typical: ring sweep) | [EST L] |
| Engine running | live rpm, speed, gear, coolant/fuel(/gearbox) bars, clock, outside temp, mode badges | [OFF] src 4 |
| Engine off | interior lamps 6 min timeout; windows usable 1 min | [OFF] src 4 3.5, 4.19 |
Animation rates: tach ring follows rpm without lag (idle ~650 rpm [EST M], redline 7200 [OFF]); speed digits update
~4 Hz [EST L].

======================================================================
## 5. Steering wheel
======================================================================
| Item | Value | Tag |
|---|---|---|
| Type | Sports wheel: "the faceted Sports Plus steering wheel" (SL); "hexagonal steering wheel (with a flat top and bottom)" | [OFF] src 6; [REV] src 11 |
| Standard 770 | "Sports - Colour Keyed Leather" | [OFF] src 1 H |
| 770 options | leather + Pure Black Alcantara Sports; Heated colour-keyed GT wheel (rim shape not documented; "round GT rim" is [EST L]); leather + 2x2 twill carbon Sports (all photo cars); 2x2 carbon + Pure Black Alcantara Sports; Q: carbon wheel with 12 o'clock pinstripe | [OFF] src 1 H |
| Outline (front view) | rounded hexagon / "D" with flattened top and flat bottom: top chord gently curved (segment between ~10:30 and 1:30, ~55 % of the width), near-vertical sides, flat bottom between ~5 and 7 o'clock (~45 % of the width), generous corner radii (~80-100) | [MEAS M] IMG-1/2 |
| Outer size | width ~365, height ~355 | [EST M] for 365 (hub/rim width 0.42-0.44 in IMG-1/2 with a ~155-160 airbag pad incl. its ring); height from IMG-2 390/407 x 365 = 350 after small tilt correction [MEAS M] |
| Rim section | oval ~30 x 36, thickened grips at 9-10 and 2-3 with thumb swells above the spokes | [EST M] |
| Spokes | two horizontal spokes at 3 and 9 o'clock carrying the button pods (Dark Chrome surrounds); one broad lower spoke (carbon on the photo car) flaring from the hub into the flat bottom, open slots either side of it | [MEAS H] IMG-1/2 |
| Materials on the photo car | 2x2 twill gloss carbon on the top segment (~10:30-1:30), the flat bottom and the lower spoke; smooth leather on the side grips; contrast stitch on the inner circumference; std wheel = all colour-keyed leather | [MEAS H]; [OFF] src 1 |
| Hub / airbag cover | circular pad ~Ø 150 wrapped in leather, framed by a thin polished ring and an outer dark ring (IMG-4); enamel Aston Martin wings badge (~70 x 22, silver wings, green "ASTON MARTIN" bar) above centre; "AIRBAG" moulded in small capitals below centre; small horn pictogram near the bottom | [MEAS H] IMG-1/2/4 |
| Horn | push the pad | [OFF] src 4 4.12 ([8] HORN) |
| Heated wheel | dial on the column adjustment lever (anticlockwise = on, LED), only on heated GT wheel | [OFF] src 4 3.8 |
| Rotation | 2.27 turns lock to lock (+/-409 deg), ratio 13.09:1 | [OFF] src 1 H |

### 5.1 Steering-wheel buttons [OFF src 4 1.8-1.9, 4.11-4.12; positions MEAS H from IMG-1/2/4]
Each horizontal spoke carries FOUR buttons in a short vertical arc (inboard) and one knurled thumbwheel (outboard,
next to the rim, in a Dark Chrome cup). Caps: glossy black, faceted (angled faces), white backlit pictograms.
| # (guide) | Button | Spoke, position (top to bottom) | Pictogram | Function |
|---|---|---|---|---|
| [1] | ADAPTIVE DAMPING | LEFT, 1st | car body over a damper | cycles ADS GT -> Sport -> Sport+ (GT at every ignition) |
| [2] | START VOICE CONTROL | LEFT, 2nd | talking head with sound waves | voice control on |
| [9] | END VOICE CONTROL | LEFT, 3rd | talking head crossed out | voice control off |
| [10] | END CALL | LEFT, 4th | hung-up handset | end / reject call |
| [11] | VOLUME DIAL | LEFT thumbwheel at 9 o'clock | knurled roller | roll = volume, press = mute/pause, hold during TA = TA off, hold during nav prompt = mute prompts |
| [4] | DRIVE MODE | RIGHT, 1st | "S" | cycles GT -> Sport -> Sport+ |
| [3] | MENU HOME | RIGHT, 2nd | house | cluster menu home |
| [7] | MENU BACK | RIGHT, 3rd | return arrow | back one level |
| [6] | CALL | RIGHT, 4th | lifted handset | answer call |
| [5] | MENU SCROLL | RIGHT thumbwheel at 3 o'clock | knurled roller | roll = scroll, press = OK |
| [8] | HORN | hub | horn pictogram | horn |
Sizes [EST M]: caps ~14 x 10, pitch ~13 along the arc; thumbwheel ~Ø 16 x 8 wide in a ~24 mm cup.
IMG-1 positions: left stack d(585-605, 790-915), right stack d(1040-1050, 790-912), thumbwheels d(515, 852) and
d(1120, 852) => the stacks sit ~0.28 R inboard of the rim, centred on the spoke line, spanning ~ +/-0.16 R vertically.

======================================================================
## 6. Paddles, stalks, column controls
======================================================================
| Item | Value | Tag |
|---|---|---|
| Paddle mounting | COLUMN-mounted, fixed (do not rotate with the wheel): "Fixed, full-length paddle shifters"; "gearshift paddles mounted on the steering column" | [OFF] src 6, src 4 5.7 H |
| 770 paddle material | carbon fibre (2x2 twill, gloss), standard | [OFF] src 2 H; [MEAS H] IMG-4 |
| Paddle shape | long curved blades that follow the inside of the rim: left from ~10 to ~8 o'clock, right from ~2 to ~4 o'clock; ~200 long (chord), ~30 wide tapering to rounded ends, ~5 thick, set ~25-30 behind the rim; bevelled edge | [MEAS M] IMG-1 (visible ends d(520-560, 650-780) and d(520-560, 920-1000)), IMG-4 (blade spans the rim from about 1:30 to 4:30); sizes [EST M] |
| Paddle function | upshift (+) and downshift (-) paddles [OFF]; LEFT = downshift, RIGHT = upshift [EST H: universal convention, guide figure not read]; pull either = Touchtronic; pull both = Neutral; hold + > 2 s = back to auto D; hold - = lowest available gear; GT mode auto-upshifts at 6800 rpm in Touchtronic, Sport/Sport+ only 1st->2nd | [OFF] src 4 5.5-5.12 |
| Paddle motion | pivots at the column end; ~6 mm pull, spring return | [EST M] |
| Multifunction stalk (left) | indicators (up = right, down = left, latching or tip), push = main beam, pull = flash; rotary collar near the tip = wiper selector (OFF / intermittent low sens. / intermittent high sens. / slow / fast), press end = single wipe, hold = washers; rain sensing | [OFF] src 4 1.10, 4.16, 4.18 H; single combined stalk (Daimler pattern) [EST M] |
| Right side | no gear stalk (PRND buttons on the stack) | [OFF] src 4 5.5; [REV] src 13 |
| Cruise control lever | small lever on the left of the column below the main stalk (Daimler pattern): up/down = +/-1 km/h (hard press 10 km/h), pull = resume, push away = off; end button (A) toggles cruise / variable limiter (LIM lamp B) | [OFF] src 4 5.8-5.10 (functions); position [EST M] |
| Column adjustment lever | lower left of the column shroud: up/down = rake, pull/push = reach (electric); carries the heated-wheel dial + LED | [OFF] src 4 3.8; position [EST M] |
| Steering lock | electronic | [OFF] src 4 5.4 |

======================================================================
## 7. Pedals and footrest (LHD)
======================================================================
| Item | Value | Tag |
|---|---|---|
| Count | 2 (brake + accelerator; ZF 8-speed auto, no clutch) | [OFF] src 1 |
| Park brake | electric; switch (A): push = apply, pull = release; drive-away release | [OFF] src 4 5.20-5.21; switch location not shown in any found photo [EST L: lower dash left of the column, Daimler pattern] |
| Brake pedal | pendant (top-hinged), wide pad ~90 x 70 | [EST M] |
| Accelerator | pendant or floor-hinged organ pad ~70 x 200; not confirmed | [EST L] |
| Pad faces / footrest | rubber-faced pads, dead-pedal footrest left; finish (aluminium?) not confirmed | [EST L] |
| Positions | accelerator pad centre x ~840, y ~-300, z ~260; brake pad x ~830, y ~-420, z ~320; footrest x ~900, y ~-570, z ~250 | [EST L] from AHP x ~1020 |

======================================================================
## 8. Centre stack and console (identical LHD/RHD)
======================================================================
### 8.0 Stack layout along its face (top to bottom), from IMG-1/2/5 [MEAS M] and placed in the vehicle frame [EST M]
Stack face modelled as a plane from (x 1100, z 940) [screen top] down to (x 1450, z 470) [stack foot], 37 deg from
vertical; v = distance along the face from the screen top; point(v) = (1100 + 0.598 v, 0, 940 - 0.802 v).
| Band | v range | Width | Content | Centre (x, z) |
|---|---|---|---|---|
| Screen housing (stands more upright than the face, ~12 deg back) | 0-125 | 210 | 8" display | (1137, 890) |
| Vent surround | 135-215 | 240 | 2 vents with knobs | (1205, 800) |
| PRND / START band | 225-285 | 235 | P R [START] N D on a matte leather band | (1252, 735) |
| HVAC rocker strip | 290-310 | 215 | 5 chrome-edged rockers | (1280, 700) |
| HVAC capacitive panel | 315-370 | 215 | AUTO MENU A/C, MAX-demist, rear heat, recirc, seat heat x2 | (1303, 667) |
| Disc slot | 380-390 | 200 | CD/DVD slot (thin chrome lips) | (1330, 631) |
| Function panel | 395-470 | 200 | power, volume slider, eject, NAV RADIO MEDIA TEL, PASS AIRBAG, PDC, camera, stop/start, locks, hazard | (1358, 594) |
| Trinket tray | 480-560 | 150 | open tray at the stack foot | (1411, 523) |

### 8.1 Infotainment screen
| Item | Value | Tag |
|---|---|---|
| Size | 8.0-inch TFT LCD | [OFF] src 6 ("8.0" LCD screen"), src 9 (DB11 8" TFT) H; [REV] src 11, 17 |
| Touch? | NO - operated only by the control dial and touch pad (press articles that say "touchscreen" are wrong) | [OFF] src 4; [REV] src 11 ("non touch-responsive") H |
| Active area | ~177 x 100 (16:9 assumed; measured aspect 1.71 in IMG-1 and 1.83 in IMG-2, mean 1.77) | [MEAS M] |
| Housing | free-standing rounded-rectangle "tablet" (corner r ~8) on top of the stack, ~210 x 123 x ~25 deep; thin bright edge, black glass face; bezels ~16 sides/top, ~22 chin | [MEAS M] IMG-2 183 x 107 px x 1.149 = 210 x 123; fixed (no retraction) [MEAS H] |
| Position | y 0, centre x ~1137, z ~890; ~12 deg back | [EST M] |
| System | Daimler COMAND-derived (Mercedes "now-retired electronic architecture"), Aston graphics; main menu Nav / Radio / Media / Tel / Vehicle (+ Climate); handwriting via touch pad; DAB/FM/AM; SD + 2 USB + Bluetooth audio; CD/DVD; sat-nav with traffic; 360-deg camera (shown on R or object detection); Bluetooth name "Aston Martin DBS" | [OFF] src 4 H; [REV] src 11, 13, 14 |
| Apple CarPlay / Android Auto | NOT available from the factory (Digital Trends 2019 SL; City AM 2023 770). Some spec aggregators list CarPlay: rejected. Dealer retrofits exist | [REV] src 11, 14 M-H |
| Display settings | Day / Night / Automatic; brightness -5..+5 | [OFF] src 4 10.3 |

### 8.2 Vents - see 3.3.

### 8.3 Transmission buttons and START/STOP
| Item | Value | Tag |
|---|---|---|
| Layout (left to right) | P - R - ENGINE START STOP - N - D in one horizontal row; the larger start button divides P/R from N/D | [OFF] src 4 1.6, 5.6; [REV] src 13 ("that larger start/stop button that divides them"); [MEAS H] IMG-1/2/5 |
| Form | round domed clear "crystal" caps (glass-look; Aston and reviewers: "crystalline", "haptic glass buttons"), each set in a polished bright-chrome ring that stands ~3 mm proud of a matte black leather-trimmed band; letters P, R, N, D in white sans-serif inside the cap with a small white indicator dot above the letter (lit = selected) | [REV] src 10, 11; [MEAS H] IMG-5. Material (glass vs. clear polymer) [EST L] |
| START button | larger, faceted cut-crystal dome; white legend "ENGINE" (top arc) / Aston Martin wings / "START" / "STOP"; bright ring; the bezel lights/flashes RED | [MEAS H] IMG-5; [OFF] src 4 5.4; [REV] src 10 ("the red button") |
| Sizes | P/R/N/D caps ~Ø 32 (ring OD ~37); START ~Ø 42 (ring OD ~48); centre pitch ~42; row ~210 overall | [MEAS M]: IMG-1 60/80/79 px x 0.567 = 34/45/45; IMG-2 26/32/38 px x 1.149 = 30/37/44; mean, reduced ~5 % for the stack being nearer the camera than the screen |
| Position | row centre y 0, x ~1252, z ~735; faces up-and-rearward ~37 deg from vertical | [EST M] |
| Function | P below 2 km/h only (mechanical lock); R and D need the brake when stationary; R shows the camera; R <-> D "rocking" below 4 km/h; N anytime | [OFF] src 4 5.6 |
| Motion | short push (~2 mm), selected letter's dot/backlight brightens | [EST M] |

### 8.4 HVAC (directly below the PRND band) [OFF src 4 6.2-6.7; layout MEAS H from IMG-1/IMG-5]
Upper strip = FIVE rocker switches ("piano keys", gloss black with chrome lower lips, ~40 x 14 each), left to right:
| Rocker | Pictogram (IMG-5) | Guide item | Function |
|---|---|---|---|
| 1 | thermometer with up/down arrows | [1] TEMPERATURE (driver) | rock up/down = warmer/cooler (dual zone) |
| 2 | windscreen + air arrows + seated person | [2] AIR DISTRIBUTION (driver side) | change airflow mode |
| 3 | wedge + fan | [3] AIRFLOW SPEED | fan 1-7 / AUTO |
| 4 | seated person + windscreen | [2] AIR DISTRIBUTION (passenger side) | |
| 5 | thermometer | [1] TEMPERATURE (passenger) | |
Lower glossy capacitive panel (~215 x 55, two rows, white legends with small LED dots):
| Position | Legend | Guide item | Function |
|---|---|---|---|
| far left | seat with heat waves + 3 LED dots | [10] seat heating (driver); cooling on the same key when fitted | cycles level |
| row 1 left-centre | "AUTO" | [9] | automatic; hold = default 22 deg C, low fan |
| row 1 centre | "MENU" | [7] | Climate menu on the screen (MEDIUM / FOCUS / DIFFUSE, SYNC, Climate Ctrl ON, A/C) |
| row 1 right-centre | "A/C" | [4] | A/C on/off |
| far right | seat with heat waves + 3 LED dots | [10] passenger | |
| row 2 left | "MAX" + front-screen icon | [8] DEMIST | max defrost (6 min) |
| row 2 centre | rear-screen icon | [6] HEATED REAR WINDOW | 20 min; mirror heaters 6 min |
| row 2 right | car with recirculating arrow | [5] AIR CIRCULATION | recirc (LED on); hold > 2 s closes / reopens windows |

### 8.5 Disc slot and function panel [OFF src 4 1.6, 4.5, 8.4; layout MEAS H from IMG-1 d(1440-1712, 1083-1180)]
| Row | Left -> right |
|---|---|
| Slot | horizontal CD/DVD slot across the stack (~150 wide) |
| 1 | power symbol (infotainment on/off) - "-" - capacitive volume slider of ~16 short vertical LED ticks - "+" - eject triangle |
| 2 | "NAV" - "RADIO" - airbag pictogram "ON" - "PASS AIRBAG" - airbag pictogram "OFF" - "MEDIA" - "TEL" (the ON/OFF pair is the passenger-airbag status indicator) |
| 3 | "P" with sound arcs (park distance control) - camera (360-deg camera) - "A" in a circular arrow (engine stop/start, LED) |
| 4 | open padlock (unlock) - red/white hazard triangle - closed padlock (lock) |
Panel ~200 x 75, gloss-black glass-look, white legends, flush capacitive keys (only the slot is mechanical).
Holding the volume slider toggles key beeps [OFF 4.5].

### 8.6 Storage
| Item | Value | Tag |
|---|---|---|
| Glovebox | NONE: the guide's "Cabin Storage" section lists only door pockets, the front trinket tray and the powered storage box; the passenger fascia shows no lid (IMG-3). Some dealer data feeds claim an "illuminated locking glove box" (generic feed, rejected) | [OFF] src 4 3.34-3.36 M-H |
| Front trinket tray | small open tray "below the centre console" at the stack foot; must not cover the hazard switch | [OFF] src 4 3.35; [MEAS M] IMG-1 d(1550, 1240) |
| Door pockets | both doors | [OFF] src 4 3.34 |
| Powered storage box (armrest) | the armrest SLIDES REARWARD electrically: pull the storage-box switch (A) back => position 1 (tray with 2 cup holders + emergency-ignition slot) or position 2 (large bin with SD-card port, 2 USB ports, 12 V socket); slide travel not published (~110 and ~220 [EST L]) | [OFF] src 4 3.35-3.37 H |
| Cup holders | 2, in the position-1 tray, "press to open and close" (sprung) | [OFF] src 4 3.36 |
| Key | no key slot ("nowhere to slot the large, heavy key") | [REV] src 15 |

### 8.7 Control dial and touch pad (console top, behind the trinket tray)
| # | Control | Value | Tag |
|---|---|---|---|
| [1] | CONTROL DIAL ("rotary joystick") | rotate, press (ENTER), nudge 4 ways; clear crystal-look top in a bright ring (770 photos) | [OFF] src 4 1.7, 4.6; [MEAS M] IMG-3 (835, 548) |
| [2] | TOUCH PAD | 770 STANDARD; press = ENTER; swipe; two-finger rotate / pinch / swipe up (quick access) / down (close); handwriting; can be deactivated | [OFF] src 1, 4 4.7-4.10 |
| [3] | FAVOURITE | press = list, hold = add | [OFF] |
| [4] | QUICK ACCESS MENU | radio / media / telephone overview | [OFF] |
| [5] | BACK | back a level | [OFF] |
Geometry [MEAS M IMG-3, IMG-8; EST M sizes]: dial ~Ø 50 x 20 tall at x ~1530, y ~-10, z ~520; behind it a raised
leather-covered (colour-keyed) "mouse" palm rest ~150 long x 90 wide x 50 tall, its top carrying the black-glass
touch surface (~80 x 55) with three small backlit button icons along its right edge (x ~1600-1750, y 0, top z ~565).

### 8.8 Seat switches (console sides)
"The seat adjustment controls are located each side of the centre console" [OFF src 4 3.2]: on the console's
outboard wall beside each cushion (IMG-3 (735-800, 620-700) and (900-960, 660-700) show two switch panels on the
driver's side wall): [1] lumbar/bolster selector (option), [2] 4-way lumbar/bolster pad, [3] seat-shaped base switch
(fore/aft, height, front tilt), [4] backrest switch, [5] memory M + 1 / 2 / 3 (driver memory also stores column and
mirrors). Position x ~1750-2000, y ~ +/-150, z ~420 [EST M].

### 8.9 Armrest and the 770 buckle badge [OFF src 2, 8; MEAS M IMG-6, IMG-7, IMG-8]
| Item | Value |
|---|---|
| Lid | long padded lid over the powered storage box, x ~1720-2160, width ~170, top z ~600 [EST M]; leather border with welt, inset panel of fluted (transverse pleats ~12 pitch) leather/Alcantara |
| Strap | ~30 wide leather strap (contrast colour, double row of saddle stitching ~5 mm from each edge, ~4.5 mm stitch pitch) running lengthwise along the lid centreline and over its front end |
| Buckle | rounded-square satin-silver (bead-blasted aluminium look, polished edges) plate ~40 x 34 x 5 with two slots through which the strap passes; sits at the REAR end of the lid; face laser-etched "DBS 770" (winged DBS logotype + "770") over "ULTIMATE" in small capitals |
| Function | decorative (fixed) |

======================================================================
## 9. Audio
======================================================================
| | Aston Martin Premium Audio (770 STANDARD) | Bang & Olufsen BeoSound (770 OPTION) | Tag |
|---|---|---|---|
| Amplifier | 10 channels, 640 W | 13 channels, 1000 W | [OFF] src 4 8.3; std/option [OFF] src 1 |
| Tweeters (dash-top corners at the A-pillars) | 2 x 25 mm | 2 x 19 mm soft dome with Acoustic Lens Technology (ALT) | [OFF] src 4 |
| Centre (dash top, centreline) | 1 x 100 mm dual-voice-coil mid-range | 1 x 100 mm DVC mid-range + 1 x 19 mm tweeter | [OFF] |
| Footwell woofers (kick panels) | 2 x 165 mm in enclosed cabinets | 2 x 160 mm in enclosed cabinets | [OFF] |
| Doors | 1 x 100 mm mid-range per front door (enclosed) | same | [OFF] |
| Rear quarter panels | 100 mm mid + 19 mm tweeter each side | same | [OFF] |
| Subwoofer | 1 x 200 mm DVC "housed in the rear environment" | 1 x 200 mm, centre, rear environment | [OFF] |
| Driver count | 12 = 2 + 1 + 2 + 2 + 4 + 1 | 13 = 2 + 2 + 2 + 2 + 4 + 1 (13 drivers on 13 channels) | [MEAS] arithmetic |
| Amp fuse | Rear Primary Fuse Box (H) F13 40 A "Amplifier"; also Fuse Box (J) F14 5 A "Amplifier (non B&O)" | | [OFF] src 4 12.28-12.29 (corrected page ref from 12.24, which is the IP fuse box) |
Positions [EST M]: dash tweeters x ~950, y +/-650, z ~905; centre x ~900, y 0, z ~915; footwell woofers x ~1150,
y +/-680, z ~250; door mid-range low at the door-card front x ~1500, y +/-730, z ~420 (round grille visible low in
the driver door, IMG-1 d(170, 950)); rear quarter x ~2550, y +/-640, z ~650; sub x ~2750, y 0, z ~700.
B&O grille finish and whether the ALT tweeters rise are not documented for the DBS [EST L].

======================================================================
## 10. Doors (cockpit-related items)
======================================================================
| Item | Value | Tag |
|---|---|---|
| Driver switch pack (door armrest, front) | raised "fin"-shaped pod (IMG-2 (160-225, 565-615), IMG-1 d(110-250, 1100-1200)): [A] mirror selector rocker L/R (hold = fold), [B] 4-way mirror pad (round), [C] window switches driver + passenger (press = down, pull = up, past detent = one-touch), [D] deck-lid release | [OFF] src 4 1.4, 3.5-3.7 H; shape [MEAS M] |
| Passenger switch pack | single window switch (IMG-8 (900, 740)) | [MEAS M] |
| Frameless glass | drops a little on opening, rises on closing; anti-trap | [OFF] src 4 3.6 |
| Interior door release / pull | door card (interior-cabin.md) | - |

======================================================================
## 11. Overhead
======================================================================
| Item | Value | Tag |
|---|---|---|
| Rear-view mirror | frameless rounded-rectangle auto-dimming mirror (~250 x 70 [EST M]) on a ball mount at the windscreen top centre (x ~1050, y 0, z ~1160 [EST M]); HomeLink (Gentex UAHL5) 3 buttons + LED on the mirror (market option) | [OFF] src 4 3.6, 2.18; [MEAS M] IMG-2 top right |
| Sun visors | 2, Alcantara [EST M], vanity mirror under a sliding cover in each; airbag warning labels on both sides of the PASSENGER visor | [OFF] src 4 3.6, front matter |
| Front reading lamps | 2 in the front header trim; touch the lamp bezel; 6-min timeout | [OFF] src 4 4.19 |
| Rear reading lamp | 1, round (~Ø 40), "in the centre of the rear header" (roof trim just above the rear screen) | [OFF] src 4 4.19; [MEAS M] IMG-8 (365, 115) |
| Ambient lighting | brightness setting "Ambient Light Brightness" exists; exact light lines undocumented | [OFF] src 4 10.2 |
| Twilight / rain sensor | top centre of the windscreen | [OFF] src 4 4.19 |
| Head-up display | none | [OFF] src 4 (absent) H |

======================================================================
## 12. Airbags and restraints [OFF src 4 3.10-3.20]
======================================================================
Driver dual-stage (wheel hub), passenger dual-stage (passenger fascia top, seamless), driver KNEE airbag (knee
bolster), front seat side airbags (seat backs), curtain airbags in the ROOF trim (Coupe; door-mounted on Volante);
front belts with dual pre-tensioners + load limiters; PAD key switch on the passenger END face of the dash (turn with
the emergency key: clockwise = OFF); "PASS AIRBAG ON/OFF" telltales on the function panel.

======================================================================
## 13. Lighting controls, clock, power
======================================================================
| Item | Value | Tag |
|---|---|---|
| Master lamp switch | rotary dial: [1] left park lamp, [2] right park lamp, [3] side lamps, [4] AUTO, [5] dipped beam; push button [6] rear fog; plus instrument illumination dial (A) | [OFF] src 4 4.17, 4.19; location not visible in found photos: driver-side lower fascia left of the column [EST L] |
| Clock | NO analogue clock anywhere; time only in the cluster left window and on the infotainment screen | [OFF] src 4 4.4; [MEAS H] all photos |
| USB / SD / 12 V | 2 USB + SD reader + 12 V (max 10 A) inside the armrest bin; optional ashtray (sits in a cup holder) + cigar lighter (in the 12 V socket) | [OFF] src 4 3.37-3.38, 8.2 |
| Wireless charging | none documented | [OFF] src 4 (absent) M |

======================================================================
## 14. Electronics architecture (for labels/facts)
======================================================================
IP fuse box [OFF src 4 12.24]: F1 10 A control dial + touch pad + instrument-cluster fan; F2 15 A HVAC module; F3 5 A
instrument cluster; F5 20 A infotainment unit; F6/F9 Steering Column Control Module (SCCM); F7 20 A drive unit; F10/F12
Common Powertrain Control (CPC) module; F11 5 A centre stack panel; F13 7.5 A central display; F15 20 A electronic
steering lock. Rear Primary Fuse Box (H) [OFF src 4 12.28 - page ref corrected from 12.24]: F13 40 A amplifier, F14
60 A HVAC blower; Fuse Box (J): F14 5 A amplifier (non B&O), F6 5 A multimedia box, F7 5 A tuner box. Daimler
electronic architecture [REV src 10, 11].
Blind-spot radars: Bosch MRR1Rear 76-77 GHz [OFF 5.15]; BSA warning = amber triangle in the mirror glass.

======================================================================
## 15. LHD vs RHD
======================================================================
RHD mirrors the driver zone about y = 0: binnacle + TFT, wheel, column, paddles, multifunction stalk and cruise lever
(Daimler-derived columns keep both on the LEFT of the column in RHD [EST M]), pedals, knee airbag, lamp switch and EPB
(move right of the column [EST L]), driver door switch pack (right door); the PAD switch and airbag labels move to the
LEFT dash end. Centre stack, PRND row, HVAC, function panel and console are unchanged (symmetric).

======================================================================
## 16. Volante differences (brief)
======================================================================
Same cockpit; adds a roof switch [EST M: on the console]; door-mounted curtain airbags; ROPS; wind deflector; Global
Close also moves the roof; roof needs 1795 mm clearance [OFF src 4 11.2-11.8].

======================================================================
## 17. Builder's summary: key coordinates (LHD, vehicle frame, mm) - all [EST M] unless noted
======================================================================
| Item | x | y | z | Size / orientation |
|---|---|---|---|---|
| Driver H-point | 1890 | -380 | 370 | back angle ~25 deg |
| Driver eye | 1930 | -380 | 1020 | - |
| Steering-wheel centre (hub face) | 1450 | -380 | 790 | rim ~365 x 355, plane 22 deg from vertical (top rearward) |
| Paddles (blade centres) | 1475 | -380 +/-150 | 790 | ~200 x 30 x 5, ~28 behind rim plane |
| Cluster TFT centre | 1180 | -380 | 865 | ~300 x 110 visible, 15-20 deg back |
| Binnacle hood top | 1150 | -380 | 970 | ~375 wide incl. winglets |
| Infotainment screen centre | 1137 | 0 | 890 | housing 210 x 123 x 25, ~12 deg back |
| Centre vents | 1205 | +/-60 | 800 | 90 x 52 each |
| Outboard vents | 1250 | +/-690 | 800 | 95 x 70 |
| PRND/START row centre | 1252 | 0 | 735 | pitch 42; caps Ø32, START Ø42 |
| HVAC rockers / panel | 1280-1303 | 0 | 700-667 | 215 wide |
| Disc slot | 1330 | 0 | 631 | 150 wide |
| Function panel | 1358 | 0 | 594 | 200 x 75 |
| Trinket tray | 1411 | 0 | 523 | ~150 x 80 |
| Control dial | 1530 | -10 | 520 | Ø50 x 20 |
| Touch-pad palm rest | 1600-1750 | 0 | top 565 | 150 x 90 x 50 |
| Armrest lid (closed) | 1720-2160 | 0 | top 600 | 170 wide |
| Seat-switch panels (driver) | 1750-2000 | -150 | 420 | console outboard wall |
| Rear-view mirror | 1050 | 0 | 1160 | ~250 x 70 |
| Accelerator / brake pads | 840 / 830 | -300 / -420 | 260 / 320 | [EST L] |
| AHP (heel point) | 1020 | -360 | 180 | - |
| Windscreen base (centre) / A-pillar foot | ~700 / 730 | 0 / +/-700 | ~900 / 923 | A-pillar foot [MEAS M] |

## Part list
| id | name | category | zone | visible | description | key facts |
|---|---|---|---|---|---|---|
| dash-top | Dashboard top pad | dashboard | interior | yes | Long padded shelf under the windscreen that carries the defrost slots and speaker grilles. | Alcantara/leather; ~x 650-1150, z ~900 |
| dash-defrost-grilles | Windscreen defrost grilles | dashboard | interior | yes | Two long slots that blow air up the windscreen to clear mist. | 2 x ~350 x 15 |
| binnacle-hood | Hooded Sports binnacle | dashboard | interior | yes | Cowl over the instrument display that shades it; its two forward "winglets" are a DBS signature. | ~375 wide, contrast stitched |
| instrument-cluster | Instrument display (TFT) | instruments | interior | yes | Daimler-sourced 12-inch-class colour screen showing rpm, speed, gear, temps, fuel and menus. | three windows: round tacho ~Ø115 + 2 trapezoids |
| tach-bezel-ring | Tachometer bezel ring | instruments | interior | yes | Polished ring framing the round centre window of the cluster. | ~Ø 120 |
| driver-fascia | Driver-side fascia and column surround | dashboard | interior | yes | Panel round the steering column holding the outboard vent and lamp switch. | leather |
| knee-bolster | Knee bolster with knee airbag | safety | interior | partly | Lower dash panel in front of the driver's knees containing an airbag. | driver only |
| passenger-fascia | Passenger fascia with airbag door | dashboard | interior | yes | Plain panel in front of the passenger, hiding the passenger airbag. No glovebox. | inlay band |
| pad-switch | Passenger airbag deactivation (PAD) switch | safety | interior | door open | Key switch on the dash end that turns the passenger airbag off for a child seat. | turned with the emergency key |
| vents-centre | Centre air vents (pair) | hvac | interior | yes | Two rectangular face vents under the screen, aimed with a central knob. | ~90 x 52 each |
| vents-outboard | Outboard air vents (pair) | hvac | interior | yes | Face vents at each end of the dash. | ~95 x 70, teardrop surround |
| vent-knobs | Vent knobs | hvac | interior | yes | Knobs that tilt the vanes, swivel the vent and open/close it. | 4, Dark Chrome, ~Ø22 |
| infotainment-screen | Infotainment screen (8 inch) | infotainment | interior | yes | Fixed 8-inch display for navigation, media, phone, climate and cameras; not touch-sensitive. | ~210 x 123 housing |
| centre-stack | Centre stack ("waterfall") | console | interior | yes | Sloping panel between the screen and the console that carries the main switchgear. | ~235 wide, ~590 long |
| stack-wings | Centre stack side wings | console | interior | yes | Raised trim sweeps that frame the stack and run on into the console sides. | inlay material (carbon/Piano Black) |
| prnd-buttons | P, R, N, D buttons | transmission | interior | yes | Crystal-look push buttons that select park, reverse, neutral and drive (no gear lever). | 4 x ~Ø32, chrome rings |
| start-stop-button | Engine START/STOP button | controls | interior | yes | Larger crystal button between R and N that starts and stops the V12; its ring flashes red. | ~Ø42, "ENGINE START STOP" + wings |
| hvac-rockers | Climate rocker switches | hvac | interior | yes | Five rockers for temperatures, air distribution and fan speed. | dual-zone |
| hvac-panel | Climate touch panel | hvac | interior | yes | Glossy touch keys for AUTO, MENU, A/C, demist, rear heat, recirculation and seat heating. | white legends, LED dots |
| disc-slot | CD/DVD slot | infotainment | interior | yes | Slot for discs in the centre stack. | ~150 wide |
| function-panel | Infotainment and function panel | controls | interior | yes | Touch keys for power, volume, NAV/RADIO/MEDIA/TEL, parking aids, stop/start, locks and hazard lights, plus the passenger-airbag telltales. | volume slider |
| hazard-switch | Hazard warning switch | controls | interior | yes | Turns all indicators on together. | red triangle, centre bottom |
| trinket-tray | Front trinket tray | storage | interior | yes | Small open tray at the foot of the stack. | - |
| control-dial | Infotainment control dial | infotainment | interior | yes | Rotary/push/nudge knob that drives the screen menus. | ~Ø50, crystal-look top |
| touch-pad | Touch pad palm rest | infotainment | interior | yes | Padded hand rest with a touch surface for swiping, zooming and handwriting; standard on the 770. | 3 small buttons |
| infotainment-buttons | Favourite / Quick access / Back buttons | infotainment | interior | yes | Shortcut keys beside the dial and pad. | 3 |
| armrest | Centre armrest (powered sliding lid) | console | interior | yes | Padded lid that slides back electrically to reveal cup holders, then a storage bin. | 2 positions |
| armrest-buckle | DBS 770 Ultimate strap and buckle badge | trim | interior | yes | Leather strap and etched metal buckle on the armrest, unique to the 770. | "DBS 770 ULTIMATE" |
| cup-holders | Cup holders | storage | interior | when open | Two sprung holders under the armrest at position 1. | 2 |
| armrest-bin-ports | USB, SD and 12 V sockets | power | interior | when open | Charging/media sockets inside the armrest bin. | 2 USB, 1 SD, 1 x 12 V 10 A |
| emergency-ignition | Emergency ignition slot | controls | interior | when open | Key slot used to start the car if the key fob battery is flat. | in the cup-holder tray |
| seat-switches | Seat and memory switches | controls | interior | yes | Switches on the console sides that move the seats and recall memory positions. | M + 1/2/3 |
| steering-wheel | Sports steering wheel | steering | interior | yes | Flat-top, flat-bottom faceted wheel in leather (carbon/Alcantara options). | ~365 wide, 2.27 turns lock-lock |
| wheel-airbag | Steering-wheel airbag and horn pad | safety | interior | yes | Round hub pad with the wings badge; inflates in a crash, press for the horn. | ~Ø150 |
| wheel-buttons-left | Left wheel buttons and volume roller | controls | interior | yes | Damping mode, voice on/off, end call, volume. | 4 + roller |
| wheel-buttons-right | Right wheel buttons and menu roller | controls | interior | yes | Drive mode "S", menu home, back, answer call, menu scroll. | 4 + roller |
| paddle-shifters | Carbon fibre gearshift paddles | transmission | interior | yes | Long column-mounted paddles: left down, right up; both = neutral. | carbon std on 770 |
| multifunction-stalk | Indicator / lights / wiper stalk | controls | interior | yes | Single left-hand stalk for indicators, main beam, flash and wipers. | rotary wiper collar |
| cruise-lever | Cruise control lever | controls | interior | yes | Small lever for cruise control and the speed limiter. | LIM lamp |
| column-adjust-lever | Steering-column adjuster | controls | interior | yes | Electric reach/rake lever; carries the heated-wheel dial when fitted. | memory |
| column-shroud | Steering column shroud | steering | interior | yes | Covers the column under the wheel. | leather |
| lamp-switch | Master lamp switch and dimmer | controls | interior | yes | Rotary headlamp switch with rear-fog button and instrument dimmer. | AUTO position |
| epb-switch | Electric park brake switch | controls | interior | yes | Push to apply, pull to release the rear-wheel park brake. | location [EST L] |
| pedal-brake | Brake pedal | pedals | interior | yes | Brake pedal of the carbon-ceramic system. | pendant |
| pedal-accelerator | Accelerator pedal | pedals | interior | yes | Throttle pedal; kick-down for full acceleration. | - |
| footrest | Driver footrest | pedals | interior | yes | Dead pedal for the left foot. | - |
| speaker-grilles | Speaker grilles (dash, doors, rear) | audio | interior | yes | Grilles for the 12-speaker (Premium) or 13-speaker B&O system. | 640 W / 1000 W |
| subwoofer | Subwoofer | audio | interior | no | 200 mm bass unit behind the rear seats. | DVC |
| audio-amplifier | Audio amplifier | audio | interior | no | Powers the speakers. | 10 ch 640 W std / 13 ch 1000 W B&O |
| door-switch-pack | Driver door switch pack | controls | interior | yes | Window, mirror and boot-release switches on the driver's door. | one-touch windows |
| rear-view-mirror | Auto-dimming rear-view mirror | overhead | interior | yes | Interior mirror on a ball mount; can carry HomeLink garage buttons. | 3 HomeLink buttons |
| sun-visors | Sun visors with vanity mirrors | overhead | interior | yes | Fold-down visors with sliding-cover mirrors. | 2 |
| reading-lamps | Reading lamps | lighting | interior | yes | Two touch lamps in the front header and one at the rear roof centre. | 3 |
| side-airbags | Seat side airbags | safety | interior | no | Airbags in the front seat backs. | 2 |
| curtain-airbags | Roof curtain airbags | safety | interior | no | Airbags in the roof trim protecting the heads in a side impact. | Coupe: roof |
| infotainment-unit | Infotainment computer | electronics | interior | no | Daimler-derived head unit running navigation, media and phone. | fuse 20 A |

## Reference images
| # | URL | Shows | View | Resolution | Good for measurement? |
|---|---|---|---|---|---|
| IMG-1 | https://preview.netcarshow.com/Aston_Martin-DBS770_Ultimate-2024-Interior.fe21421a.jpg | whole cockpit of a 770 (LHD, leather + carbon wheel, carbon paddles, green/blue trim), cluster lit, screen splash | from behind/above the driver's seat, near-axial to the column | 2560 x 1920 as served (corrected from 5120 x 3840; official, NetCarShow watermark) | YES - best single image; perspective, use local scales |
| IMG-2 | https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/big/DBS770Ultimate_13.jpg | same cockpit, straight on, includes the rear-view mirror and driver door | from behind the driver, axial | 1024 x 768 | YES (proportions, layout) |
| IMG-3 | .../big/DBS770Ultimate_15.jpg | cockpit 3/4 from the left: console, control dial, touch-pad palm rest, seat-switch panels, passenger dash | 3/4 rear-left | 1024 x 768 | layout only |
| IMG-4 | .../big/DBS770Ultimate_16.jpg | steering-wheel hub, right button pod + thumbwheel, right carbon paddle, part of the cluster | close-up, oblique from the left | 1024 x 768 | shapes only |
| IMG-5 | .../big/DBS770Ultimate_17.jpg | P, R, START, N, D crystal buttons; HVAC rocker pictograms; AUTO/MENU/A/C keys | close-up, oblique | 1024 x 768 | shapes, legends |
| IMG-6 | .../big/DBS770Ultimate_18.jpg (also https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/overlays/design/interior-jewellery.jpg 980 x 1200) | armrest buckle "DBS 770 ULTIMATE" | macro | 1024 x 768 | shape, etching |
| IMG-7 | .../big/DBS770Ultimate_19.jpg | armrest lid, strap, fluted inset, console side welts | 3/4 | 1024 x 768 | shape |
| IMG-8 | .../big/DBS770Ultimate_14.jpg (also .../overlays/design/carbon-fibre-seats.jpg) | seats, armrest, touch-pad module, rear reading lamp, door card | looking rearward from the dash | 1024 x 768 | layout |
| IMG-9 | https://upload.wikimedia.org/wikipedia/commons/8/8d/2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Side.jpg | DBS Superleggera Coupe side elevation (beltline, A/B pillars, roof) | side, near-orthogonal | 4059 x 1423 (CC) | YES for x/z anchors of the glasshouse |
| PDF | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf | owner's guide line drawings of every control group (pp 1.2-1.16, 3.3, 4.4-4.19, 5.6-5.12, 6.2-6.8, 8.3-8.4) | drawings | vector/raster | layouts and callouts (not viewed as images in this work; text only) |

## Gaps and estimates
1. Steering-wheel diameter: not published anywhere found; 365 mm is an estimate from the airbag-pad ratio in two press
   photos. Rim section, button and thumbwheel sizes are [EST M].
2. Cluster TFT exact size/resolution for the DBS: DB11 = 12" (official); DBS binnacle differs, size assumed 12" class
   (~300 mm visible width, measured relative to the wheel). Per-mode colour themes (GT/Sport/Sport+) and the start-up
   animation are undocumented; IMG-1 (red ring, three bars) is probably Sport+ [EST L].
3. Infotainment screen resolution and exact aspect: 8.0" official; 16:9 assumed (measured 1.71-1.83).
4. H-point, AHP, wheel centre, eye point, column angle: [EST] from official effective head/leg/shoulder room, couple
   distance and a side photo; +/-50 mm (x, z) is realistic. No official SgRP data found.
5. Pedals (hinge type, pad material, sizes) and the footrest: no photo or text found [EST L].
6. Lamp switch and EPB switch locations: functions are official, positions not visible in any photo found
   (lower driver fascia left of the column assumed, Daimler pattern) [EST L].
7. Seat/memory switch exact layout on the console sides: two panels visible in IMG-3; individual switch shapes [EST].
8. Whether PRND/START caps are real glass: reviewers say "crystalline"/"haptic glass"; Aston material not published.
9. B&O tweeter grille design (fixed or rising acoustic lens) and Premium-audio grille finish: not documented for DBS.
10. Apple CarPlay: two independent reviews (2019 SL, 2023 770) say not available; some spec aggregators list it
    (likely data-feed errors). Not modelled.
11. Rear-view mirror, sun visors, reading lamps: sizes [EST]. HomeLink is market-dependent.
12. Armrest slide distances (positions 1 and 2) not published [EST L]. Roof switch location on the Volante [EST M].
13. WebSearch budget was exhausted mid-task (shared limit), so DB11/DBS footwell and lamp-switch photos could not be
    searched for; the owner's-guide figures (which show these) were read as text only.

## Verification (2026-10-25)
Independent fact-check. The owner's guide (src 4), the 770 specification sheet (src 1) and the aftersales letter (src 3)
were re-read as full text (PDF text extraction); the 2018 SL release (src 6), the DB11 release (src 9) and the 770 press
release (src 2) were re-read, and reviews were checked against src 10, 11, 12, 13, 14, 15, 16, 17. WebSearch was
unavailable (shared per-turn search budget exhausted), so no new third-party sources could be found; checks rely on the
cited official documents plus the other cited sources as cross-checks.

| Claim | Verdict | Evidence URL |
|---|---|---|
| 499 = 300 Coupes + 199 Volantes; production Q1 2023, deliveries Q3 2023 (announced 18 Jan 2023, not 2022) | confirmed | https://www.astonmartin.com/en-us/our-world/news/2023/1/18/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martin-s-super-gt-flagship |
| Carbon fibre gearshift paddles standard on the 770 | confirmed (also AIW: "Located either side of the steering wheel are carbon fiber gearshift paddles") | https://www.automotiveinteriorsworld.com/news/displays/aston-martin-dbs-770-ultimate-delivers-revised-yet-classic-in-cabin-experience.html |
| Strap-and-buckle badge with laser-etched DBS 770 Ultimate logo on the centre armrest | confirmed (press release + AIW) | https://www.automotiveinteriorsworld.com/news/displays/aston-martin-dbs-770-ultimate-delivers-revised-yet-classic-in-cabin-experience.html |
| Std wheel "Sports - Colour Keyed Leather"; "Infotainment - Touchpad"; Premium Audio std, B&O option | confirmed (spec sheet; AIW confirms audio split) | https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/DBS%20770%20ULTIMATE%20Specification.pdf |
| Optional wheels (4 + Q carbon 12 o'clock pinstripe, only with the 2x2 carbon wheel) | confirmed; GT-wheel rim shape not documented (now [EST L]) | same spec sheet |
| No new cockpit electronics (letter lists only power + Yuasa 70 Ah L3 AGM) | confirmed as to letter content; conclusion re-tagged [EST M-H] because the letter also omits the confirmed column and paddle changes; 760 bhp (letter) vs 759 bhp (spec sheet) noted | https://static.nhtsa.gov/odi/tsbs/2023/MC-10236664-0001.pdf |
| Steering 13.09:1, 2.27 turns lock to lock | confirmed (spec sheet; owner's guide 12.40 also gives 2.27 turns) | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| 8.0-inch centre screen | confirmed (SL release "8.0" LCD screen"; DB11 release 8" TFT; Digital Trends; CarExpert) | https://www.digitaltrends.com/cars/2019-aston-martin-dbs-superleggera-review/ |
| Screen not touch; control dial + touch pad (favourite, quick access, back) | confirmed (guide 1.7; Digital Trends "non touch-responsive") | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| Daimler TFT cluster (DB11 = 12"), DBS three-zone mask with winglets | partly confirmed: DB11 12" TFT and DBS winglets/three zones confirmed; DBS TFT size and the "DB11 single flat panel" contrast unverifiable | https://www.automotiveworld.com/news-releases/aston-martin-unveils-db11-latest-illustrious-bloodline/ ; https://www.motor.es/noticias/aston-martin-dbs-superleggera-interior-fotos-espia-201847210.html |
| Cluster contents incl. Sport+ transmission temperature gauge | confirmed (guide 4.4, 5.12); tach-to-speedometer switch is documented for cruise only - "limiter" wording corrected | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| Maximum engine speed 7200 rpm | confirmed for the SL guide (12.41; DB11 V12 = 7000 rpm); not separately published for the 770 | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| P, R, [START], N, D push buttons, larger start button between | confirmed (guide 1.6; evo: "larger start/stop button" between P-R-N-D) | https://www.evo.co.uk/aston-martin/dbs/770-ultimate |
| Start bezel flashes red once; hold 3 s Quiet Start, flashes twice | confirmed (guide 5.4) | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| Paddles fixed, column mounted | confirmed (SL release "Fixed, full-length paddle shifters"; guide 5.7 "gearshift paddles mounted on the steering column") | https://www.astonmartin.com/en/our-world/news/2018/6/26/introducing-the-new-dbs-superleggera-two-illustrious-names-one-magnificent-super-gt |
| Faceted / hexagonal wheel, flat top and bottom | confirmed (Digital Trends; SL release "faceted Sports Plus steering wheel") | https://www.digitaltrends.com/cars/2019-aston-martin-dbs-superleggera-review/ |
| 11 steering-wheel items | confirmed as to items and functions (guide 1.8-1.9); left/right placement is from photos, not the guide text | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| Premium 10 ch 640 W; B&O 13 ch 1000 W | confirmed (guide 8.3) | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| Premium speaker set (12 drivers); B&O 13 drivers | confirmed; driver-count arithmetic correct | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| Interior dimensions 980 / 1145 / 1380 / 635 / 635 / 1235 mm | confirmed (SL guide 12.41; identical in DB11 21MY guide) | https://www.astonmartin.com/guides/MY53-19A321-AA.pdf |
| No glovebox | confirmed (guide "Cabin Storage" lists only door pockets, trinket tray, powered storage box; Volante adds load-space divider) - absence-based, M | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| Powered armrest positions 1/2, SD + 2 USB + 12 V (max 10 A) | confirmed (guide 3.35-3.38) | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| No Apple CarPlay / Android Auto | confirmed (Digital Trends 2019 SL "neither standard tools nor available extras"; City AM 770 "can't connect your phone via Apple CarPlay or Android Auto") | https://www.cityam.com/aston-martin-dbs-770-ultimate-review/ |
| Climate rockers + AUTO/MENU/A/C/DEMIST/rear heat/recirc/seat heat | confirmed (guide 6.2-6.4; AUTO hold = 22 deg C, fan 1-7); "3 LED" count is from photos, not the text | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| Airbags: dual-stage front, knee, seat side, roof curtains (Coupe; door-mounted on Volante); PAD switch on passenger end of the dash | confirmed (guide 3.10, 3.20; PAD market specific) | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| 3 HomeLink buttons on the rear-view mirror (Gentex UAHL5) | confirmed (guide 3.6 area) | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| Reichman quote: Daimler TFT + analog metal binnacle; crystalline push buttons | confirmed (DB11 article - lineage only) | https://www.thedrive.com/new-cars/2387/behind-the-scenes-in-geneva-with-the-all-new-aston-martin-db11 |
| Wheel rim width ~365 mm | unverifiable (estimate; ratio arithmetic checked) | https://preview.netcarshow.com/Aston_Martin-DBS770_Ultimate-2024-Interior.fe21421a.jpg |
| Driver H-point (1890, -380, 370) | unverifiable (estimate; arithmetic checked: 980-102 = 878, x cos 8 deg = 869; 1145-254 = 891, sqrt(891^2-190^2) = 870; side-photo scale 2805/1179 = 2.379 mm/px) | https://upload.wikimedia.org/wikipedia/commons/8/8d/2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Side.jpg |
| IMG-1 file resolution 5120 x 3840 | corrected to 2560 x 1920 (JPEG header of the served file); display scale factor 2.56 -> 1.28 | https://preview.netcarshow.com/Aston_Martin-DBS770_Ultimate-2024-Interior.fe21421a.jpg |
| Rear amplifier fuse page 12.24 | corrected to 12.28 (Rear Primary Fuse Box (H)); added Fuse Box (J) F14 5 A non-B&O amplifier | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| DB11 touchpad | clarified: optional on the DB11 at launch (std on SL and 770) | https://www.automotiveworld.com/news-releases/aston-martin-unveils-db11-latest-illustrious-bloodline/ |

Links spot-checked (25): owner's guides LY73-19A321-AA and MY53-19A321-AA, owner-guide index API (confirms only 19MY/20MY
SL guides and no 770 guide), 770 spec PDF, unveil DOCX, IMG-1 and IMG-2..IMG-8 (all 1024 x 768 live), both astonmartin.com
overlay tiles, Wikimedia side photo (4059 x 1423 confirmed), Automotive World, The Drive, Digital Trends, motor.es, evo,
City AM, Top Gear and Automotive Interiors World (both 403 to automated fetchers but live via a browser user-agent),
CarExpert NZ, NHTSA letter: all live. Dead/unreachable: the web.archive.org overlay-page link (src 8), marked UNVERIFIED.
The IMG-n to file-number mapping (which _13.._19 file shows what) was not re-viewed.

Summary: every key claim that rests on an official document checked out against the text of that document: production
split and timing, the 770-specific cockpit items (carbon paddles, armrest buckle, bespoke trim split, solid column), the
770 standard/optional wheel, infotainment and audio spec, steering ratio and turns, the 8.0-inch non-touch screen with
dial and touch pad, cluster contents, 7200 rpm, PRND/START layout and start-button behaviour, column-mounted paddles,
wheel buttons, audio amplifiers and speakers, interior dimensions, storage, airbags and HomeLink. The SL-sourced items
are correctly labelled as SL carry-over; carry-over to the 770 is supported by the 770 spec sheet, the aftersales letter
(DBS manuals apply to the 770) and the 770 reviews, though the letter is not an exhaustive change list, so the
"no new electronics" conclusion was re-tagged as an inference. Corrections were minor: IMG-1 file resolution (2560 x 1920,
not 5120 x 3840), the rear amplifier fuse page/box reference, the cruise-only (not limiter) speedometer switch, the DB11
touchpad being optional, and the unconfirmed DB11 "single flat panel" contrast and GT-wheel shape now flagged [EST L].
The geometric estimates (H-point, wheel size, cluster size) remain unverifiable but their arithmetic is correct.
