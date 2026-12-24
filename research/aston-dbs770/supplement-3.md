# ASTON MARTIN DBS 770 ULTIMATE COUPE - SUPPLEMENT 3: INTERIOR PACKAGE, HIDDEN AND STRUCTURAL INTERIOR PARTS

STATUS: research complete for this run (2026-10-25, run 2). Synthesis into the build spec is NOT done here (by request).
Targeted follow-up to interior-cockpit.md, interior-cabin.md, exterior-side-rear.md and official-sources.md: it settles
the cabin coordinates those reports disagree on and adds the hidden/structural interior parts (pedal box, cross-car
beam, HVAC and ducts, boot trim, rear console, lamps, seat-switch modules).

## Conventions
- Units mm, kg, degrees. Vehicle frame (OEM body grid): origin on the ground plane, on the centre plane, directly below
  the FRONT axle centreline; +X REARWARD (rear axle x = +2805, nose x = -915, tail x = +3800), +Y to the driver's RIGHT,
  +Z UP; kerb weight, standard ride height. LHD car described (driver at y < 0); RHD = mirror every driver-only item
  about y = 0 (pedal box, footrest, heel panel, column, knee airbag, HVAC blower/inlet hand, lower ducts all have
  separate LHD/RHD part numbers, listed where relevant).
- Tags: [OFF] Aston Martin document/photo, [REV] review/dealer/auction/independent parts catalogue, [MEAS] measured from
  an image or derived (arithmetic shown), [EST] engineering estimate (basis stated). Confidence H/M/L.
- "SL" = DBS Superleggera (2018-2023), "770" = DBS 770 Ultimate. "EPC" = the Aston Store (Nicholas Mee & Co.) public
  reproduction of the DBS SL parts catalogue (independent dealer, OEM-style phantom-car art, tagged [REV]); all 770s are
  2023 cars, so the "From 22MY" branches apply. The 770 press material says the cabin carries over ("retaining the
  instantly recognisable cabin environment of the current DBS"), so EPC interior parts are attributed to the 770 only as
  carry-over (M) unless a PY73 (2023, 770) number exists.
- "EPC-photogrammetry" (used in sections 1, 3, 8, 10): the EPC phantom-car diagrams are perspective renders from one
  virtual camera. I calibrated that camera on Coupe-Front-Cabin-Interior-Trim.jpg (1080 x 1080 px):
  * control points: front tyre-ellipse centres FL (497,773) -> (0,-833,347) and FR (205,546) -> (0,+833,347); rear
    half-shaft outer ends taken from Driveline.jpg (component end points (669,346) and (973,470), mapped into the master
    image by a SIFT/RANSAC homography: 223 inliers, median residual 0.73 px) -> (2805, +/-880, 347) (hub-nut end of the
    shaft, ~55 mm outboard of the tyre centre plane [EST]);
  * plus three left/right symmetric pairs (parcel-shelf rear corners, rear seat-back tops, rear seat bights) solved
    jointly (each pair adds its own unknown x, |y|, z);
  * result: f = 1076.8 px, principal point at the image centre, camera at (-1525, -2506, +2756) (front-left, above);
    reprojection residuals 0.4-4.1 px (~2-17 mm at the car). Checks: the right mirror tip (1150, +1072, 1000) projects
    to (387, 292), drawn at ~(395, 310); the nose (-915, 0, 450) projects to (69, 761), drawn at ~(60-90, 700-770).
  * other diagrams (rear cabin trim, luggage compartment, interior lighting, driveline) were mapped into the master
    image by SIFT homographies (133-223 inliers, median residual 0.7-0.9 px), i.e. they are the same virtual camera,
    only cropped/zoomed.
  * Limitation: one oblique view cannot fix depth along the viewing ray. A point is solved either on an assumed plane
    (stated each time) or by left/right symmetry. Sensitivity in this view: 1 mm of assumed y moves x by ~1.8 mm.
    Confidence of EPC-photogrammetry positions is therefore M-L (+/-60-120 mm), better for symmetric pairs.
- Images were viewed through WebFetch (the harness caches the fetched image) or through public image CDNs' own crop/
  contrast transformations (cloudinary motortrak, wsrv.nl); arithmetic was done in memory (python/OpenCV). Nothing was
  downloaded into the project.

## Sources (primary first)
| # | Source | Tag | URL |
|---|---|---|---|
| S1 | DBS Superleggera Owner's Guide 20MY LY73-19A321-AA (seat controls 3.2/4.18, interior lamps 4.19, ambient-light setting, audio 8.3, tool kit 12.7, fuse boxes and battery 12.24-12.30, fuel-flap release 12.49) - read as text 2026-10-25 | [OFF] SL, carry-over M | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf |
| S2 | DBS 770 Ultimate Specification, 6 Mar 2023 (interior spec, seat options) | [OFF] 770 | https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/DBS%20770%20ULTIMATE%20Specification.pdf |
| S3 | 770 press release 18 Jan 2023 ("retaining the instantly recognisable cabin environment"; "new solid mounted steering column") | [OFF] 770 | https://www.astonmartin.com/en-us/our-world/news/2023/1/18/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martin-s-super-gt-flagship |
| S4 | SPL-30-1754 aftersales launch letter, 28 Apr 2023 (770 battery Yuasa 70 Ah L3 AGM) | [OFF] 770 | https://static.nhtsa.gov/odi/tsbs/2023/MC-10236664-0001.pdf |
| E0 | Aston Store EPC index, DBS Superleggera parts 2018-2024 | [REV] | https://www.astonstore.co.uk/product-category/complete-catalogue-new/aston-martin-dbs-superleggea-parts/ |
| E1 | EPC Brake Actuation & Pedal (diagram + table) | [REV] | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Brake-Actuation-and-Pedal.jpg |
| E2 | EPC Front Cabin Interior Trim (carpets, footrest, heel panel, sill plaques; phantom car = calibration master) | [REV] | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Front-Cabin-Interior-Trim.jpg |
| E3 | EPC Rear Cabin Interior Trim (rear seats, parcel shelf, rear quarter trims; phantom) | [REV] | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Rear-Cabin-Interior-Trim.jpg |
| E4 | EPC Instrument Panel (From 22MY) (exploded IP) | [REV] | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Instrument-Panel-Assembly-up-to-22MY.jpg |
| E5 | EPC Cross Car Beam (From 22MY) | [REV] | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Cross-Car-Beam-up-to-22MY.jpg |
| E6 | EPC Floor Console (From 22MY) | [REV] | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Floor-Console-up-to-22MY.jpg |
| E7 | EPC HVAC Unit / Air Distribution / Air Intake / Climate Control Sensor | [REV] | https://www.astonstore.co.uk/wp-content/uploads/2024/06/HVAC-Unit.jpg ; .../Air-Distribution.jpg ; .../Air-Intake.jpg ; .../Climate-Control-Sensor.jpg |
| E8 | EPC Luggage Compartment (phantom) | [REV] | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Luggage-Compartment.jpg |
| E9 | EPC Car Battery | [REV] | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Car-Battey.jpg |
| E10 | EPC Interior Lighting (phantom) + Headliner | [REV] | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Interior-Lighting.jpg ; .../Coupe-Headliner-1.jpg |
| E11 | EPC Seat Switches | [REV] | https://www.astonstore.co.uk/wp-content/uploads/2024/07/DBS-Superleggera-Seat-Switches.jpg |
| E12 | EPC Sports Seating / Lightweight Seating / Rear Seatbelt / Front Seatbelt / Speakers / Rear & Front Sound Insulation / Airbag / Driveline | [REV] | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Sports-Seating.jpg ; .../Coupe-Rear-Seatbelt.jpg ; .../Coupe-Front-Seatbelt.jpg ; .../Speakers.jpg ; .../Coupe-Rear-Sound-Insulation.jpg ; .../Coupe-Front-Sound-Insulation.jpg ; .../Coupe-Airbag.jpg ; .../Driveline.jpg |
| P1 | Aston Martin pre-owned listing 30003837, 770 Coupe VIN SCFRMHAV2PGR10465 (console close-up photo with seat-switch module and armrest switch; side elevation) | [OFF] listing photos | https://preowned.astonmartin.com/en_gb/vdp/30003837 ; photo https://res.cloudinary.com/motortrak/image/upload/f_jpg/ims2/vehicle-media/aston-martin/DBS-770-Ultimate-Coupe/2023/SCFRMHAV2PGR10465/x2sx5ntaziculfotyly2.jpg |
| P2 | Aston Martin pre-owned listing 30001754, 770 Volante VIN SCFRMHCV6PGT10495 (roof-down seat/console views) | [OFF] listing photos | https://preowned.astonmartin.com/en_gb/vdp/30001754 ; photo https://res.cloudinary.com/motortrak/image/upload/f_jpg/ims2/vehicle-media/aston-martin/DBS-770-Ultimate-Volante/2023/SCFRMHCV6PGT10495/phicexyrz1hw3ozv0zpq.jpg |
| R1 | Magneto / City AM on the 2022 V12 Vantage optional carbon performance seat (manual 6-way, -7.3 kg) - Vantage context for the shared PY63 lightweight-seat frames | [REV] Vantage only | https://www.magnetomagazine.com/articles/aston-martin-unleashes-twin-turbo-v12-vantage-roadster/ ; https://www.cityam.com/aston-martin-v12-vantage-revealed/ |
| X | Sibling reports used as inputs: exterior-side-rear.md (glasshouse, rear screen, door from the dimensions.com SL drawing), interior-cockpit.md, interior-cabin.md, official-sources.md (EPC hierarchy) | - | local files |

======================================================================
## 1. Driver H-point / SgRP, heel point and eye point
======================================================================
No SAE package sheet (SgRP, AHP, L/H/W codes) for the DB11, DBS SL or 770 is public: searched for H-point, seating
reference point, seat height, "Innenmaße/Sitzhöhe" (German road-test data) - nothing found. The only official package
numbers are the "Interior Dimensions" table of S1 p.12.41 (front effective headroom 980, front effective leg-room 1145,
shoulder-room 1380, rear headroom 635, couple distance 635, rear shoulder-room 1235). The position is therefore fixed
from five independent constraints:

### 1.1 Evidence
| # | Evidence | What it gives | Tag |
|---|---|---|---|
| a | EPC Rear Cabin Interior Trim (E3), EPC-photogrammetry: REAR seat bight (cushion/back crease) solved by left/right symmetry at (2415, +/-358, 466); near (left) seat alone on y = -300: (2521, -300, 424); far seat alone on y = +300: (2329, +300, 500) | rear seat bight x = 2330-2520, best 2415 | [MEAS M-L] |
| b | Rear H-point = bight + (-80, +80) (H-point ~80 ahead of the back surface and ~80 above the crease for an upright rear seat) | rear H-point (2335-2440, +/-330, ~545); adopt (2400, +/-330, 550) +/-90 | [MEAS/EST M-L] |
| c | Official couple distance 635 (S1 12.41: "distance between the hip point for the rear occupant and the hip point for the front seat occupant") | FRONT H-point x = 2400 - 635 = 1765 | [OFF H] number, [MEAS M-L] result |
| d | Front carpet (E2), EPC-photogrammetry on plane y = -150...-200 (tunnel side): rear end of the front floor carpet (heel-board kick-up to the rear footwell) at x 1897-1971, z 513-561; front edge (toe-board top) at x 689-737 inboard, 463-520 outboard | the front seat's rails must end ahead of ~1950: rearmost H-point <= ~1820 (rail end ~H + 140). Rules out 1890 | [MEAS M-L] |
| e | Arm reach to the steering wheel (95th-percentile shoulder at H + (230, 540); comfortable reach 510-530 horizontally to the 9/3 grips; rim plane tilted ~22 deg) | wheel hub x = H - 280...-330. With the hub independently at ~1450 (sec. 2) -> H = 1730-1780. With H = 1580 the hub would be at ~1270, only ~90 behind the TFT (1180) - impossible; with H = 1890 the hub would be at ~1585 over the console dial | [EST M] |
| f | Side photo of 770 VIN 10465 (P1 listing photo oi94alvz3opbsfn9j8ok, contrast-boosted crop of the door glass): the only dark vertical object behind the glass is ~40-45 px (~44-50 mm) wide at x ~1930 inside the cabin: the width of 48 mm belt webbing descending from the B-post D-ring to the shoulder, NOT a head restraint (a head restraint is ~230 wide). interior-cabin.md read this object as the head restraint and so placed H too far forward | removes the only evidence for H = 1580 | [MEAS M] |
| g | Headroom: 980 - 102 = 878 along an 8 deg line; the line from (1765, 370) meets the inner roof at x = 1765 + 869 tan 8 = 1887, where the roof is 1284 outside minus ~45 roof/headliner stack = 1239; 1239 - 869 = 370 | H z = 370 (both earlier reports agree) | [OFF H]/[EST M] |
| h | Shoulder-room 1380 (door trims at +/-690), Sports Plus shoulder half-width ~280, ~20 mm gap; console side walls at +/-135 (sec. 5) and cushion half-width ~255 | seat centreline y = -/+385 (driver/passenger) | [EST M] |

### 1.2 Adopted driver package (LHD; RHD mirror y)
| Point | x | y | z | Tag / basis |
|---|---|---|---|---|
| Driver SgRP / H-point (design position) | **1765** (range 1690-1850) | **-385** | **370** | [MEAS/EST M-L] 1.1 a-h |
| Passenger H-point | 1765 | +385 | 370 | mirror |
| Rearmost H-point of the seat track | ~1805 | -385 | ~365 | [EST L]: SgRP set near the rear of travel in a low GT; rail ends at ~1945, just ahead of the floor kick-up (1.1 d) |
| Ankle pivot (L33 line) | ~925 | -300 | ~270 | [EST M]: 1145 - 254 = 891 from ankle to rearmost H; vertical 365 - 270 = 95; horizontal sqrt(891^2 - 95^2) = 886; 1805 - 886 = 919 |
| Accelerator heel point (AHP, heel on the carpet) | **~900** | **-300** | **~175** | [EST M]: ankle pivot minus ~25 in x, ~95 in z; carpet top ~175 (floor ~150 + 25 carpet/heel panel) |
| Driver eye (mid eyellipse) | **~1875** | -385 | **~1010** | [EST M]: H + (110, 640) for a ~25 deg back angle; 195 ahead of the B-pillar front line (2070 at the belt) and 75 above the 935 belt |
| Knee point (95th) | ~1210 | -300/-470 | ~545 | [EST L]: H + (-555, +175); knee bolster face must clear it by >= 60 |
| Hip-to-heel height (H30) | 195 | | | 370 - 175 |
| Seat back angle (design) | ~25 deg from vertical | | | [EST M] |

### 1.3 What changes in the other reports
- interior-cabin.md 2.3 (H 1580, AHP 715, eye 1660): ~185 too far forward; its basis (head restraint seen through the
  glass) was the belt webbing (1.1 f). Its rear H-point 2215 follows the same error.
- interior-cockpit.md 2.3 (H 1890, AHP 1020, eye 1930): ~125 too far rearward; its basis (rear passengers "under the
  rear quarter glass" at 2450-2550) overestimated the rear seat position by ~100 and the rails would then run into the
  floor kick-up (1.1 d). Its dashboard/console x positions were built independently of H and are kept (sec. 5), except
  that the armrest should move ~60-100 forward.

======================================================================
## 2. Steering-wheel centre, rim size, column angle
======================================================================
| Item | Value | Tag / basis |
|---|---|---|
| Wheel type (770 std) | "Steering Wheel - Sports - Colour Keyed Leather" (flat-top, flat-bottom faceted "Sports" wheel) | [OFF] S2 |
| EPC part family | Sports steering wheels "From 2022 MY": NY63-3600-AA/BA/DA and NY73-3600-DA (Y63 = Vantage programme numbering: the 22MY+ DBS sports wheel is shared with the Vantage family) | [REV] E0 / official-sources.md 9.1 H for the numbers |
| Rim size | **width 365 x height 350** (flat top/bottom) - no catalogue, dealer or aftermarket figure exists (searched "DB11/Vantage/DBS steering wheel diameter 360/365/370 mm, 36/37 cm": none). Kept from interior-cockpit.md (ratio to the ~155 mm airbag pad in two press photos) | [MEAS M] |
| Rim section | oval ~30 x 36, thicker at 9-10 and 2-3 o'clock | [EST M] (cockpit report) |
| **Wheel centre (hub/airbag face)** | **(1450, -385, 790)** | [EST M]: (i) arm reach from H 1765 gives 1435-1485 (1.1 e); (ii) eye (1875, 1010) to TFT centre (1180, 865) passes the rim top (x 1515, z 790 + 175 cos 22 = 952) at z 1010 - (1875-1515)/(1875-1180) x 145 = 935, i.e. the rim top hides the lower ~15-20 mm of the binnacle opening - matching the press photos, where the rim cuts the lower third of the binnacle; with chassis.md's z 900 the rim top (1062) would hide the whole cluster |
| Wheel y | on the seat centreline, -385 (interior-cockpit -380, chassis -370; within 15 mm) | [EST M] |
| Wheel plane / column angle | wheel plane tilted ~22 deg from vertical (top rearward) = column axis ~22 deg above horizontal, pointing down-forward to the rack | [EST M]; DB11-family column; no figure published |
| Column adjustment | electric reach and rake with memory and easy-entry tilt-away ("Easy Entry/Exit: Set steering wheel easy entry feature ON or OFF"); ranges not published (typ. +/-25 reach, +/-3 deg rake) | [OFF] S1 (functions); ranges [EST L] |
| Column mounting | to the cross-car beam via "DB11 Steering Column Support Adaptor" HY53-3F659-AA; 770: "a new solid mounted steering column" (mount change only, nothing visible) | [REV] E5; [OFF] S3 |
| Column shroud | DBS-Superleggera-Steering-Column-Cowl group; paddles column-mounted on top/lower paddle-shift brackets (Carbon 2x2 twill paddle-shift assembly) | [REV] E0 |

======================================================================
## 3. Rear +2 seats, rear bulkhead and parcel shelf vs the rear screen
======================================================================
Fixed exterior anchors (exterior-side-rear.md 2.4/8.1, dimensions.com SL drawing [MEAS M]): roof rear header
(roof -> rear screen) x 2593-2596, z 1194-1202; rear-screen top edge x 2655-2709 across y +/-438; rear-screen base
(centre) x 3339, z ~1000 (side corners (3285, +/-320)); screen slope 12-17 deg from horizontal.

### 3.1 Measured on E3 (EPC-photogrammetry; symmetric-pair solutions unless stated) [MEAS M-L]
| Feature | x | y | z | Note |
|---|---|---|---|---|
| Rear seat back top (head-pad top) | **2540** (2445-2645) | +/-360 | **~1030** (995-1073) | back tops tuck under the parcel-shelf front edge |
| Rear seat bight (cushion/back crease) | **2415** (2330-2520) | +/-358 | **~466** (424-500) | |
| Rear seat cushion front edge (top) | ~2080-2120 | +/-330 | ~490 | near-seat pick gave 2053; must lie behind the front seat back (front H 1765 + ~340 = ~2105 at z 550) -> 2080-2120 adopted |
| Rear H-point | **2400** | **+/-330** | **~550** | bight + (-80, +80) |
| Rear seat back angle | ~12-15 deg from vertical (bight -> top: dx 125, dz 565 -> 12.5 deg) | | | very upright |
| Parcel shelf, rear corners | **3030-3260** | +/-(365-480) | **~1000-1065** | symmetric solution (3026, +/-479, 1067); near corner alone on z 1000: (3259, -364) |
| Parcel shelf, front edge (with two scallops over the seat-back tops) | **2615-2655** | +/-(530-600) at the C-pillar trims | ~1000 | corner picks G/D at z 1000 -> x 2617-2655 |
| Shelf plan size | ~420-600 deep (x) x ~1050-1150 wide; flat, slight rise to the rear | | | |
| Where the shelf meets the glass | the rear-screen inner surface is at z ~1045-1065 at x 3100-3250, so the shelf's rear edge runs into the lower ~25 % of the rear screen; the bottom ~100-150 mm of the glass (x 3250-3339) sits over the shelf/lid gutter | | | consistent with official-sources CHMSL/rear-screen layout |

### 3.2 What the rear zone contains (EPC, carry-over [REV M])
| Item | Part / fact | Position [EST from 3.1 unless stated] |
|---|---|---|
| Rear seats | 2 sculpted buckets (shells + cushions) in the Rear Cabin Interior Trim diagram; ISOFIX anchors "located between the seat cushion and backrest"; owner's guide: with an ISOFIX child seat "move the seat directly in front ... fully forward" (tiny rear legroom) | bights (2415, +/-358, 466) |
| Rear centre console (tunnel) | "ASY CNSL UPR RR" LY73-045E24-AD (upper rear console), carries the **Coupe subwoofer grille** "Rear Centre Console Dark Chrome Subwoofer Speaker Grille" HY53-047A44-DC and the rear seat-belt buckle bezels (Dark Chrome / Satin Chrome HY53-611B90) | x ~2100-2600, y +/-110, top z ~560-650 |
| Subwoofer | Premium: "DB11 Coupe Premium ASK Audio Rear Subwoofer" JY53-18808-AB, 200 mm DVC "housed in the rear environment" (S1 8.3) = in the rear console between the seats, grille facing up/forward [OFF/REV M] | driver centre ~(2350, 0, 450) [EST L] |
| Rear quarter interior trims (L/R) | with rear speaker grille (100 mm + 19 mm tweeter per S1) and the "Rear Cabin Seatbelt Bezel" (belt exit) at the top; behind them "Rear Quarter Interior NVH" pads | from the B-post (x ~2100) to the shelf (x ~2650), |y| ~560-650 |
| Rear belt retractors | behind the parcel shelf at the outer corners ("Rear Seatbelt Retractor Jacket NVH"); belt exits a bezel in the shelf/quarter-trim corner | ~(2700, +/-520, 980) |
| Tether anchors | 2, "behind the top of the rear seats", on the parcel shelf under clip-on covers embossed with the tether symbol (S1) | ~(2700, +/-330, 1000) |
| Rear bulkhead | "Interior Rear Bulkhead NVH" + "L/R Rear Bulkhead NVH" + "Heel Board NVH" + "Upper Fuel Tank NVH" (Rear Sound Insulation group): a structural bulkhead behind the seat backs, below the shelf; the fuel tank's upper face is in the same insulation set (tank under the raised rear floor/seat platform; see supplement-1 for the tank) | bulkhead plane x ~2650-2750, z 450-1000; boot front wall behind it at x ~3040 (sec. 8) |
| No through-loading | no fold-down rear seat back or ski hatch in any source or EPC group | [REV M] |
Volante: no parcel shelf; the tonneau/roof well sits behind the rear seats (EPC "Tonneau trim assembly" PY73-L1900-DAW).

======================================================================
## 4. Pedal box, pedals and footrest
======================================================================
### 4.1 Parts and types (EPC E1, E2) [REV H for types and part numbers]
| Part | Number | Type / form |
|---|---|---|
| Accelerator pedal | DB11 Pedal Accelerator HY53-9F836-AA (+ screw M6x1.0x28) | **FLOOR-HINGED ("organ") pedal**: long rounded-rectangle pad hinged at its foot on a black plastic base block screwed to the toe board; the position sensor sits in the base behind the pad. Same module LHD/RHD |
| Brake pedal and bracket | LHD LY73-2450-BA (from 21MY; KY73-2450-BA earlier), RHD LY73-2450-DA | **PENDANT pedal**: black-painted steel arm, long S-curve, hanging from a top pivot shaft in a grey cast/pressed box bracket; the bracket carries the "Brake Pedal Sensor" HY53-SE14B836-AA and bolts with 3 studs (M8) to the bulkhead/booster ("Brake Actuator Booster Clip" LY63-9872-AA) |
| Driver footrest | LHD: bracket HY53-3N328-AC, cover plate HY53-12020-AD, pad assembly HY53-044J09-AA (RHD: HY53-3N234 / HY53-12021 / HY53-044J08) | a raised dead pedal: steel bracket on the left footwell side/toe board, a cover plate, and a separate pad |
| Heel support panel | LHD HY53-115A47-AD (from VIN L09789), RHD HY53-115A46-AB | a stiff panel under the carpet where the driver's heel rests (AHP area) |
| Carpets | Front Cabin LHD carpet assembly RY53-130A09-AA (DBS SL), left/right carpet assemblies | moulded carpet over toe board, floor and heel panel |

### 4.2 Shapes and sizes (EPC render proportions; no dimensioned source) [MEAS L]
| Item | Value |
|---|---|
| Accelerator pad | rounded rectangle ~70 wide x ~210 long, corner radius ~15, slightly convex; on a base ~80 wide x ~60 high; pad face inclined ~45-50 deg to the floor at rest; pivot at its lower end ~20 above the carpet |
| Brake pad | rounded square ~90 x ~85, corner radius ~15, mounted on the end of the arm, face inclined ~65-70 deg to the floor (near vertical, facing rearward-up) |
| Brake arm | ~20 x 12 section, S-curved, length pivot -> pad centre ~330 |
| Pedal box bracket | ~200 tall x 150 wide x 120 deep, grey |
| Footrest | flat pad ~90 wide x ~200 long on the inclined left footwell wall, angle ~40-45 deg |
| Finish | pads black ribbed rubber with a thin bright edge band (rendered light grey at the perimeter of both pads); no "sports pedal" option on the 770 spec sheet. Whether the edge is satin aluminium or grey rubber is not confirmed by a photo [L] |

### 4.3 Positions (LHD; RHD mirror) [EST M from the package in 1.2 and the carpet measurement in 1.1 d]
| Item | x | y | z | Note |
|---|---|---|---|---|
| Toe-board top edge (footwell front wall meets the bulkhead/kick panel) | ~520 outboard, ~710 at the tunnel | -700 / -175 | ~420 / ~370 | [MEAS M-L] E2 carpet edge |
| Toe-board / floor crease | ~800 | -150...-700 | ~175 | [EST M] |
| Accelerator pivot (pad foot) | ~810 | -300 | ~195 | heel ~90 behind it |
| Accelerator pad centre | **~745** | **-300** | **~265** | pad along a 45 deg line from the pivot |
| Brake pad centre | **~790** | **-410** | **~335** | ~45 behind and ~70 above the accelerator pad face, ~110 left of it |
| Brake pivot | ~690 | -410 | ~650 | under the dash, bracket on the bulkhead |
| Footrest pad centre | **~760** | **-590** | **~260** | left of the brake, on the footwell side |
| AHP (heel) | 900 | -300 | 175 | 1.2 |
| Pedal motion | brake: rotation about its top pivot (y axis), ~14 deg / ~80 mm pad travel; accelerator: rotation about its foot hinge, ~15-18 deg | [EST L] |

======================================================================
## 5. Dashboard side profile, centre console and tunnel
======================================================================
### 5.1 Windscreen base - which x is right
- Glass base (outer surface, centreline) at **x 591, z 904**, header at (1343, 1226), centreline rake 23.2 deg from
  horizontal (exterior-side-rear.md 2.4, from the dimensions.com drawing [MEAS M]). exterior-front.md's (590, 930) agrees.
- interior-cockpit.md's "windscreen base ~x 700, z ~900" is not the glass base: it is where the IP top pad meets the
  inside of the glass. With 5 mm glass, ~15 mm urethane/mould and the defrost grille set into the pad's front edge, the
  pad's forward edge meets the inner glass at **x ~640-680, z ~925-945** [EST M]. Use 591/904 for the glass and
  ~660/935 for the pad edge.
- interior-cabin.md's "inner header ~x 1150" is wrong: the inner header trim edge is at **x ~1300, z ~1190** (outer
  header 1343/1226 minus the header rail and trim) [EST M].

### 5.2 IP side profile (section at the driver centreline y = -385; [EST M] unless tagged)
| Point | x | z | Note |
|---|---|---|---|
| Pad meets the windscreen (defrost grille front) | 660 | 935 | 5.1 |
| Defrost grille slot (2 long grilles HY53-18C490 + L/R defrost ducts HY53-04432/33) | 680-730 | 935-940 | grille ~350 x 15 each side of the centre speaker |
| Dash-top crown | 800-1000 | 945-955 | gently domed, falls to the A-pillars |
| Binnacle hood leading edge / top | 1020 / 1090 | 955 / **975** | hood rises ~25-30 above the pad; winglets at y -385 +/- 190 |
| Cluster TFT face centre | 1180 | 865 | cockpit report; recessed ~60-80 under the hood, face tilted ~15-20 deg |
| Binnacle rear lip (hood trailing edge) | 1150 | 960 | |
| Driver fascia below the cluster | 1170 -> 1250 | 820 -> 700 | carries the outboard vent at y ~-690 (x 1250, z 800) and the lamp switch/EPB at its lower left |
| Column shroud (top / bottom at the wheel) | 1380-1420 | 735 / 660 | shroud ~140 wide, ~110 high |
| Knee bolster face (knee-airbag door) | 1130-1160 | 450-640 | 60-80 ahead of the 95th-percentile knee (1210, 545); "Driver Knee Energy Absorption Bracket" HY53-044J04 behind it on the cross-car beam; "Driver Knee Protector Plate" KY63-60K51-BA |
| Lower driver closure panel (under-dash "hush" panel) | 900-1150 | 380-450 | "IP Lower Driver Closure Panel" HY53-016C46-BA; houses the footwell lamp |
| IP depth at the driver (glass meeting point -> TFT face) | ~520 | | 660 -> 1180 |
| Overall IP depth at the centre (pad front -> screen face) | ~480 | | 660 -> 1137 (cockpit screen x) |
Passenger side (y +385): pad crown z ~950, fascia face ~x 1150-1200 at z 800, passenger airbag door in the top pad
(x ~800-1000), passenger knee/"knock" protector plate KY63-60K52 behind the lower fascia; no glovebox; IP lower
passenger closure panel HY53-016C47; outboard vent at (1250, +690, 800).

### 5.3 Centre stack and console (relative layout kept from interior-cockpit.md 8.0; absolute x re-checked against 1.2)
| Item | x | y | z | Size | Tag |
|---|---|---|---|---|---|
| Screen top / stack top | 1100 | 0 | 940 | 210 wide | cockpit [EST M] |
| Stack foot (meets the console) | 1450 | 0 | 470 | stack ~235 wide | cockpit [EST M] |
| Trinket tray | 1411 | 0 | 523 | ~150 x 80 | cockpit |
| Control dial | 1530 | -10 | 520 | Ø50 | cockpit |
| Touch-pad palm rest | 1600-1750 | 0 | top 565 | 150 x 90 x 50 | cockpit |
| Armrest lid (closed) | **1690-2110** (shift -30..-50 from 1720-2160) | 0 | top 600 | 170 wide, ~420 long | lid front ~H - 75, rear ~H + 345 (behind the backrest face at elbow height, as the photos show the lid continuing beside the bolster) [EST M] |
| Armrest slide switch ("Centre Console Armrest Control Switch", "<->" arrow, chrome rectangle ~45 x 30) | ~1680 | +/-95 on the console top shoulder, ahead of the lid | 590 | one each side (Volante photo P2 shows both) | [MEAS M] P1/P2 photos |
| Console length (stack foot -> lid rear) | ~660 | | | | |
| Total screen-to-lid-rear | ~1010 | | | | |
| Console width | 270 at the base (side walls y +/-135, z 200-450), 230 at the shoulder (z ~560), lid 170 | | | | [EST M] from shoulder-room 1380, seat width and photos P2 |
| Console side-wall height above the carpet | ~300 at the front (stack foot), ~420 at the armrest | | | | [EST M] |
| Transmission tunnel (structural, under the console) | ~300 wide x ~260 high at the front floor (carries the torque tube Ø~140 and the exhaust is outside it under the floor) | y +/-150 | top ~410 | | [EST M]; EPC "Centre Tunnel Brace" HY53-110023-AC, "L/R Tunnel Mount Bracket" for the cross-car beam |
| Tunnel width between the front seats (cushion inner edges) | ~270 (cushion inner edges at y = +/-(385-255) = +/-130) | | | | [EST M] |
RHD: the stack/console are identical (cockpit report); only the column/pedal side and the knee bolster swap.

======================================================================
## 6. Seat-adjustment switch plates
======================================================================
| Item | Value | Tag |
|---|---|---|
| Location (official) | "The seat adjustment controls are located each side of the centre console" | [OFF] S1 3.2 |
| Location (photos) | on the console's VERTICAL OUTBOARD SIDE WALL, low (just above the carpet), level with the front edge of the seat cushion: in P1 (770 Coupe 10465, lightweight seats) the oval chrome-ringed module sits low on the console side below the front of the touch-pad palm rest; in P2 (770 Volante 10495, Sports Plus seats) it sits on the console side just ahead of the passenger's cushion front roll. The small chrome RECTANGLE on the console top beside the armrest front is the armrest slide switch, not a seat switch | [MEAS M] P1, P2 |
| Position (driver plate centre; passenger mirrored) | **x ~1310 (range 1250-1380), y -137 (wall face), z ~290 (range 260-330)**; plate long axis horizontal along x, face vertical, facing outboard (-y for the driver) | [EST M]: cushion front edge at H - 430 = 1335; plate centred ~25 ahead of it; ~115 above the carpet (175) |
| Module form (EPC E11) | an oval/stadium plate with a bright chrome ring (Satin Chrome or Dark Chrome to match the interior pack), black face, set into a black rectangular housing (box ~170 x 70 x 45 deep, 4 screws) | [REV H] E11 |
| Plate size | ~150 long x ~55 high (ring ~5 wide), corner radius = half height | [MEAS L] EPC render proportions |
| Switches, 12-way Sports Plus (std): "L/R Lumbar Seat Adjustment Switch" HY53-14C698/699-AD | from the FRONT end: (1) round 4-way lumbar pad, Ø~22 in a chrome cup; (2) a row of 4 small square memory buttons "M", "1", "2", "3" (~8 x 8, pitch ~11) along the upper edge; (3) seat-base rocker shaped like a seat cushion (~45 x 14, horizontal): fore/aft, height, front tilt (raise front); (4) backrest rocker shaped like a seat back (~14 x 30, upright, at the REAR end): recline | [OFF] S1 4.18 items [2]-[5]; [REV] E11 render |
| Switches, 16-way option: "L/R Lumbar and Bolster Seat Adjustment Switch" HY53-14B709/14A701-AD | adds item [1] "LUMBAR/BOLSTER ADJUSTMENT SELECTOR SWITCH" (small up/down toggle beside the round pad: up = lumbar, down = bolster); the round pad then drives lumbar or bolster | [OFF] S1; [REV] E11 |
| Switches, Carbon Fibre Performance (lightweight) seat, 4-way (SSW5) | "2019 Vantage Dark Chrome / Satin Chrome L/R Seat Adjustment (4-way Move)" LY7Y-14B621/622: a smaller plate with one seat-base rocker (fore/aft + height) and no backrest/lumbar/memory switches; the backrest tips by the "Lower Seat Bkrst Release Strap" PY63-621A64 | [REV M] E0, E12 |
| Memory | stores seat, steering column and door-mirror positions (3 memories) | [OFF] S1; 770 US sticker "3-Position Memory" (interior-cabin.md) |
| Motion | rockers tilt ~8 deg about their own axis, pads rock ~5 deg | [EST L] |

======================================================================
## 7. HVAC unit, blower, ducts, cabin filter, cross-car beam (hidden; for X-ray/exploded views)
======================================================================
### 7.1 Parts (EPC E7, E4, E5, E12) [REV H for names/numbers; carry-over DB11 parts]
| Assembly | Parts in the EPC | Notes for modelling |
|---|---|---|
| HVAC unit (LHD HY53-SE18N407-AA, RHD -BA) | black moulded case with: "HVAC Heater Core Assembly" (silver Al core with 2 pipes), "HVAC Evaporator" (LHD -SE19850-AA) + "Expansion Valve", PTC heater ("hvac PTC Frame Cover Kit": a black slotted frame), "HVAC Stepper Motor Flap and Vent Actuator" (several, grey), "HVAC Motor And Fan Blower Assembly" (LHD -SE19F612-AA, RHD -BA) with "Blower Regulator", "HVAC Temperature Sensor", "Drain Tube Assembly" (black corrugated hose to the floor), "HVAC Wiring Harness", "HVAC Side Cowl Duct" (LHD/RHD), "L/R HVAC Inner Panel Opening Cover", gasket kit, "HVAC Pipeline Kit" (LHD/RHD, coolant/refrigerant pipes through the bulkhead), "HVAC Grommet - Heater to Bulkhead" | the exploded diagram shows the case with two outlet frames on top (light-green gaskets = demist/face outlets), the blower volute at one end with a square inlet flange (fresh/recirc), the evaporator and heater core sliding in from the side |
| Cabin air filter | "Air Pollen Filter for Aston Martin 2019+ Models" HY53-SE13ZE1-AA, in the HVAC unit (blower inlet side) | flat pleated element ~250 x 200 x 30 [EST L] |
| Climate sensors | "HVAC Electronic Climate Control Unit", "Outer Foot Duct Sensor", "Cabin Temperature Sensor", "Air Quality Sensor", "Ambient Temperature Sensor" | cabin sensor behind a small grille in the IP; air-quality sensor in the plenum |
| Air intake | "Air Inlet Duct" (LHD HY53-18A621-AD / RHD -BD) and "Heater Inlet Duct" (LHD/RHD) from the scuttle plenum through the bulkhead to the blower | fresh air enters under the windscreen cowl (leaf screen) |
| Air distribution | "L/R Outer HVAC Duct" (to the outboard face vents), "Lower Driver Duct" and "Lower Passenger Duct" (LHD/RHD; footwell outlets), "L/R Window De-Mist Adaptor Duct" + "Side Window Duct Grommet" (to the door/side-window demist), IP group: "L/R Windscreen Defrost Duct", "Windscreen Defrost Grille", "L/R Windscreen Defrost Duct Infill", "Demist Duct Support Brackets", "HVAC Duct Foam Seal"; door trim group: "Front L/R Door Air Duct" | the outer ducts are long curved black plastic ducts (rectangular ~110 x 50 section) sweeping from the unit outward and up to the dash ends; the lower ducts are short flattened elbows pointing into each footwell |
| Cross-car beam (LHD HY53-044B51-DE, RHD -CE) | cast/fabricated light-alloy beam with: "Steering Column Support Adaptor", "L/R Tunnel Mount Bracket" (two legs down to the tunnel), "Cross Car Beam CCB Plenum Brace" (up/forward to the scuttle), "Plenum Instrument Panel Cup Locator", "Driver End Panel Bracket", "Driver Knee Energy Absorption Bracket" (2 olive U-brackets), "HVAC Unit Support Bracket", "HVAC Blanking Plate", "HVAC to Bulkhead Mounting Pin", M8 Flexitol tolerance adjusters | the beam is an irregular box section, ~1450 long between the A-pillar hinge posts, thicker (column side) on the driver's side |
| Sound/heat | "Front Bulkhead Heatshield", "L/R Interior Front Bulkhead NVH", "Front Bulkhead Bottom NVH", "Front Tunnel Baffle NVH", "Plenum Baffle NVH", "Premium Audio IP Top Pad NVH" | felt/foam pads on the cabin face of the bulkhead |

### 7.2 Positions (LHD) [EST M-L: from the package (1.2, 5.2), the engine/bellhousing ending at x ~+500 (supplement-1 notes), the windscreen base (591/904) and the EPC exploded proportions]
| Item | x | y | z | Size (x x y x z) |
|---|---|---|---|---|
| Front bulkhead (dash panel), cabin face | 560-650 (top, behind the plenum) -> ~760 (toe board) | full width | 180-900 | inclined |
| Cross-car beam axis | **~1000** | -720 ... +720 | **~720** (rising to ~760 at the column side) | box ~90 x 70; column support at (1060, -385, 700) |
| Tunnel mount legs | ~1000-1050 | +/-150 | 450-720 | 2 legs |
| Plenum brace | 800 -> 1000 | -100...+100 | 900 -> 760 | |
| HVAC unit (centre, behind the stack) | **760-1060** | **-260 ... +300** | **450-860** | ~300 x 560 x 410 |
| Blower + filter housing (passenger side on LHD; driver side on RHD) | 750-950 | +250 ... +480 | 520-760 | volute Ø ~220 |
| Fresh-air inlet duct (plenum -> blower) | 600-760 | +300 ... +450 | 760-900 | |
| Heater/AC pipes through the bulkhead | ~640 | +150 ... +250 | ~600 | |
| Outer face-vent ducts (L/R) | 900 -> 1220 | +/-260 -> +/-690 | 750 -> 800 | ~110 x 50 section |
| Lower driver / passenger ducts | 950-1150 | -260...-420 / +260...+420 | 380-480 | flattened elbow, outlet ~150 x 35 into the footwell |
| Windscreen defrost ducts (L/R) | 700-900 | +/-80...+/-500 | 860-935 | flat, under the grilles |
| Side-window demist adaptor ducts | 1050-1150 | +/-600...+/-700 | 760-820 | to the door ducts |
| Drain tube | ~800 | +120 | 450 -> 180 (through the floor) | Ø20 corrugated |
| Centre speaker (Premium 100 mm DVC; B&O 100 mm + 19 mm) under the dash-top grille | ~760 | 0 | ~930 | grille Ø ~110 |
| Infotainment head unit / cluster fan | behind the screen ~(1000, 0, 800); "Driver Information Cluster Cooling Fan Assembly" behind the TFT | | | |
(The blower is on the passenger side because the EPC splits blower, air inlet duct and side cowl duct into LHD and RHD
parts; the hand of the blower is an inference [EST M].)

======================================================================
## 8. Boot interior and rear bulkhead structure; battery and subwoofer
======================================================================
### 8.1 Boot trim parts (EPC E8) [REV H names; carry-over DB11 parts]
"DB11 Boot Black Floor Carpet" HY53-45410-AF; "Boot Black Front Carpet Assembly" HY53-454B04-AD (the front wall);
"L/R Boot Black Side Trim Panel" HY53-454K65/K64; "Lower Compartment Carpet Side Panel Right Hand" HY53-454K64-AG;
"Boot Stowage Box Door" HY53-40930-AC; "Boot First Aid Storage Box" HY53-19N241-AB; "Load Compartment Retention
Strap Assembly" HY53-0936-AA; "Carpet Trunk Lid" HY53-68870-AE (lid lining); foam spacer blocks; fir-tree clips.
Heatshields group: "Boot Floor Insulation". Body: "L/R Boot Closing Plate", "Panel Rear Quarter Interior L/R",
"L/R Hinge Mounting" + reinforcements (Rear End group). Lid: carbon "Decklid Assembly", 2 gooseneck hinges
(HY53-C42700/701), 1 gas strut (KY73-C406A10-AB).

### 8.2 Geometry
| Feature | Value | Tag / basis |
|---|---|---|
| Volume | 270 L (Coupe), 260 L (Volante); max load 40 kg | [OFF] S1/S2 |
| Boot front wall (front carpet panel, vertical) | **x ~3040** (3014-3073), half-width ~325 at its face (panel ~650 wide between the hinge "ears"), from **z ~510** (floor) to **~765** (top) | [MEAS L] E8 EPC-photogrammetry, symmetric-pair solution of the panel's 4 corners (residual 4-8 px) |
| Boot floor | z ~510-530, flat, from x ~3040 to ~3650; ~1000 wide between the side trims at mid-length, narrowing to ~850 at the rear | [MEAS L]/[EST L]: 0.61 m x ~0.95 m x ~0.45 m deep -> ~0.26 m^3, consistent with 270 L |
| Hinge pockets ("ears") | two moulded carpet pockets at the front corners of the opening covering the gooseneck hinges, at y ~+/-430...+/-560, x ~3050-3250, z ~760-950 | [MEAS L] E8 (the two raised dark pods with bright hinge parts) |
| Side trims | moulded black carpet, follow the wheel-arch/quarter inner panels; the RIGHT trim carries the luggage-compartment lamp and is held by 2 fasteners; behind its lower part is the "lower compartment" (right rear corner) | [OFF] S1 12.49 ("The right side carpet for the luggage compartment (1) must be moved. Release the two fasteners (2) ... disconnect the luggage compartment lamp (3)"); EPC names |
| Stowage box | "stowage box tool kit in the luggage compartment" with tyre repair kit, towing eye, emergency fuel funnel, locking wheel-bolt key (opt.), first-aid kit (opt.) - a lidded box ("Boot Stowage Box Door") in the boot floor/side, most likely the left rear corner (the right one is the lower compartment) | [OFF] S1 12.7; side [EST L] |
| Opening | the lid hinges at the rear-screen base (x ~3300-3340, z ~1000) and its shut line wraps down the tail to z ~603 (exterior-side-rear.md 8.2): clear opening ~1050-1150 wide (side shut lines y +/-558...+/-602), ~420 long in plan from the hinge line to the rear edge, plus the vertical rear face | [MEAS M] exterior report |
| Loading lip (outer) | the opening's lower edge is the top of the rear bumper/lamp band at **z ~600-620** above ground at x ~3720-3760; the inner floor at ~520 is ~80-100 below the lip | [MEAS L] |
| Depth floor -> lid inner face | ~380-430 (lid skin z ~960-1000 at mid-length) | [EST L] |
| Battery | NOT in the boot: S1 12.30 "Vehicle Battery: Banner 92AH ... To access the vehicle battery remove the trim panel, located in the right rear environment"; S1 8.3 uses "rear environment" for the rear cabin ("200 mm ... subwoofer housed in the rear environment"), so the battery sits behind a trim panel in the RIGHT REAR of the CABIN (behind/beside the RH rear seat, next to fuse box K and the battery disconnect switch (l)); battery hardware (E9): clamp (770: PY73-10A668-BA for the smaller Yuasa 70 Ah L3 AGM of S4), 390 mm vent tube + elbow (needed because it is inside the cabin), Intelligent Battery Monitor, "Trickle Charger Socket Assembly" | [OFF] S1, S4; [REV] E9; position ~(2650, +450, 450) [EST L] |
| Subwoofer | NOT in the boot: rear centre console between the +2 seats (sec. 3.2) | [OFF] S1 + [REV] E6 |
| Volante | 260 L with a variable load-space divider ("Volante Roof Stowage Trimmed Divider Assembly", gas strut, microswitches) | [OFF] S1 / [REV] E0 |

======================================================================
## 9. Front seat dimensions and travel
======================================================================
No dimension, travel or mass of any DB11/DBS/770 seat is published (brochure, spec sheet, owner's guide, dealer data,
EPC tables all checked). Values below are modelling estimates tied to the package.
### 9.1 Parts (EPC E12) [REV H names]
- Sports Plus seat (770 std): DB11-family frames (LHD driver "Front Seat Frame", passenger frames with ISOFIX, top tether,
  adjustable bolster), "Sports Seat Squab Foam Assembly", "Fm Assembly Cushion", heater pads (cushion/squab), "Front Seat
  Climate Cushion/Squab Fan Assembly" (ventilated option), "Lumbar Support with/without Bolsters", "Sports Seat L/R Wing
  Support" (the shoulder wings), back-shell veneers (Carbon 2x2 twill, chopped carbon, Tamo ash), "Front Seat Track
  Position Sensor", track front/rear end caps, seat ECU bracket, driver/passenger "Front Seat Module", "Front Back Seat
  Release Guide" (the backrest release strap guide), OCS (occupant classification) mat with/without ventilation.
- Carbon Fibre Performance (lightweight) seat (770 option): "Front Lower Seat Assembly" PY63-60008/60009-BAW, "Lightweight
  Seat Frame" PY63-600C14/15, "Lower Seat Bkrst Release Strap" PY63-621A64-AAW, "Lower Seat Cushion Release Strap"
  PY63-605W01, "Lightweight Seat L/R Spacer Assembly" LY7Y-617C84/85, front/rear seat-belt guides (LY7Y-602B47/48,
  LY7Y-666B82/83), cushion heater pad MY83-14D698 (2019 Vantage parts family). Sister-model note: the 2022 V12 Vantage
  optional carbon performance seat is described as "manual six-way adjustment" saving 7.3 kg [REV R1, Vantage only];
  the DBS/770 version is electric 4-way (code SSW5, "Seat Adjustment (4-way Move)" switch) - do not copy the Vantage
  figures. (The 17 kg "carbon/Kevlar lightweight seats" seen in searches belong to the 2009 DBS Carbon Black, a
  different car.)

### 9.2 Dimensions [EST M-L]
| Quantity | Sports Plus (std) | Carbon Performance (option) | Basis |
|---|---|---|---|
| Overall height, rail base -> head-restraint top | ~950 (rail base z ~185, top z ~1105-1135) | ~940 | H z 370 + 735 (interior-cabin 16.1 profile) |
| Width over the shoulder wings | ~560 | ~545 | shoulder-room 1380 with seat centreline +/-385 leaves ~20 to the door trim |
| Width over the cushion bolsters | ~520-540 | ~510 | console side wall at +/-135 -> inner edge ~+/-130 at the seat |
| Cushion depth (front edge -> backrest face) | ~520 | ~500 | H - 430 to the bight |
| Backrest height (H-point -> head-restraint top) | ~860 | ~850 | |
| Backrest thickness | 120 (shoulder) - 150 (lumbar) | 30-45 shell + pads | |
| Fore/aft travel | **~240** (SgRP 1765 near the rear end: travel x ~1565-1805 at the H-point) | ~200 | [EST L]: typical premium power track; owner's guide asks for "fully forward" for rear ISOFIX use |
| Height travel | ~50 (z 345-395) | ~40 | [EST L] |
| Cushion tilt | ~+/-4 deg ("Raise front to tilt base of seat") | none | [OFF] function; range [EST L] |
| Recline | ~+15 / -10 deg about the recliner axis (H + (60, -60)); backrest tips forward ~35 deg for rear access via the release strap | fixed back, tips forward by strap | [OFF] function; angles [EST L] |
| Rails | 2 rails per seat, centres at y = seat centre +/-180, length ~480, on the floor at z ~165-185, x ~1460-1945 (design position) | same | [EST L] |
| Mass | not published (a typical 12-way heated power GT seat ~25-28 kg) | lighter; not published | [EST L] |

======================================================================
## 10. Ambient and interior lighting
======================================================================
| Item | Value | Tag |
|---|---|---|
| Ambient lighting exists | owner's guide vehicle settings: "Ambient Light Brightness - Select brightness level for ambient lighting" (one brightness setting; no colour-choice menu is listed) | [OFF] S1 |
| Lamp parts (Interior Lighting group) | "Led Ambient Lamp" 8D33-13B626-AB (a DB9-era LED module), "Light Guide Short" AD43-13D778-AA (Rapide-era part), "DB11 Interior LED Lamp" HY53-13776-AA, "DB11 Capacitive Map Lamp" HY53-13D764-AD, "DB9 LED Map Lamp Lens and Bezel Assembly", "Rapide Interior Lamp PCB Housing Assembly"; Headliner group: "Interior Lamp Ambient Bezel" KY53-13E714-AA | [REV H] E10 |
| Reading lamps | "Two reading lamps are located in the front header trim" - touch the bezel to switch; "An additional rear reading lamp can be found in the centre of the rear header" | [OFF] S1 4.19 |
| Positions measured on the Interior-Lighting phantom (EPC-photogrammetry, plane stated) [MEAS M-L] | front header lamp module (capacitive map lamps): (1376, 0, 1195) on y = 0; parts of the same module/mirror area (1358-1527, 0, 1069-1112); rear reading lamp: (2515, 0, 1163) on y = 0; passenger-side door light guide: a ~185 mm horizontal strip at z ~550-570 from x ~1405 to ~1590 on the door card (plane y = +760; the driver door has the mirror image, its pick was not usable); front footwell ambient lamps (under the IP lower closure panels): driver ~(860, -415, 500), passenger ~(990, +615, 500) on plane z = 500; lower door-card lamps near the front of each door ~(970, -835, 500) and ~(1000, +700, 250-440); a small lamp near the rear of the driver door ~(1990, -700, 675) (door courtesy/warning lamp) | [MEAS M-L] E10 |
| Luggage-compartment lamp | in the right boot side trim (S1 12.49) | [OFF] |
| Colour | white/warm-white LEDs; no multi-colour ambient system in any DBS/770 document or EPC part name; the light guide is a single short acrylic rod lit from one end | [EST M] (absence-based) |
| Model | footwell lamps: small rectangular lenses ~25 x 10 pointing down; door light guide: Ø5 rod emitting ~3000-3500 K white along the armrest/pocket edge; header lamps: two round touch bezels Ø~35 either side of the mirror foot + microphone grille; rear lamp: one round bezel in the rear header | [EST M] |

======================================================================
## Resolved contradictions
======================================================================
Only those touching this assignment; values to use, evidence, and which file holds the wrong value.
| # | Topic | Correct value (use) | Evidence | Wrong / superseded |
|---|---|---|---|---|
| 1 | Front H-point and driver package | H (1765, -/+385, 370); AHP (900, -300, 175); eye (1875, -385, 1010) | sec. 1: EPC rear-seat photogrammetry + official couple distance 635; carpet kick-up at 1900-1970 limits the seat rails; arm reach to the 1450 wheel; the "head restraint through the glass" is the 48 mm belt webbing | interior-cabin.md (1580 / 715 / 1660) too far forward by ~185; interior-cockpit.md (1890 / 1020 / 1930) too far rearward by ~125 |
| 2 | Rear-seat H-point | (2400, +/-330, ~550) | sec. 3.1 | interior-cabin.md 2215 (too far forward); interior-cockpit.md 2450-2550 (slightly too far rearward) |
| 3 | Steering-wheel centre | (1450, -385, 790), plane 22 deg from vertical, rim 365 x 350 | sec. 2: reach from H; cluster sight-line (rim top cuts the lower binnacle in photos) | chassis.md (1500, -370, 900): z ~110 too high (the rim would hide the cluster); interior-cockpit.md value confirmed (y -380 -> -385) |
| 4 | Seat switch plates | console vertical side wall, centre (1310, -/+137, 290), oval chrome-ringed plate ~150 x 55 | sec. 6: S1 text + photos P1/P2 + EPC module | interior-cockpit.md (1750-2000, z 420): wrong place (that is beside the armrest); interior-cabin.md (1450-1600, z 330): right wall and height, ~200 too far rearward |
| 5 | Parcel shelf / backlight | rear screen (glass) from the header x ~2600-2700, z ~1195 to the base x 3339, z ~1000 (exterior-side-rear.md correct); shelf x ~2635 (front edge) to ~3030-3260 (rear edge under the glass), z ~1000-1065, ~1100 wide | sec. 3.1 | interior-cabin.md (backlight top x ~2150; shelf x 2500-2800, z 860-900) - backlight 450-550 mm too far forward, shelf ~150 too low and too far forward |
| 6 | Windscreen base for the dash | glass base 591/904 (outer centreline); IP pad meets the inner glass at ~660/935; inner header trim edge ~1300/1190 | sec. 5.1 | interior-cockpit.md "~x 700, z ~900" is the pad edge, not the glass base (label error); interior-cabin.md inner header ~1150 wrong |
| 7 | Rear quarter glass extent | x 2070 (B-pillar strip) to the tip 2635 (exterior-side-rear.md) | exterior drawing; the rear seat back top (2540) sits under the rear part of the quarter glass | interior-cabin.md 2080-2480 (tip too short); interior-cockpit.md tip 2550 (photo, slightly short) |
| 8 | Door aperture half-width | aperture flange at the sill ~y +/-(850-880); door skin +/-891-912 is the narrowest part of the body | treadplate (EPC carpet edge) at y ~-730...-820 on z 380-400 (sec. 1.1 d calibration check) | interior-cabin.md "door aperture body side at y +/-985" (wider than the door skin itself) |
| 9 | Treadplate extent | x ~925-945 (front) to ~1780-1810 (rear), y ~-730...-820, z ~380-400 | E2 EPC-photogrammetry of the silver scuff plates on plane z 380-400 | interior-cabin.md x 820-1720 (~100 too far forward) |
| 10 | Battery location | right rear of the CABIN behind a trim panel (SL: Banner 92 Ah; 770: Yuasa 70 Ah L3 AGM per S4, new clamp PY73-10A668-BA) | S1 12.30 "right rear environment" + S1 8.3 usage of "rear environment" for the rear cabin; EPC vent tube | powertrain.md "in the boot at (+3300, +500, 350)" wrong; official-sources.md right on the place; for the 770 the battery type is the Yuasa (interior-cockpit.md/S4), not the Banner |
| 11 | Sill plaque numbering (cabin) | plaque reads "MADE IN GREAT BRITAIN \| ONE OF 300" (Volante "ONE OF 199") - run size, no serial | photos of two different Coupes (interior-cabin.md) | identity.md / official-sources.md "x of 300" wording (from the EPC part description) is not what is engraved |
| 12 | Fuel tank vs rear seats (cabin side only) | the rear seats occupy x ~2080-2650 with H at z ~550 on a raised platform over the tank ("Upper Fuel Tank NVH" in the rear insulation set); there is no room for a tank "between the rear seats and the rear axle" (seat backs at ~2600, axle/transaxle at 2805), and powertrain.md's tank centre (+2350, 0, 650) would sit inside the rear seat cushions | sec. 3 | identity.md and powertrain.md tank placement; supplement-1 owns the final tank geometry |
| 13 | Steering animation range (cabin side) | 2.27 turns lock to lock = +/-409 deg (S1 and the 770 sheet both give 2.27) | official | chassis.md +/-420 deg |

======================================================================
## Part list
======================================================================
New parts not in the other reports' lists, plus corrections. Zone values: exterior / interior / engine-bay /
underbody / chassis. "x2" = one entry for a left/right pair.
| id | name | category | zone | visible | description | key facts |
|---|---|---|---|---|---|---|
| pedal-box-bracket | Brake pedal box bracket | pedals | interior | no | Cast/pressed bracket under the dash that carries the brake pedal pivot and bolts to the bulkhead and servo. | LHD LY73-2450-BA (with pedal); 3 studs; ~200 x 150 x 120 |
| pedal-brake (correction) | Brake pedal (pendant) | pedals | interior | yes | Top-hinged pedal on a long S-curved arm that pushes the servo pushrod; wide pad for left- or right-foot braking. | pad ~90 x 85; centre (790, -410, 335); pivot (690, -410, 650) |
| pedal-accelerator (correction) | Accelerator pedal (floor-hinged) | pedals | interior | yes | Organ-type pad hinged at its foot on a base containing the position sensor (drive-by-wire). | HY53-9F836-AA; pad ~70 x 210; centre (745, -300, 265) |
| brake-pedal-sensor | Brake pedal sensor | pedals | interior | no | Switch/sensor on the pedal box that tells the ECUs the brake is pressed (stop lamps, cruise, start). | HY53-SE14B836-AA |
| footrest (correction) | Driver footrest (dead pedal) | pedals | interior | yes | Raised pad on the left footwell wall to brace the left foot. | bracket + cover plate + pad; centre (760, -590, 260); RHD mirrored |
| heel-support-panel | Driver heel support panel | trim | interior | no | Stiff panel under the carpet where the driver's heel pivots, so the carpet does not wear through. | LHD HY53-115A47-AD; at (900, -300, 170) |
| toe-board | Toe board panels (x2) | body | interior | no | Inclined footwell front walls between the floor and the front bulkhead. | HY53-111C60/61-AD; top edge x ~520 (outboard) - 710 (inboard), z ~370-420 |
| cross-car-beam | Cross-car beam | structure | interior | no | Alloy beam between the A-pillars that holds the steering column, dashboard and HVAC unit and braces the scuttle. | LHD HY53-044B51-DE; axis x ~1000, z ~720; 2 tunnel legs, plenum brace |
| knee-energy-brackets | Driver knee energy-absorption brackets | safety | interior | no | Deformable brackets behind the knee bolster that absorb knee loads in a frontal crash. | HY53-044J04-AB; knee protector plate KY63-60K51 |
| hvac-unit | Climate control (HVAC) unit | hvac | interior | no | Box behind the centre stack that filters, cools, heats and mixes the cabin air and sends it to the vents. | LHD HY53-SE18N407-AA; ~300 x 560 x 410 at x 760-1060 |
| hvac-blower | HVAC blower motor and fan | hvac | interior | no | Electric fan (seven speeds) that pushes air through the HVAC unit. | passenger side; 60 A fuse "HVAC Blower" |
| hvac-heater-core | Heater core | hvac | interior | no | Small radiator heated by engine coolant that warms the cabin air. | HY53-SE18476-AA |
| hvac-evaporator | A/C evaporator and expansion valve | hvac | interior | no | Cold heat-exchanger of the air-conditioning that cools and dries the air. | LHD HY53-SE19850-AA |
| hvac-ptc-heater | PTC auxiliary heater | hvac | interior | no | Electric heater that warms the air before the engine coolant is hot. | "PTC Frame Cover Kit" |
| cabin-air-filter | Cabin pollen filter | hvac | interior | no | Pleated filter in the HVAC intake that removes dust and pollen from fresh air. | HY53-SE13ZE1-AA |
| hvac-flap-actuators | HVAC flap stepper motors | hvac | interior | no | Small motors that move the blend and distribution flaps inside the HVAC case. | HY53-SE19B634-AA (several) |
| hvac-inlet-ducts | Fresh-air and heater inlet ducts | hvac | interior | no | Ducts that bring outside air from the scuttle plenum through the bulkhead to the blower. | LHD HY53-18A621-AD, -18A622-AD |
| hvac-outer-ducts | Outer vent ducts (x2) | hvac | interior | no | Long ducts from the HVAC unit to the face vents at each end of the dashboard. | HY53-19C804/805-AC |
| hvac-footwell-ducts | Footwell ducts (x2) | hvac | interior | no | Short ducts that blow warm air into the driver's and passenger's footwells. | LHD HY53-014K96/97-BB |
| defrost-ducts | Windscreen defrost ducts (x2) | hvac | interior | no | Flat ducts under the dash-top grilles that blow air up the windscreen. | HY53-04432/04433-AB |
| side-demist-ducts | Side-window demist ducts (x2, + door ducts) | hvac | interior | no | Ducts that feed the door/side-window demist outlets. | HY53-19E710/711-AA; door ducts in the door trim |
| hvac-drain-tube | HVAC condensate drain tube | hvac | underbody | no | Hose that drains water from the A/C evaporator out under the car. | HY53-19A699-AA |
| climate-sensors | Climate sensors (cabin, foot-duct, air-quality, ambient) | hvac | interior | no | Sensors that let the automatic climate control hold the set temperature and close recirculation in polluted air. | 4 sensors + climate ECU |
| front-bulkhead-insulation | Front bulkhead insulation and heatshield | nvh | interior | no | Felt/foam layers and a heatshield on the cabin side of the bulkhead that keep V12 noise and heat out. | Front Bulkhead Heatshield; L/R interior bulkhead NVH |
| seat-switch-module (correction) | Seat switch module (x2) | control | interior | yes | Oval chrome-ringed switch panel low on each console side: lumbar pad, memory M/1/2/3, seat-base and backrest switches. | 12-way HY53-14C698/699; 16-way HY53-14B709 / 14A701 (adds lumbar/bolster selector); ~150 x 55; centre (1310, -/+137, 290) |
| seat-switch-lightweight | Lightweight-seat 4-way switch (x2, option) | control | interior | yes | Smaller switch for the carbon performance seat: fore/aft and height only. | LY7Y-14B621/622 Dark or Satin Chrome |
| armrest-slide-switch | Armrest slide switch (x2) | control | interior | yes | Chrome-framed switch at the front of the armrest that slides the powered storage lid back and forth. | "Centre Console Armrest Control Switch"; "<->" symbol; ~45 x 30 at (1680, +/-95, 590) |
| seat-track-sensor | Seat track position sensor (x2) | seat | interior | no | Tells the airbag ECU how far forward the seat is so it can tune the front airbag. | HY53-14B426-AA |
| seat-ecu | Seat module / ECU (x2) | seat | interior | no | Controls the seat motors and memory. | "Front Seat Module" HY53-SE14C249; 25 A fuse each |
| seat-climate-fans | Seat ventilation fans (option, x2 per seat) | seat | interior | no | Fans in the cushion and backrest that pull air through the perforated leather (Sports Plus option). | HY53-8632-AB cushion, HY53-631B86-AB squab |
| occupant-classification-mat | Passenger occupant classification sensor | safety | interior | no | Mat in the passenger cushion that detects a child or empty seat so the airbag can be switched off. | "Sports Seat OCS Service Assembly" with/without ventilation |
| rear-console-upper | Rear centre console (between the +2 seats) | console | interior | yes | Raised trimmed console over the tunnel between the rear seats, carrying the subwoofer grille and rear belt buckles. | LY73-045E24-AD; x ~2100-2600, y +/-110 |
| rear-subwoofer (correction) | Rear subwoofer (Coupe) | audio | interior | no | 200 mm dual-voice-coil bass speaker in the rear console, behind a dark-chrome grille. | JY53-18808-AB (Premium); grille HY53-047A44-DC; not in the boot |
| rear-seat-buckle-bezels | Rear seat-belt buckle bezels | trim | interior | yes | Chrome bezels where the rear belt buckles come through the rear console. | HY53-611B90-GA Dark Chrome / -FA Satin Chrome |
| rear-belt-retractors | Rear seat-belt retractors (x2) | safety | interior | no | Inertia reels behind the parcel shelf corners for the rear lap-and-diagonal belts. | "Rear Seatbelt Retractor Jacket NVH"; ~(2700, +/-520, 980) |
| rear-bulkhead | Rear bulkhead with insulation | structure | interior | no | Panel behind the rear seat backs that separates the cabin from the boot and stiffens the rear body. | "Interior Rear Bulkhead NVH", "L/R Rear Bulkhead NVH"; plane x ~2650-2750 |
| heel-board | Rear heel board | structure | interior | no | Step at the front of the raised rear seat platform. | "Heel Board NVH"; x ~1950-2080, z 175 -> ~450 |
| parcel-shelf (correction) | Parcel shelf (Coupe) | trim | interior | yes | Fixed trimmed shelf under the rear screen behind the +2 seats; carries the tether-anchor covers and belt exits. | x ~2635-3150 (rear edge 3030-3260), z ~1000-1065, ~1100 wide |
| boot-front-carpet | Boot front wall carpet | trim | exterior | yes | Carpeted vertical panel forming the front of the boot, against the rear bulkhead. | HY53-454B04-AD; x ~3040, z ~510-765, ~650 wide |
| boot-hinge-pockets | Boot hinge pockets (x2) | trim | exterior | yes | Moulded carpet pockets at the front corners of the boot that cover the lid's gooseneck hinges. | y ~+/-430...560, z ~760-950 |
| boot-stowage-box | Boot stowage box and door | storage | exterior | yes | Lidded box holding the tyre repair kit, towing eye, fuel funnel and optional first-aid kit. | HY53-40930-AC door; first-aid box HY53-19N241-AB |
| boot-retention-strap | Luggage retention strap | storage | exterior | yes | Strap that holds small luggage in place in the boot. | HY53-0936-AA |
| boot-lid-lining | Boot lid lining carpet | trim | exterior | yes | Carpet on the underside of the carbon deck lid. | HY53-68870-AE |
| battery (correction) | 12 V battery | electrical | interior | no | Starts the V12 and powers the electrics; on the 770 a Yuasa 70 Ah L3 AGM behind a trim panel in the right rear of the cabin. | S4; clamp PY73-10A668-BA; vent tube 390 mm; IBS |
| battery-disconnect | Battery disconnect switch and rear fuse box K | electrical | interior | no | Isolator and fuse box beside the battery. | S1 fuse-box (K) and switch (l) |
| footwell-lamps | Footwell ambient lamps (x2) | lighting | interior | no | Small LED lamps under the dashboard that light each footwell (ambient brightness adjustable). | "Led Ambient Lamp" 8D33-13B626-AB; ~(860, -415, 500), (990, +615, 500) |
| door-light-guides | Door light guides (x2) | lighting | interior | yes (lit) | Short acrylic light rods along the door armrest/pocket that glow at night. | "Light Guide Short" AD43-13D778-AA; ~185 long at z ~560, x ~1405-1590 |
| header-map-lamps | Front header map lamps (capacitive) | lighting | interior | yes | Two touch-operated reading lamps in the front header trim beside the mirror. | HY53-13D764-AD; ~(1376, 0, 1195) |
| rear-reading-lamp | Rear reading lamp | lighting | interior | yes | Single reading lamp in the centre of the rear header. | ~(2515, 0, 1163) |
| boot-lamp (confirm) | Luggage compartment lamp | lighting | exterior | yes | Lamp in the right boot side trim. | S1 12.49 |
| cluster-fan | Instrument cluster cooling fan | electronics | interior | no | Small fan behind the TFT cluster that keeps the display cool. | "Driver Information Cluster Cooling Fan Assembly" |

======================================================================
## Reference images
======================================================================
| # | URL | Shows | View | Resolution | Good for measurement? |
|---|---|---|---|---|---|
| I1 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Front-Cabin-Interior-Trim.jpg | phantom car with the front carpets, sill scuff plates, footrest; calibration master | 3/4 front-left from above (camera ~(-1525, -2506, +2756)) | 1080 x 1080 | YES with the calibration in Conventions (M-L) |
| I2 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Rear-Cabin-Interior-Trim.jpg | rear seats, parcel shelf, rear quarter trims with speaker grille and belt bezel | same camera, zoomed (SIFT homography to I1) | 1080 x 1080 | YES (symmetric pairs) |
| I3 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Driveline.jpg | torque tube, rear half-shafts (rear hub points used for calibration) | same camera | 1080 x 1080 | YES |
| I4 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Brake-Actuation-and-Pedal.jpg | pendant brake pedal + box, floor-hinged accelerator | isolated 3/4 | 1080 x 1080 | shapes/ratios only |
| I5 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Instrument-Panel-Assembly-up-to-22MY.jpg | exploded IP: top pad with centre speaker and defrost grilles, tweeter pods, vents, knee bolster, closure panels | exploded 3/4 | 1080 x 1080 | part split/shapes |
| I6 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Cross-Car-Beam-up-to-22MY.jpg | cross-car beam, tunnel legs, knee brackets, column support | isolated 3/4 | 1080 x 1080 | shape |
| I7 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/HVAC-Unit.jpg ; https://www.astonstore.co.uk/wp-content/uploads/2024/06/Air-Distribution.jpg | HVAC case exploded (heater core, evaporator, PTC frame, blower volute, inlet flange, harness, drain); outer/lower ducts | exploded 3/4 | 1080 x 1080 | shapes |
| I8 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Floor-Console-up-to-22MY.jpg | floor console shells (front lower + upper rear), touch-pad module with chrome surround | exploded | 1080 x 1080 | shapes |
| I9 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Luggage-Compartment.jpg | boot trim tub in the phantom car (front wall, hinge pockets, side trims) | same camera as I1 (SIFT 166 inliers) | 1080 x 1080 | YES (L) |
| I10 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Interior-Lighting.jpg | interior lamp positions in the phantom car | same camera (SIFT 133 inliers) | 1080 x 1080 | positions on assumed planes |
| I11 | https://www.astonstore.co.uk/wp-content/uploads/2024/07/DBS-Superleggera-Seat-Switches.jpg | oval seat-switch module (lumbar pad, M/1/2/3, base and back rockers) | isolated 3/4 | 1080 x 1080 | layout |
| I12 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Car-Battey.jpg | battery, clamp strap, vent tube, IBS, trickle-charge socket | isolated | 1080 x 1080 | shapes |
| I13 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Airbag.jpg | curtain, seat-side, passenger and knee airbag modules in the phantom cabin (zoomed camera, not calibrated) | close 3/4 | 1080 x 1080 | layout only |
| I14 | https://res.cloudinary.com/motortrak/image/upload/f_jpg/ims2/vehicle-media/aston-martin/DBS-770-Ultimate-Coupe/2023/SCFRMHAV2PGR10465/x2sx5ntaziculfotyly2.jpg | 770 console: touch-pad palm rest, seat-switch module low on the console side, armrest slide switch | close 3/4 | 3840 x 2880 | position (relative) |
| I15 | https://res.cloudinary.com/motortrak/image/upload/f_jpg/ims2/vehicle-media/aston-martin/DBS-770-Ultimate-Volante/2023/SCFRMHCV6PGT10495/phicexyrz1hw3ozv0zpq.jpg | 770 Volante, roof down: Sports Plus seats, console side with the seat-switch module and armrest switches, door card | 3/4 from the passenger door | original (large) | proportions |
| I16 | https://res.cloudinary.com/motortrak/image/upload/f_jpg/ims2/vehicle-media/aston-martin/DBS-770-Ultimate-Coupe/2023/SCFRMHAV2PGR10465/oi94alvz3opbsfn9j8ok.jpg | 770 Coupe right side; contrast boost of the door glass shows the belt webbing at x ~1930 | side elevation (close camera) | 3840 x 2880 | x anchors between the axles |
| I17 | https://upload.wikimedia.org/wikipedia/commons/8/8d/2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Side.jpg | SL side elevation (Commons C15): B-pillar strip at ~x 2080, glasshouse | side | 4059 x 1423 | yes for glasshouse (interior not visible through the tinted glass) |
Cloudinary transformations work on these listing photos (e.g. insert "c_crop,x_950,y_880,w_1450,h_400/e_auto_contrast/" after
"/upload/") for zoomed, contrast-boosted crops.

======================================================================
## Gaps and estimates
======================================================================
1. No SAE package data (SgRP, AHP, L/H/W codes) exist publicly for the DB11/DBS/770; the front H-point (1765) rests on
   EPC-photogrammetry of the rear seats plus the official couple distance, cross-checked by three independent
   constraints. Realistic uncertainty +/-80 in x. If the published couple distance (635, identical to the published
   rear headroom 635) were a transcription error, the front H-point would move by the same amount; the carpet
   kick-up (1.1 d) and the arm-reach check (1.1 e) still bound it to ~1700-1820.
2. EPC-photogrammetry is single-view; positions of non-symmetric items depend on an assumed plane (stated). The camera
   model assumes the principal point at the image centre (a free principal point was unstable with the available
   control points). Rear-seat and parcel-shelf values are M-L; lamps L.
3. Steering-wheel rim size (365 x 350) and column angle (22 deg): no catalogue or dealer figure exists; estimates.
4. Pedal pad sizes come from EPC render proportions only; pad edge finish (aluminium vs grey rubber) unconfirmed - no
   footwell photo of a DBS/770 was found in the listings examined.
5. Dashboard side profile (5.2) is an engineering reconstruction bound by the windscreen geometry, the eye point and
   the cockpit report's measured stack layout; no section drawing exists.
6. HVAC/beam/duct positions (7.2) are estimates from packaging logic and EPC proportions; the blower's hand (passenger
   side) is inferred from the LHD/RHD part split.
7. Boot: only the front wall was measured (residual 4-8 px, L); floor, lip, opening and side trims are derived from the
   exterior lid geometry and the official 270 L. No photo of an open DBS/770 boot was located in the pre-owned
   listings examined (Atlanta 10465, 10259, Volante 10495).
8. Battery: the cabin location follows from the owner's-guide wording; the exact spot behind the RH rear trim is EST.
9. Seat dimensions/travel and seat masses: not published anywhere; all EST (9.2).
10. Ambient lighting: one brightness setting is official; colour (white) and the exact count of lamps/light guides are
    inferred from EPC part names and the phantom diagram.
11. Not done in this run (by request, research only): synthesis of these numbers into the build spec / registry.

======================================================================
## Verification (2026-10-25)
======================================================================
| Claim | Check | Result |
|---|---|---|
| Pedal parts HY53-9F836-AA, LY73-2450-BA/-DA, KY73-2450-BA/-DA, HY53-SE14B836-AA, LY63-9872-AA | live EPC page "Brake Actuation & Pedal" re-read (curl) | confirmed |
| Seat switches HY53-14C698/699-AD, HY53-14B709-AD, HY53-14A701-AD, LY7Y-14B621/622-AA/BA | live EPC page "Seat Switches" | confirmed |
| Interior lighting 8D33-13B626-AB, AD43-13D778-AA, HY53-13776-AA, HY53-13D764-AD, 8D33-13B716-AB, AD43-13D764-AC | live EPC page "Interior Lighting" | confirmed |
| Floor console HY53-047A44-DC (rear console subwoofer grille), LY73-045E24-AD, PY73-43548-AA, PY73-045K06-AAW, HY53-611B90-FA/GA | live EPC page "Floor Console (From 22MY)" | confirmed |
| "DB11 Coupe Premium ASK Audio Rear Subwoofer"; boot "Stowage Box Door", "First Aid Storage Box", "Retention Strap", "Lower Compartment Carpet Side Panel Right Hand"; "DBS Superleggera 770 Ultimate Battery Clamp" PY73-10A668-BA, vent tube, trickle charger socket | live EPC pages (Speakers, Luggage Compartment, Car Battery) | confirmed |
| Owner's-guide quotes (seat controls "each side of the centre console"; items [1]-[5]; "Ambient Light Brightness"; reading lamps front header + rear header; subwoofer "housed in the rear environment"; battery "trim panel, located in the right rear environment"; tool kit list; right boot carpet + lamp) | LY73-19A321-AA re-read as text (pdftotext, in memory) | confirmed verbatim |
| Same-camera claim for the EPC phantom diagrams | SIFT + RANSAC homographies to the master: rear cabin 142-172 inliers (0.68-0.82 px), driveline 223 (0.73 px), luggage 166 (0.76 px), lighting 133 (0.90 px); the zoomed airbag view does NOT match (8 inliers) and was not measured | confirmed for the four used |
| Calibration sanity | right mirror tip and nose project within ~10-20 px of the drawn features; treadplate solves to y -714...-819 on z 380-400 (plausible sill) | consistent |
| Steering-wheel diameter / seat dimensions / SAE package | further searches (DB11/Vantage/DBS wheel diameter; seat height/H-point; German test "Innenmaße") | nothing published - remain estimates |
