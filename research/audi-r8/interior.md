# AUDI R8 COUPE V10 PERFORMANCE QUATTRO (Type 4S facelift, MY2019-2023, LHD): INTERIOR BRIEF

Scope: everything you see from inside the cabin, as a static, to-scale replica: hard points, dashboard, binnacle, virtual
cockpit graphics, wheel, console, doors, seats, pedals, headliner, rear wall, colours. Not covered: exterior, powertrain, chassis.

Conventions: millimetres, degrees. Frame: x = REARWARD from the FRONT axle centre line, y = to the car's RIGHT,
z = UP from the ground. LHD, so the driver sits at negative y. Dial angles are clockwise from 12 o'clock as the driver sees them.
Tags: [OFF] manufacturer document, [REV] journalist/auction/registry/reseller, [MEAS] measured from an image or drawing (which one is named),
[EST] engineering estimate (basis given). Confidence H / M / L.

Source short names used in the tags:
- DRW = official vector dimension sheet (section "Sources" S1). FILM = official Audi CGI film of the exact target car (S2).
- PHOTO = official 4961 px driver-view press photo A1812845 (S3). DOOR = open-door photo BaT 144911-058 (S12).

Identity: R8 = 2nd generation, Type 4S, facelift shown Oct/Nov 2018, on sale early 2019, built to early 2024. "V10 performance quattro" is
the new name of the former "V10 plus" [OFF S4] H. NOT the first generation (Type 42, 2006-2015): that car has a central MMI screen and a
round-dial cluster, and nothing from it is used here.

--------------------------------------------------------------------------------------------------------------------------------
## 0. READ THIS FIRST
--------------------------------------------------------------------------------------------------------------------------------
1. CORRECTION TO THE BRIEFING: the R8 has NO round air vents. The three ROUND units in the centre are the three CLIMATE DIALS (each has its own
   small round display in its face). The air vents above them are one trapezoid pair with VERTICAL slats, framed in carbon. The outer vents sit in
   the DOORS, not in the dash. [OFF S5, FILM, PHOTO] H
2. There is no central screen. The only display is the 12.3 in "Audi virtual cockpit" in the binnacle (plus the three mini displays in the dials). H
3. The signature shape is the "monoposto": ONE continuous leather band, ~45 mm wide, that starts at the driver's door armrest, climbs over the front
   of the instrument binnacle and comes down on the right of the driver as a slanted strut into the centre console. It is mirror-symmetrical
   about the driver's centre line y = -362 (not about the car). Coordinates in 2.4. H
4. The passenger side is the "dashboard wing": one leather-wrapped slab with an aeroplane-wing section that floats over a dark gap. H
5. Almost everything below is MEASURED, not guessed: the official dimension sheet draws wheel, column, console and seats to scale, and Audi's own CGI
   film orbits the cabin of the exact target car. About 125 film frames were solved by bundle adjustment and locked to the dimension sheet.
   Check: a real-car press photo (PHOTO), once its camera is solved, fits the resulting points with a MEDIAN ERROR OF 1.5 mm (24 points). Typical accuracy of a
   [MEAS FILM] point is +/-5 mm, worst areas +/-12 mm (passenger door, far dash corners).
   The same points, polylines and cameras are stored machine-readable in the reference folder: measured-geometry.json.
6. Section 8 lists MATCHED CAMERAS (position, direction, field of view in this frame). Put your Three.js camera there, load the film frame as a
   background, and you can overlay your model on the real thing 1:1.
7. Recommended trim: launch car, black Nappa + black Alcantara, Mercato blue stitching, gloss carbon, bucket seats, quilted Alcantara roof (section 6).

Ten numbers to start with (full tables in section 2):
| What | Value |
|---|---|
| Driver centre line (wheel, cluster, seat) | y = -362 (passenger seat y = +360) |
| Steering wheel hub face centre (four rings) | (867, -362, 732), tilted 18.7 deg from vertical, top forward |
| Wheel size | 366 wide x 343 high (flat bottom), rim section ~32 x 38 |
| Virtual cockpit active area | centre (601, -363, 768), 292.5 x 109.7, tilted 9.4 deg from vertical |
| Binnacle hood, rear lip | (690, -362, 882) |
| Dash wing: front crease / rear lip | z ~802 at x ~575 / z ~698 at x ~720 |
| Climate dial faces | (735, -46, 654) (741, 18, 654) (747, 83, 654) |
| Console top surface | z = 484 (x 855) rising to 499 (x 1140) |
| Seat reference point (H-point) | (1261, -/+360, 315) +/-25 |
| Seat headrest top | z = 1111 |

--------------------------------------------------------------------------------------------------------------------------------
## Sources
--------------------------------------------------------------------------------------------------------------------------------
S1  [OFF] Audi dimension sheet "R8 Coupe V10 performance quattro, 11/18", vector PDF:
    https://www.audi-mediacenter.com/en/publications/dimensions/dimensions-r8-coupe-performance-1448/download
    All views share one scale (9.243 mm per PDF point); wheel, column, console and bucket seats are drawn dashed in side and plan view.
S2  [OFF] CGI film "Audi R8 V10 performance quattro - Interior - Animation" (Nov 2018, 95.5 s, 1920x1080, 30 fps):
    https://www.audi.com/en/videos/video/audi-r8-v10-performance-quattro-until-2024-interior-animation-4356
S3  [OFF] Press photo A1812845 "Cockpit" (4961x3661): https://www.audi.com/en/images/detail/audi-r8-coupe-v10-performance-quattro-69436
S4  [OFF] Press kit "The new Audi R8 - updated dynamics" (PDF, 23 p.):
    https://www.audi.com/en/the-new-audi-r8-updated-dynamics-for-the-high-performance-sports-car-11734/download
S5  [OFF] Press kit chapter "Interior": https://www.audi.com/en/the-audi-r8-until-2024-updated-dynamics-for-the-high-performance-sports-car-11734/interior-11743
S6  [OFF] Chapter "operating concept, virtual cockpit, MMI": https://www.audi.com/en/the-new-audi-r8-updated-dynamics-for-the-high-performance-sports-car-11734/the-operating-concept-the-audi-virtual-cockpit-and-the-mmi-11744
S7  [OFF] Facts and figures 2018: https://www.audi.com/en/the-audi-r8-until-2024-updated-dynamics-for-the-high-performance-sports-car-11734/facts-and-figures-11736
S8  [OFF] V10 performance RWD (2021) interior: https://www.audi-mediacenter.com/en/the-sheer-joy-of-driving-redefined-audi-r8-v10-performance-rwd-14405/the-interior-focused-on-the-essentials-14411
    and facts https://www.audi.com/en/the-sheer-joy-of-driving-redefined-audi-r8-v10-performance-rwd-14405/facts-and-figures-14406
S9  [OFF] Audi Technology Portal, "Audi R8 - Interior and Controls" (3/2015, pre-facelift): https://www.audi-technology-portal.de/en/download?file=1209
S10 [OFF] Press photos of the launch cars (4961 px): A1813455, A1813456 (Ascari Blue coupe), A1813713-716 (Kemora Gray coupe), A1813739/741/742/744
    (Vegas Yellow car), A1813504-507 (Kemora Spyder, palomino brown); URLs in the image INDEX.md
S11 [REV] BaT lot 177774, 2020 V10 performance: https://bringatrailer.com/listing/2020-audi-r8-v10-performance-coupe-2/
S12 [REV] BaT lot 144911, 2020 V10 Coupe Limited Edition, pastel silver: https://bringatrailer.com/listing/2020-audi-r8-v10-performance-coupe/
S13 [REV] BaT lot 257735, 2020 V10 performance Decennium: https://bringatrailer.com/listing/2020-audi-r8-v10-performance-coupe-7/
S14 [REV] Interior dimensions, US spec (SAE): headroom 38.5 in, legroom 40.9 in, shoulder 55.1 in: https://www.truedelta.com/Audi-R8/specs-757-2020 ;
    https://www.carexpert.com.au/audi/r8/2016/base/interior (977 / 1400 mm)
S16 [OFF] 2015 press kit chapter "Equipment" (matt CFRP on V10 plus, anthracite paint on V10): https://www.audi-mediacenter.com/en/the-fastest-production-audi-ever-the-new-audi-r8-4421/equipment-4435
    (page now returns 404; wording seen only through the search index)
S15 [REV] Wikimedia Commons, pre-facelift V10 plus: File:Audi_R8_4S_Cockpit.JPG, File:Audi_R8_V10_plus_Innenraum.JPG (CC BY 3.0),
    File:Audi_R8_dashboard.jpg (CC BY-SA 4.0)

--------------------------------------------------------------------------------------------------------------------------------
## 1. Reference images (166 files incl. the film)
--------------------------------------------------------------------------------------------------------------------------------
Folder: (private reference folder)/audi-r8/interior/ (INDEX.md there lists every file with size, URL, licence).
Private reference only; do not copy into the repository. All viewed and confirmed to be Type 4S.

| View | Best file(s) | Note |
|---|---|---|
| Driver's view, straight on (wheel, cluster, vents, dials, shifter, pedals) | drivers-view-straight-on-wheel-cluster-pedals__A1812845.jpg | 4961x3661, THE master image; camera solved (section 8) |
| Whole dash, straight on | anim_092.0s_dash-full-wide-2.jpg ; dash-full-straight-on-animation-still-1__A1813679.jpg | wide CGI, camera solved |
| Cabin plan view | anim_010.7s_plan-view-whole-cabin.png ; anim_012.4s_plan-view-driver-area.jpg | seats, console, shelf from above |
| Launch-car cockpit from driver's door | cockpit-from-driver-door-launch-car__A1813456.jpg ; cockpit-from-driver-door-kemora__A1813715.jpg | recommended trim |
| Dash from passenger side, light trim | dash-from-passenger-door-light__BaT144911-067.jpg | shapes easy to read |
| Dashboard wing | anim_066.0s_dash-wing-passenger.jpg ; anim_070.0s_dash-wing-outline-highlighted.jpg ; dash-wing-passenger-glovebox__BaT177774-154.jpg | |
| Monoposto arc | anim_018.4s_monoposto-arc-highlighted.jpg ; anim_022.6s_monoposto-legend.jpg | |
| Binnacle housing | anim_054.5s_cluster-housing-carbon-side.jpg ; cluster-hood-straight-on-start-screen__BaT144911-070.jpg | |
| Centre vents + climate dials | centre-vents-dials-straight-on__BaT257735-168.jpg ; anim_080.0s_climate-dials-far.jpg ; climate-dials-lit-and-bin__BaT177774-142.jpg | |
| Console from above | anim_083.2s_console-top-rear34.jpg ; console-from-above-rear-black__BaT177774-144.jpg ; shifter-button-row-from-above__BaT144911-080.jpg | |
| Console from the side, shifter | console-side-shifter-mmi-carbon__A1813714.jpg ; shifter-side-low__BaT177774-148.jpg | |
| Armrest / cup holders | armrest-closed__BaT177774-152.jpg ; armrest-open-cupholders__BaT177774-153.jpg | |
| Front bin (USB, 12 V, phone tray) | front-bin-usb-12v-phone-tray__BaT144911-081.jpg | |
| Steering wheel, Alcantara, straight on | wheel-alcantara-straight-on-large__BaT257735-165.jpg | Decennium has a 12 o'clock marker; the normal car does not |
| Steering wheel, leather | wheel-lower-half-straight-on-buttons__BaT144911-069.jpg ; commons_4S-cockpit__CC-BY-3.0.jpg | |
| Virtual cockpit, performance view | cluster-performance-view__BaT177774-139.jpg ; vc-performance-view-idle_anim-043.5s.png ; vc-performance-view-shiftlight-8200rpm_anim-048.0s.png | |
| Virtual cockpit, classic view | cluster-classic-view-red__BaT177774-138.jpg ; cluster-classic-view-car-temps__BaT144911-071.jpg | |
| Virtual cockpit, start screen | cluster-hood-straight-on-start-screen__BaT144911-070.jpg ; anim_036.0s_cluster-boot.jpg | |
| Bucket seat, side | seat-bucket-side-from-passenger-door__A1813455.jpg | |
| Bucket seat, front | seats-bucket-front-kemora-blue-stitch__A1813713.jpg ; seats-bucket-front-black-R8-logo__A1813744.jpg | |
| Sport seat, front / cushion / switches | seat-sport-backrest-front-diamond-light__BaT144911-064.jpg ; seat-sport-cushion-from-above-diamond-light__BaT144911-065.jpg ; seat-switches-side__BaT257735-145.jpg | |
| Seat back shell | seat-back-shell-folded-passenger__BaT177774-160.jpg ; seat-back-shell-folded-driver__BaT177774-161.jpg | |
| Driver door panel, straight on | door-driver-full-light-trim__BaT144911-058.jpg (camera solved) ; door-driver-full-black__BaT177774-126.jpg | |
| Passenger door panel | door-passenger-full-light-trim__BaT144911-062.jpg ; door-panel-passenger-black-leather__A1813741.jpg | |
| Door speaker lens and grille | door-speaker-bang-olufsen-grille__A1813739.jpg | |
| Pedals and footrest | pedals-footrest-straight-on__BaT144911-061.jpg ; pedals-straight-on-black__BaT177774-164.jpg | |
| Sill plates | sill-plate-R8-closeup__BaT177774-128.jpg ; sill-plate-full-length-passenger__BaT177774-134.jpg | |
| Headliner, visors, overhead console | headliner-quilted-from-driver-seat__BaT177774-167.jpg ; sun-visor-and-quilted-headliner__BaT144911-083.jpg ; overhead-console-reading-lights__BaT144911-082.jpg | |
| Mirror | mirror-view-forward__BaT177774-173.jpg ; overhead-console-lit-mirror__BaT177774-171.jpg | |
| Rear wall, shelf, window to the engine | rear-wall-from-passenger-door__BaT177774-158.jpg ; rear-shelf-from-driver-door__BaT144911-084.jpg ; rear-shelf-from-passenger-door__BaT144911-086.jpg ; rear-window-from-engine-bay-left__BaT177774-191.jpg | |
| Speakers, airbags, air ducts (labelled illustrations) | illustration-sound-system-speakers-labelled__A1813542.jpg ; illustration-airbags-passive-safety__A1813534.jpg ; illustration-air-conditioning-ducts__A1813535.jpg | |
| Film, whole | official-interior-animation-1080p.mp4 | 95.5 s, 30 fps |

--------------------------------------------------------------------------------------------------------------------------------
## 2. Hard points
--------------------------------------------------------------------------------------------------------------------------------
Method. (a) DRW was converted to polylines and calibrated on the wheelbase (2650) in x, on the shoulder width (1400) in y and on the height (1236) in z
(the side view is drawn 1.2 % too tall, corrected). (b) FILM frames were solved as pinhole cameras (median reprojection error 0.4 px) and locked to
DRW with the wheel rim, hub, satellites, side demisters, console height, door mirror and left-right symmetry. (c) PHOTO was then solved against those points.

Consistency: header (733,0,1166), roof skin, windscreen base and belt line agree with the sibling report exterior-chassis.md within 5 mm, so interior and body can be built in one frame.

### 2.1 Official interior dimensions
| Item | Value | Tag |
|---|---|---|
| Shoulder width | 1400 (at x ~1399) | [OFF S1] H |
| Elbow width | 1502 (at x ~1237) | [OFF S1] H |
| Maximum headroom | 977 (SAE style: 38.5 in) | [OFF S1; REV S14] H |
| Legroom (SAE L34) | 40.9 in = 1039 | [REV S14] M |
| Stowage behind the seats / front boot | 226 l / 112 l | [OFF S5] H |
| Overall height, width, wheelbase | 1236 / 1940 / 2650 | [OFF S1] H |
| Virtual cockpit | 12.3 in diagonal, 1440 x 540 px | [OFF S6; REV] H |

### 2.2 Steering wheel and column
| Point | x | y | z | Tag |
|---|---|---|---|---|
| Rim mid-point (half way top to flat bottom) | 841 | -362 | 752 | [MEAS DRW] H |
| Hub face centre = centre of the emblem ring | 867 | -362 | 732 | [MEAS DRW + FILM] H |
| Wheel plane tilt | 18.7 deg from vertical, top forward; axis direction toward the driver = (0.947, 0, 0.321) | | | [MEAS DRW] H |
| Rim top (outer) | 798 | -362 | 914 | [MEAS DRW] H |
| Rim bottom (outer, flat) | 890 | -362 | 590 | [MEAS DRW] H |
| Column shroud, front lower corner / top | 780 / 738 | -362 | 635 / 760 | [MEAS DRW] H |
| Paddle right / left (visible top face) | 791 / 786 | -242 / -479 | 755 / 758 | [MEAS FILM] M |
| Stalk tip right (wiper) / left (indicator) | 772 / 769 | -178 / -537 | 744 / 750 | [MEAS FILM] M |
| Cruise stalk (short, lower left) centre | 782 | -488 | ~700 | [MEAS FILM y; EST z] L |
Adjustment: manual reach and rake. The wheel in PHOTO sits 27 mm lower and 11 mm further forward than nominal and stands more upright (15.8 instead of 18.7 deg) [MEAS PHOTO] M.

Wheel outline in the wheel's own plane, origin = emblem centre, (right, up), mm [MEAS PHOTO, cross-checked with DRW 363-365 wide] H:
- Outer edge: circle R 183 centred at (0, +12), cut flat at up = -148, corners R 60. Overall 366 x 343.
- Inner edge: circle R 153 centred at (0, +12), cut flat at -113, corners R 50; at 9 and 3 o'clock the grips swell inward to |right| = 136 between up +35 and -70.
- Rim section: ~32 (radial) x 38 (fore-aft) oval; front face level with the emblem plane.
Everything else on the wheel is in 3.5.

### 2.3 Instrument binnacle
| Point | x | y | z | Tag |
|---|---|---|---|---|
| Virtual cockpit active area, centre | 601 | -363 | 768 | [MEAS FILM + PHOTO] H |
| ... corners | 610 / 592 | -510 / -218 | 714 (bottom) / 823 (top) | [MEAS, size OFF] H |
| ... plane | 9.4 deg from vertical, top forward: x = 594 + 0.165 (815 - z) | | | [MEAS FILM] H |
| Rev counter ring centre / outer diameter | 601 | -363 | 768 / 97 | [MEAS] H |
| Coolant gauge / fuel gauge (separate LED fields) | 605 / 602 | -515 / -211 | 755 | [MEAS FILM] H |
| Tell-tale bar (dark lens under the hood) | 605 | -443 .. -283 | 837 (18 tall) | [MEAS FILM] H |
| Hood pad: front end / middle top / rear lip | 378 / 560 / 690 | -362 | 838 / 866 / 882 | [MEAS FILM, x from DRW] M-H |
| Hood pad, widest | 583 | -506 .. -218 | ~848 | [MEAS DRW x,y] H |
| Carbon housing, rear frame outer corners | 655-666 | -563 / -164 | 712 (bottom) .. ~845 (top) | [MEAS DRW x,y; FILM z] M |
| Bright strip under the display, centre / outer dips | 615 / 613 | -362 / -437 and -298 | 720 / 718 | [MEAS FILM] H |
| Small button right of the column (display light) | 631 | -257 | 680 | [MEAS FILM] M |
| Rotary light switch, centre | ~655 | ~-545 | ~610 | [EST from S10 A1813456] L |

Hood pad outline in plan (x, y), symmetric about y = -362 [MEAS DRW] H: (378,-362) (379,-333) (385,-306) (397,-281) (415,-262) (434,-250) (462,-242)
(520,-228) (568,-218) (596,-219) (607,-222) (630,-233) (653,-248) (671,-268) (688,-303) (696,-362).
Carbon housing outline in plan (x, y), right half, mirror for the left [MEAS DRW] H: (275,-292) (349,-271) (456,-238) (498,-223) (515,-214) (548,-193) (580,-173)
(595,-166) (633,-165) (666,-164) (670,-175) (646,-243).
Bright strip (display frame) path, right half (x, y, z), mirror for the left [MEAS FILM] M: (650,-251,850) (640,-195,800) (634,-185,746) (633,-206,725) (625,-257,714) (613,-298,718) (615,-362,720).

### 2.4 Monoposto arc (centre of the brief's "wrap-around")
Outer/upper edge of the band, 3D polyline from the driver's door to the console [MEAS: x,y from DRW, z from FILM] H to x = 580, M beyond:
  door: (876,-663,526) (848,-668,556) (800,-655,589) (750,-645,622) (698,-632,657) | gap between door and dash at (650,-604,697) |
  dash: (576,-598,745) (560,-583,764) (505,-563,778) (414,-528,806) (349,-502,810) (305,-477,816) (277,-444,817) (269,-406,817) (266,-362,816)
        (272,-300,813) (288,-265,810) (325,-235,802) (379,-212,802) (457,-181,794) (539,-150,772) (576,-137,754) = trim gap line, end of the dash part
  strut: (599,-125,735) (640,-118,712) (671,-110,692) (711,-96,665) (749,-93,635) (779,-88,600) (810,-83,565) (837,-76,517) (872,-72,482) ends on the carbon console trim
  then the strut runs on beside the console, down to (924,-106,434) and the floor tunnel at (998,-85,395).
Centre of the double stitched seam on the strut: (599,-137,735) (640,-133,709) (671,-127,689) (705,-122,674) (741,-119,657) (774,-116,632) (808,-113,605)
(834,-106,558) (859,-97,503) (894,-93,478) (926,-87,478) [MEAS FILM] H.
Band width 47 at the front, ~42 on the strut. Its inner edge is ~10 lower than the outer edge at the front and ~28 lower at the gap line (580,-168,725) [MEAS FILM] M. The trough floor inside it lies at z ~785 [EST] L.

### 2.5 Dashboard
| Point | x | y | z | Tag |
|---|---|---|---|---|
| Windscreen base (glass lower edge) at the centre line; it hides behind the bonnet's rear edge at (-37, 0, 841) | 0 | 0 | ~795 | [MEAS DRW x; z extrapolated along the glass, same value as exterior-chassis.md] M |
| Visible glass lower edge (end of black print) at centre / corners | 95 / 340 | 0 / +/-675 | 854 / 845 | [MEAS DRW] H |
| Windscreen outer surface at the centre line (x,z) | (65,838) (165,895) (304,969) (416,1025) (531,1079) (632,1123) (731,1166) | | | [MEAS DRW] H |
| Dash skin, front edge under the glass | ~15 | 0 | ~795 | [EST from the plan view] L |
| Dash top at the front | 100-300 | any | 805-815 | [MEAS FILM] M |
| Defroster slot | 159-235 | -248 .. +242 | ~812 | [MEAS DRW x,y] H |
| Centre speaker grille, outline (x,y) | (268,-3) (278,-147) (293,-156) (325,-133) (378,-79) (382,0) (378,74) (325,127) (293,150) (278,141) | | 805 | [MEAS DRW; FILM z] H |
| Corner speaker grille (each dash end) | 209 .. 371 | +/-507 .. +/-629 | ~815 | [MEAS DRW] M |
| Side demister vent: front-inner / rear-inner / rear-outer corner | 469 / 546 / 542 | +/-582 / +/-606 / +/-642 | 809 / 803 / 814 | [MEAS FILM + DRW] H |
| Wing: front crease line | see below | | ~802 | [MEAS DRW x,y; FILM z] H |
| Wing: rear lip (lowest edge, above the dark gap) | see below | | ~698 | [MEAS DRW x,y; FILM + PHOTO z] H |
| Wing: right end, lower rear corner | 652 | 617 | 691 | [MEAS FILM] H |
| "quattro" badge (73 x 11), centre height | 719 | 209 .. 282 | 715 | [MEAS FILM] H |
| Centre vent face, centre | 698 | 10 | 741 | [MEAS FILM + PHOTO] H |
| Switch strip under the wing | 694-699 | -96 .. +139 | 654 .. 675 | [MEAS PHOTO] H |
| Climate dial faces 1 / 2 / 3 | 735 / 741 / 747 | -46 / 18 / 83 | 654 | [MEAS FILM + PHOTO] H |
| Climate dial flap (tab) lower ends | 732-747 | -49 / 16 / 80 | 611 | [MEAS] H |
| Glovebox handle | 663-679 | 185 .. 289 | 608-622 | [MEAS FILM + PHOTO] M |
| Glovebox lid lower edge | ~640 | 150 .. 600 | ~505 | [EST from PHOTO, S11-154] L |
Wing front crease (x,y,z): (139,-307,805) (199,-278,803) (346,-199,797) (479,-113,803) (539,-2,805) (560,150,804) (578,292,802) (592,420,798) (603,529,792) (614,558,790) (636,573,785) [MEAS] H
Wing rear lip (x,y,z): (710,-114,706) (723,-21,707) (735,89,703) (730,200,699) (720,293,698) (711,360,698) (700,436,697) (690,500,697) (680,562,696) [MEAS] H
Wing section at y = +290 (x,z): (578,802) (640,785) (690,748) (715,712) lip (720,698) underside back to (690,682) (640,676) [MEAS ends, EST between] M

### 2.6 Centre console
| Point | x | y | z | Tag |
|---|---|---|---|---|
| Front bin: flat lid (horizontal) | ~690 .. 749 | -72 .. +75 | 533 | [MEAS FILM] M |
| Front bin: polished grip strip on the lid's rear edge | 750 .. 755 | -45 .. +48 | 537 | [MEAS] H |
| Button row in front of the lever (5 keys) | 800 .. 810 | -75 .. +76 | 520 | [MEAS] H |
| Hazard key centre | 810 | 0 | 520 | [MEAS] H |
| Shift plate corners | 855 / 952 | -66 / +78 | 484 (front) / 493 (rear) | [MEAS] H |
| Lever: window with "P" / top of grip / foot | 922 / ~905 / ~928 | -4 | 552 / 598 / 494 | [MEAS] M |
| Volume knob, centre top | 929 | 59 | 502 | [MEAS] H |
| MMI panel corners | 975 / 1119 / 1146 | -62..+75 / +47 / -48 | 493 / 498 / 499 | [MEAS] H |
| MMI knob, centre of top face | 1025 | 7 | 508 | [MEAS] H |
| Polished cross bar | 1104 .. 1100 | -49 .. +52 | 496 | [MEAS] H |
| Parking brake key | 1122 | -35 | 500 | [MEAS] H |
| Carbon trim, top outline (x,y) | (800,-72) (845,-75) (925,-80) (996,-69) (1072,-66) (1167,-69) tip, (1145,19) (1134,46) (1120,56) (1083,63) (1028,73) (953,88) (885,96) (839,99) (800,92) | | 482 .. 500 | [MEAS FILM] H |
| Carbon side panel, driver side, lower corner | 978 | -97 | 441 | [MEAS FILM] H |
| Console leather flank, passenger side edge | 995 / 1101 / 1158 | 105 / 92 / 87 | 495-500 | [MEAS FILM] H |
| Step up to the armrest (runs slightly slanted) | 1199 .. 1170 | -68 .. +76 | 500 to 511 | [MEAS FILM] H |
| Console side profile (top line) | (900,495) (1146,499) (1190,490) (1230,460) (1253,452) (1328,453) | | | [MEAS DRW] H |
| Armrest lid | 1150 .. ~1450 | -52 .. +60 | 508-511 | [MEAS DRW front, FILM rear] M |
| Belt buckle | 1265 | -/+113 | ~430 | [MEAS FILM x,y] M |
| Rear end of console / media drive face | ~1550 / ~1630 | +/-85 / -85..+130 | <= 470 / ~440 | [MEAS FILM x,y; EST z] L |
The strut's lower line in side view runs (762,616) to (998,395) [MEAS DRW] H.

### 2.7 Doors (driver side; mirror y for the passenger side). x,z as if the door is closed
[MEAS FILM] for points with y, [MEAS DOOR] for outlines (13 control points, residual <= 8 px = ~5 mm) M-H.
| Point | x | y | z |
|---|---|---|---|
| Door vent, opening: top front / bottom inner / bottom outer / outer bulge | 654 / 744 / 754 / 688 | -623 / -653 / -701 / -684 | 793 / 716 / 723 / 788 |
| Door vent: slider on the middle slat / thumb wheel | 708 / 746 | -664 / -677 | 770 / 730 |
| Passenger door vent (independent measurement): top / bottom inner / bottom outer / slider | 653 / 738 / 743 / 702 | 625 / 657 / 710 / 668 | 794 / 713 / 722 / 767 (mirror check: within 10 of the driver side) |
| Tailgate (boot) key / mirror knob / window keys | 759 / 795 / 847 | -660 / -676 / -693 | 626 / 605 / 560 |
| Switch panel corners: front tip / rear outer / rear inner | 698 / 881 / 865 | -632 / -727 / -677 | 659 / 545 / 530 |
| Release handle, front top / rear bottom tip | 882 / 1030 | -731 / -749 | 621 / 586 |
| B&O lens on the bass grille, front / rear end | 697 / 847 | -635 / -649 | 519 / 520 |
| Inner belt line (top of the trim at the glass), +/-10; FILM reads 5-15 higher, kept level with the exterior belt line of exterior-chassis.md | 548 / 720 / 880 / 1086 / 1550 | -745 | 833 / 843 / 847 / 853 / 864 |
Outlines (x,z), driver door:
- Panel outline: top = belt line above, x 534 to 1556; rear edge (1556,849) (1529,736) (1505,617) (1477,519) (1440,450) (1398,408) (1319,377); bottom (1200,372) (1069,363) (849,351) (652,341).
- Double-stitched "swoosh" seam between upper roll and dark middle zone: (1540,767) (1406,777) (1241,789) (1120,795) (1057,788) (990,769) (848,720) (690,674).
- Soft insert (Alcantara on the target car): top (1439,662) (1358,690) (1244,710) (1122,731) (1057,733) (990,725) (847,685) (672,638); rear (1442,640) (1420,570) (1397,518).
- Armrest top: (1398,527) (1343,547) (1258,558) (1136,565) (1006,559) (896,551); its stitched front edge z ~521; underside z ~500; map pocket below down to z ~430.
- Lower bowl of the armrest moulding: (1398,523) (1372,491) (1329,467) (1235,450).
- Mid-range speaker grille around the handle: (1166,595) (1149,624) (1110,670) (1058,695) (1018,696) (920,675) (784,641) (768,630) (791,615) (919,633) (990,632) (1046,575) (1151,579);
  round driver visible behind it: centre (1041,651), diameter 88.
- Bass grille in the strut (y ~-650): (966,446) (905,492) (835,522) (769,538) (683,521) (609,506) (631,474) (717,437) (794,428) (959,445).
- Oval pad above the vent ("eyebrow"): (963,805) (904,824) (780,826) (621,820) (561,799) (722,722) (853,759) (939,783).
- Carbon wedge at the front edge of the door (faces the dash end): (730,704) (688,739) (629,768) (550,779) (554,645), y ~-605 .. -635.
Door surface levels: belt roll y ~-745, insert y ~-752, armrest edge y ~-690, strut y ~-650 (these set the 1400/1502 official widths) M.

### 2.8 Seats
The dimension sheet draws the R8 BUCKET SEAT. Seat centre line y = -/+360. All [MEAS DRW] H unless noted. It is drawn in the design position; real travel is ~+/-120 fore-aft [EST].
| Item | Value |
|---|---|
| H-point (seating reference) | x 1261, z 315 +/-25. DRW draws the headroom arrow foot at (1261, 331); SAE headroom 977 back-calculates to z ~300 [MEAS + EST] M |
| Cushion front tip | x 845, z 342 |
| Cushion overall width | padded part 484 at x 1050 (y -112 .. -596), 392 at x 897; with the outboard base cover 510 (y -622 from x 970 to 1200) |
| Cushion centre panel width | 332 at the front (x 950), 295 at x 1360 |
| Cushion side bolster top | z 420 from x 956 to 1160, falling to 366 at x 1271 (hip notch) |
| Seat base (black plinth) underside | z 243 .. 265 (x 1241 .. 922), rear foot down to 229 (x 1417) |
| Recline pivot cover | centre (1354, 372), diameter 42 |
| Backrest bolster front edge (side view) | (1335,386) (1306,440) (1313,507) (1362,584) (1431,674) (1451,719) (1458,787) (1482,865) |
| Backrest rear shell line (side view) | (1596,795) (1586,723) (1567,615) (1550,541) (1534,449) (1503,351) (1487,306) (1451,236) |
| Backrest overall width at the shoulder wings | 524 (y -95 .. -619) |
| Shell depth at the shoulders | x 1465 (wing tip front) .. 1609 (rear centre) |
| Headrest top / width at the top | z 1111 / 157 at z 1095, 210 at z 1043 |
| Neck/shoulder (front view, y,z) | (-510,937) (-462,1043) (-433,1097) (-359,1111) (-276,1092) (-218,965) (-192,930) (-133,893) (-112,856) |
| Headrest front pad (y,z) | (-459,887) (-434,1005) (-403,1073) (-355,1076) (-310,1073) (-279,1005) (-252,887) |
| Belt guide strap with press stud | x ~1551, y -532 (outboard), z ~940 [MEAS FILM x,y] M |
Cushion plan outline (x,y), driver, inboard side; mirror about y = -357: (850,-357) (855,-215) (877,-192) (897,-161) (953,-134) (1039,-119) (1167,-112) (1309,-121).
Front thigh pad seam (a shallow V pointing to the rear): (993,-185) (1017,-201) (1059,-288) (1078,-340) (1078,-374) (1059,-426) (1017,-513) (993,-529).
Cross seams on the cushion at x ~1279, ~1330 and ~1391 (foot of the backrest).
SPORT SEAT (optional, or standard with the diamond quilting): same position and height; cushion ~520 wide x ~510 long with a 150 long smooth thigh roll, backrest ~530 wide,
softer shoulders, integrated headrest without the opening [EST from S11/S12 photos against the bucket] L.

### 2.9 Pedals, floor, sill
| Item | x | y | z | Tag |
|---|---|---|---|---|
| Accelerator (floor hinged, 63 wide at the foot, ~47 at the top, 240 long) foot / top | 393 / 272 | -209 / -172 | 183 / 393 | [MEAS FILM foot H; tilt EST 60 deg] M |
| Footrest (57 wide, ~283 long; the top 40 hide behind the lower dash trim) foot / visible top / real top | 374 / 253 / 232 | -471 / -489 / -492 | 173 / 383 / 419 | [MEAS FILM foot + pitch H; tilt EST 60 deg] M |
| Brake pad (97 wide at the top, 77 at the bottom, 72 high), centre | 343 | -312 | 345 | [MEAS FILM] M |
| Floor carpet in front of the pedals | 380-700 | | ~168 | [MEAS footrest foot] M |
| Floor under the seats | | | ~160 | [EST] L |
| Door opening lower edge (outer sill line) | 431 .. 1558 | +/-~850 | 214 .. 250 | [MEAS DRW] H |
| Painted inner sill crest / sealing line | 450 .. 1500 | +/-~730 | ~285 | [EST from S11-119, S11-131] L |
| Sill plate (aluminium strip 560 x 38 with "R8") | ~650 .. ~1210 | +/-~800 | ~245 | [EST from S11-128/134] L |

### 2.10 Roof, windscreen, mirror, rear wall
| Item | x | y | z | Tag |
|---|---|---|---|---|
| Windscreen top edge (header) at the centre | 731 | 0 | 1166 | [MEAS DRW] H |
| Lining front roll / overhead console lower face | 814 | 0 | 1128 | [MEAS DRW] H |
| Roof outer skin at the centre line | 731 / 1027 / 1266 / 1503 / 1756 / 1914 | 0 | 1166 / 1225 / 1236 / 1226 / 1199 / 1174 | [MEAS DRW] H |
| Lining height above the driver | 1260 .. 1390 | -362 | ~1167 | [OFF 977 back-calculated] M |
| Lining at the centre line, highest | ~1260 | 0 | ~1190 | [EST 46 below the skin] M |
| Rear-view mirror head (216 x 62) | 658 .. 699 | -108 .. +108 | 1046 .. 1104 | [MEAS DRW] H |
| Mirror foot / sensor cover on the glass | 570 .. 707 | -32 .. +32 | 1051 .. 1138 | [MEAS DRW] H |
| Sun visors, folded up | 705 .. 769 | +/-147 .. +/-510 | 1105 .. 1140 | [MEAS DRW] H |
| A-pillar trim, inner edge at the dash / at the roof | ~330 / ~760 | +/-~665 / +/-~545 | ~850 / ~1125 | [MEAS DRW] M |
| Rear window (cabin to engine bay), visible opening | ~1860 | +/-378 (at z 1055), flat bottom +/-286 | 968 .. 1104 | [MEAS DRW y,z] H, x [MEAS FILM] M |
| Rear trim top edge (ledge under the window) | ~1860 | +/-430 | ~930 | [MEAS DRW z; FILM x] M |
| Rear wall (carpet face with net pocket) | ~1800 at z 750 | +/-560 | 520 .. 820 | [MEAS FILM plan] M |
| Luggage step behind the seats: front edge / top | ~1620 / 1650-1790 | +/-600 | ~250 .. 500 / ~515 | [EST from S12-084/086] L |
| B-pillar belt outlet | ~1570 | +/-~650 | ~860 | [MEAS DRW side view] M |

Eye point for a camera: (1360 .. 1420, -362, 965 .. 975). Audi's own film ends exactly there: (1360,-369,965) [MEAS FILM] H.

--------------------------------------------------------------------------------------------------------------------------------
## 3. Geometry descriptions (how to model it)
--------------------------------------------------------------------------------------------------------------------------------
Layering that makes this cabin read correctly, from front to back: (1) dark dash base with defroster and grilles; (2) the passenger wing slab floating
on it; (3) the arc band; (4) the free-standing binnacle inside the arc; (5) the steering wheel; (6) the wide console that joins the strut.
Build 2, 3 and 4 as separate closed meshes with real gaps (4-10 mm, black) between them; the "floating" look comes from those shadows. [OFF S5, S9: "free-standing housing", "dashboard appears to float"] H

### 3.1 Monoposto arc
- One swept band. Sweep the section below along the polyline in 2.4; keep the band's top face normal roughly (0,0,1) at the front, turning to face the driver and up on the strut.
- Section (width 45, looking along the band): flat-topped roll, outer edge R 6 with a 3-4 mm black shadow gap to the dash pad, slight crown (2 mm), inner edge R 10 that drops ~25 into the trough.
- A DOUBLE STITCHED SEAM runs along the middle: two stitch rows 9-10 apart with a 1 mm groove between, stitch pitch ~5. Thread is grey/black on the arc itself even on the
  blue-stitch car; the blue thread is on the doors, seats, wheel and lever boot [MEAS PHOTO, S10 A1813456] H.
- Trim splits: a 1 mm gap line across the band at x ~576 on both sides (dash part to strut/door part). On the left the band jumps from dash to door at x ~650: shut gap 8-10.
- Left leg = door strut: from the door's front edge down and back to the armrest; it carries the switch panel on its outer flank and the bass speaker below it.
- Right leg = console strut: seen from the driver's seat it is the bold diagonal between footwell and centre stack. Below the band its flank toward the driver is a large panel with
  an inset ALCANTARA (or leather) teardrop pad; outline (x,y,z): (656,-135,503) (693,-131,520) (737,-126,528) (775,-122,525) (811,-118,511) (860,-113,485) (899,-109,462) (925,-106,439) tip
  (917,-107,429) (890,-110,421) (830,-116,426) (742,-126,445) (673,-133,476) [MEAS PHOTO on the flank plane] M.
- Trough (floor of the ring in front of the hood): satin black plastic, z ~785, with a rounded-rectangle service lid between x 295-385, y -404..-321 [MEAS DRW] H.

### 3.2 Dashboard wing (passenger side)
- Slab from the arc (y ~-114) to the passenger door (y ~613). Upper surface is a single convex sheet: nearly flat behind the crease line, bending to ~45 deg over the last 80 mm, thick rounded rear lip R ~10,
  then a hard undercut. Crease and lip polylines in 2.5; section at y = 290 in 2.5.
- The crease is a soft tangent break plus one seam; toward the arc it swings forward and disappears against the arc at (139,-307): that sweep is the "S" you see in anim_070.0s (outlined in white).
- Leather with a double-stitched cross seam ~45 before the right end [MEAS FILM] M. "quattro" badge: raised satin-aluminium plate 73 x 11 with dark blue-grey letters, its centre ~15 above the lip (RWD cars: "RWD" [OFF S8]).
- Right end: a CARBON wedge fills the triangle between the wing end, the dash end and the door; it lines up with a matching carbon wedge on the door (2.7).
- Under the lip: 18-20 dark gap, then the switch strip (centre, 3.4) and to the right a soft-touch lower band ~30 high, then the glovebox lid.
- In front of the crease the dash top is soft black foam skin, matt, with the speaker grille (fine slots) and defroster slot.

### 3.3 Instrument binnacle
- Housing: a wedge that is 142 wide at the front (x 275) and 398 wide at the rear frame (x ~660). Material: GLOSS CARBON on the target car. (2015 press kit: matt CFRP inlays on the V10 plus, anthracite anodised paint on the V10; CFRP optional for the virtual cockpit housing and the vents [OFF S16] M.)
  The rear frame is a rounded trapezoid, wider at the bottom third, corners R ~45, with a 6-7 wide satin-chrome strip as inner lip. The bottom strip dips twice (at y -298 and -437) and rises 2-3 in the middle to clear the column.
- Hood: separate, egg-shaped leather pad (plan outline in 2.3), 20-25 thick at the rear lip, edge band 25 wide with a double seam; it rises ~44 from front to rear lip and overhangs the display by ~90.
- Under the hood: a dark smoked trapezoid lens 160 x 18 with the tell-tales (4.8).
- Display: one flush black glass whose visible outline is a rounded trapezoid; the TFT is hidden at the corners by the black mask. Left and right of the TFT, in the same black panel, slightly angled toward the driver [EST], sit two parallelogram gauge fields (coolant, fuel).

### 3.4 Vents, climate dials, switch strip
Centre vent (one unit, two outlets):
- Lies IN the wing surface; plane normal (0.751, -0.117, 0.650), i.e. tilted ~49 deg from vertical and turned ~9 deg toward the driver. Centre (698, 4, 741) [MEAS PHOTO] H.
- Outline in its plane (u right, v up): (-105,59) (-100,61) (-15,53) (-9,47) (21,42) (26,44) (48,39) (73,33) (89,22) (102,7) (114,-13) (120,-30) (120,-40) (116,-47) (110,-48) (-74,-31) (-80,-26) (-83,-17). 225 wide, ~105 high.
- Frame: carbon, 8-10 wide, with a 2 mm bright line on the inner edge; the left side is a broad carbon face (30 at the top).
- Middle web: satin black parallelogram (-10,40) (18,36) (32,-26) (5,-24) with TWO knurled thumb wheels (ribbed, white marks), 30 long x 5 wide, 14 apart.
- Slats: 5 straight vertical slats per outlet, 3 thick, pitch 14, leaning with the frame (tops at u -79,-66,-52,-38,-23 / 25,38,53,68,84; bottoms at -62,-49,-34,-21,-6 / 40,53,69,82,96).
  The third slat of each outlet carries a slider: dark tab 12 x 38 with a polished 3 x 24 insert. Behind the slats, black horizontal vanes.
Door vents (one per door): same family, tall trapezoid (points in 2.7), 3 slats, slider on the middle one, one lying thumb wheel at the bottom, carbon frame that runs forward to a point.
Side demisters: 80 x 60 trapezoids in the dash ends, 5 slats, plain black.
Climate dials (3, left to right: fan / temperature / air distribution) [OFF S5: styled after jet turbines] H:
- Axis tilted ~18.7 deg up like the wheel, turned ~13 deg toward the driver [MEAS PHOTO] M. Each: cylindrical neck out of the strip (30 dia), knurled black barrel 40 dia x 14, bright ring, then the face: bright ring 34.5 outer, black glass 30 with a mini display.
- Below each dial hangs a tongue-shaped flap (push key): 32 wide at the top, 24 at the bottom, 38 long, bright rim, dark centre with symbol: "MAX" defrost / "OFF" / "REAR" defrost.
- Display content: dial 1 fan symbol, bar level, "A/C"; dial 2 "21.0" (or "22.5") and "AUTO"; dial 3 seated figure with arrows and a car (recirculation). White on black.
Switch strip above the dials: 235 x 20, satin dark grey, 4 cells: seat heater left (icon at y ~-75), two blanks, seat heater right (y ~118).

### 3.5 Steering wheel (R8 performance leather/Alcantara wheel)
All (right, up) in the wheel plane, origin = emblem centre; h = height above the emblem plane toward the driver [MEAS PHOTO] H unless noted.
- Rim: outline in 2.2. Alcantara all round on the target car (alternatively perforated leather at the grips). Seams across the rim at (+/-108,115)-(+/-134,134) and (+/-99,-110)-(+/-114,-130).
  Inner circumference closed with a zig-zag cross stitch in Mercato blue, pitch ~5. Rim front face h ~0; rim centre h -19.
- Hub: round airbag cover, 134 dia at the base (h -35), domed to 112 dia at a double stitched ring (h -8), then flat 85 dia disc edged by the EMBLEM RING: 84.7 outer, 4 wide, satin chrome. "AIRBAG" debossed at (0,-28).
- Four rings: chrome, 60 x 20 overall, ring 20 outer, 1.6 wire, pitch 13.3, centre (0,+1).
- Side spokes: satin aluminium frame like a blade: (48,38) (79,36) (121,32) (133,24) (147,4) (146,-3) (138,-9) (105,-14) (62,-24), mirrored left. Frame bar ~5 wide, h -3.
  Inside: black key pads. Left pad: top rocker with left/right arrows; below it a knurled roller (11 x 13 at (-122,7)) with "OK" up/down; right of it "VIEW" over "back". Right pad: phone and voice keys on top; NAV-repeat over "*" ; knurled volume roller at (122,6) with skip marks and mute.
- Lower spoke: aluminium U: outer edge (64,-24) (54,-44) (43,-56) (36,-104) (32,-123) (25,-131) (13,-134) mirrored; open window (28,-73) (21,-110) mirrored. Badge plate, dark grey, top 58 wide at -111, bottom 42 wide at -128, with a 30 x 8 "R8" badge (red rhombus + R8).
- Satellites (round push buttons on stubs behind the spokes, faces at h -24):
  | Button | centre (right, up) | size | look |
  |---|---|---|---|
  | drive select | (-82,-37) | 29.5 dia | dark grey face, white lettering "drive select", bright ring |
  | START ENGINE STOP | (+82,-38) | 29 dia | RED face, white lettering, bright ring |
  | performance (chequered flag) | (-67,-66) | face 18.5, knurled turning ring 21.5 | dark face; ring turns for dry / wet / snow |
  | sport exhaust (two tail pipes) | (+66,-66) | 18.5 dia | dark face |
  The film car and US cars have all FOUR. The European launch car (PHOTO) has THREE: no exhaust button [OFF S7 "two or three satellite buttons"; S8 2021 "four"]. Use four. H
- Paddles: aluminium-look, fixed to the wheel, visible above the side spokes at |right| 93-125, up +36..+56, h -40; "-" left, "+" right; 32 wide at the top edge.
- Stalks behind: left indicator/high beam, right wiper, plus a short cruise-control stalk low on the left (OFF/ON/CANCEL/RESUME, SPEED, SET).

### 3.6 Centre console
A wide, flat, slightly rising bridge. From front to rear:
1. Front bin under the dials, covered by a flat dark lid that slides forward (closed in PHOTO and FILM, open in S12-072/081). Its polished grip strip, 93 x 8, is the lid's rear edge. Inside: 2 x USB, AUX, 12 V socket on the front wall and a rubber phone tray H.
2. Leather cross roll, a 14 high gloss-black strip, then the KEY ROW: 5 keys, 147 x 22 overall, piano-like satin dark grey, separated by bright 2 mm bars: start-stop off / ESC off / HAZARD (red triangle) / parking aid / rear spoiler. A bright line sits under the row.
   US V10 performance: keys 1 and 5 are blank (S11-146); US V10 with the moving spoiler: key 1 blank (S12-080); film: all five printed H.
3. Recess with carbon floor in front of the lever.
4. Shift plate 97 x 145: satin silver frame open to the front, black gaiter field with leather boot (blue stitch), at the left a black strip with lit letters R, N, P, D/S (vertical) and "+ / arrow / -"; at the right the round volume knob (22 dia knurled, 16 dia black cap) with a small open slot (key/pen) in front of it.
5. MMI panel, satin anthracite, recessed 2-3: cross-toggles NAV/MAP - TEL (left) and RADIO - MEDIA (right) as silver rockers joined by a thin silver bar; MMI knob 59 dia knurled aluminium ring, 48.5 dia grey touch top, 15 high; silver wings left and right of the knob (left and right click keys); MENU and BACK keys in a curved pad behind it.
6. Polished cross bar (101 long, 6 wide, 5 proud) = front edge of a small lidded tray; parking brake key "(P)" at its left end.
7. Carbon frame around 3-6: top face 12-22 wide; on the driver's side it folds over a bright edge into a CARBON SIDE PANEL: (921,-82,487) (938,-95,487) (978,-97,441) (1090,-92,452) (1165,-70,497). Rear edge slanted, tip on the driver's side.
8. Leather armrest box: step up 12 at x 1150-1177, long padded lid (300 x 112, front corners R 18), hinged at the REAR (opens up and back); under it two CUP HOLDERS in line, front and rear, ~78 dia (size EST), joined by a waist [S11-153] H. Aluminium push key on the flank for the lid (small bright bar) [S10 A1813455] M.
9. Behind the seats the console ends in a rounded nose that meets the luggage step; in the step's face sits the media drive (disc slot, 2 SD, SIM), frame 215 x 70 [S12-085, FILM] M.
Right flank (passenger footwell): plain leather panel with one diagonal feature line, mirroring the driver's strut in relief only.

### 3.7 Selector lever ("shift by wire")
A pistol/T grip leaning toward the driver. Foot at (928,-4,494); silver stem rises forward-left; the grip is a rounded pad ~100 wide (y -62 .. +41), ~62 fore-aft, ~38 high, top z ~598, covered in Alcantara (or perforated leather).
Driver side end: silver release button 22 x 26 in a frame. Rear face of the stem: black window 22 x 10 with a white "P/R/N/D/S/M" and a silver chamfered foot. [MEAS FILM, S10 A1813714] M

### 3.8 Door panels
Four layers (outlines in 2.7): (a) upper roll in dash-colour leather with belt line; (b) dark leather/leatherette mid zone below the double-stitched swoosh; (c) soft insert (Alcantara, or the seat colour on two-tone cars) with the slotted speaker field; (d) hard lower carrier with map pocket.
The strut with the switch panel crosses all of them at the front.
- Release handle: satin aluminium loop like a flat teardrop, 150 long x 48 high, 10-14 bar, open centre, in a dark recess; lock/unlock rocker in front of it.
- Pull: driver door = the strut/armrest; passenger door has a separate slim curved pull bar, ~210 long x 28 wide, that rises from the armrest front to the swoosh seam (about (720,+640,655) to (870,+680,540)), leather with stitched seam [S12-062/063 for the shape; position EST] L.
- Speaker fields are made of ~24 horizontal ribs, 2 thick, pitch 5.5, same colour as their surroundings. B&O lens: brushed aluminium "sail" 150 x 22 with "BANG & OLUFSEN" [OFF S10 A1813739] H.
- Driver switch panel, satin dark grey: boot release key (trapezoid), mirror selector knob 17 dia, two window keys with bright front edge in a scooped tray.

### 3.9 Seats
R8 BUCKET SEAT (standard on the V10 performance quattro [OFF S4], recommended):
- One-piece fixed-back shell with integrated headrest; power height, manual fore-aft [OFF S5]. Front view is a bottle shape: wide wings at shoulder height, strong waist, narrow headrest.
- Build as: rear shell (satin black plastic, smooth, single surface) + 2 bolster pads + centre pad + headrest pad + cushion wings + cushion pad + plinth.
- Headrest opening: grey-black plastic frame ~200 wide x 65 high, z ~820 .. 885, directly below the headrest pad, with a through slot ~150 x 38; in its upper edge hangs a small bar
  with "BANG & OLUFSEN" (headrest speakers) [S10 A1813713/455] H look, heights scaled from A1813455 M.
- Headrest pad: perforated leather. Centre pads (back and cushion): Alcantara, each with two darker side inserts that make an hourglass line. No diamond quilting on this seat.
- Bolsters: Nappa, piped with a double Mercato-blue seam along the crest; the outer flank wraps over the shell. Small airbag tag on the outboard flank.
- Belt strap: leather loop with chrome press stud on the outboard shoulder.
- Cushion: big Alcantara thigh pad with a V-shaped rear edge, three narrow cross pleats at the bite, high side wings with a clear hip notch; big round pivot cap at the hinge.
- Optional embossed "R8" between the shoulders on all-leather seats [S10 A1813744] H.
SPORT SEAT (diamond version): conventional side bolsters, smooth leather thigh roll and shoulders, DIAMOND QUILTING on the back and cushion centre: rhombs ~46 wide x 62 high, single stitch in contrast colour, padded ~6 deep;
perforated headrest; full power switches on the outboard plinth (gloss black panel with one round metal knob and two metal-look keys); hard back shell with a small aluminium "sail" near the headrest. [S11, S12, S13] H for looks, sizes [EST] M.

### 3.10 Pedals
Brushed stainless plates with black rubber slots (standard here [OFF S5] H). Slots 40 x 5 with round ends, pitch 13. Footrest: 5 slots at the top, blank middle (~75 long), 9 slots below [S12-061] H. Accelerator: 15-16 slots, straight right edge, foot flares to the left. Brake: 5 slots, trapezoid, hangs on a black arm from above.
Black carpet, velour mats with a contrast edge; "R8" embroidered mat on many cars (red rhombus, grey outline) [S12-066] H.

### 3.11 Headliner, overhead console, visors, mirror
- Alcantara on ceiling, pillars, visors. DIAMOND QUILTED fields: two big panels left and right of a smooth centre strip ~170 wide, each with a rounded outline; line pitch ~55, no contrast thread [S10 A1813456, S11-167] H (option "Alcantara with diamond stitching" [OFF S9]).
- Overhead console: black rounded trapezoid ~230 x 115, two LED reading lamps in clear housings, touch dots, 3 garage-door keys (US), passenger airbag lamp. Centre ~(850, 0, 1130) [EST position] M.
- Mirror: frameless-look, black, 216 x 62, centre (679, 0, 1075), auto-dimming, on a wedge-shaped foot.

### 3.12 Rear wall and luggage step
Behind the seats: a carpeted step with a big round front edge (R ~60), then the rear wall: carpet field with a net pocket (520 wide, black frame), above it a smooth leather-look band ~110 high that forms the ledge under the engine window.
Left and right of the carpet: tall D-shaped speaker/vent grilles (height ~260, width 110-150). Top-tether hatch on the passenger side of the band, belt outlets in the B-pillars, two luggage eyes per side.
Window: one flat pane with rounded lower corners R ~80, 756 x 136, black print edge; through it you see the V10 intake and cross brace. Driver-side B-pillar: two small keys (fuel flap, engine lid). [S11-158/159, S12-084/086] H for looks.

### 3.13 Sills, glovebox, light switch
- Sill: painted body colour inside, black plastic outer cover with an ALUMINIUM insert strip; "R8" (red rhombus) near its rear third; illuminated on many cars [S11-128/134; OFF S7 "new sill trims"] H.
- Glovebox: single lid in dash leather/plastic, slim silver-grey handle blade 95 x 20 with a lock cylinder on the left.
- Light switch: square black panel ~95 x 75 with a rotary knob 34 dia, on the lower left dash end.
- Dash end faces (only visible with a door open): each has a louvred grille, ~10 horizontal ribs, ~65 x 110 [S15 V10 plus, S11-136] M.

--------------------------------------------------------------------------------------------------------------------------------
## 4. Virtual cockpit graphics (canvas texture)
--------------------------------------------------------------------------------------------------------------------------------
Canvas 1440 x 540 px = active area 292.5 x 109.7 mm (4.923 px per mm). Origin top left. Texture plane: centre (601,-363,768), normal (0.987, 0, 0.163).
Layout measured on three independent images (PHOTO, S11-139, FILM 48 s); they agree within +/-10 px. A test drawing made from the numbers below was laid over S11-139: ticks, rings, widgets and bars coincide. [MEAS] H unless noted.

Visible mask (the rest is hidden by the black surround): (12,428) (27,251) (66,145) (141,62) (216,17) (1206,17) (1296,62) (1380,145) (1422,251) (1440,428) (1416,465) (1296,495) (1086,526) (366,526) (246,501) (36,465). Round all corners ~40 px. [MEAS FILM 28 s] M

### 4.1 Performance view (the one to draw)
Rev counter, centre C = (720, 285):
- Outer bright ring: radius 240, 7 wide, brushed silver gradient (#E8E8E8 to #8E8E8E), with a second thin grey ring at 250. The ring is OPEN at the bottom: it ends at +/-129 deg and two short straight lines run down to y ~450.
- Dial face between radius 232 and 128: anthracite gradient, #3A3B3D at the top to #17181A at the bottom, very fine dotted texture.
- Scale: 0 to 10 (x 1000/min). ANGLE = (n - 5) x 23.0 deg, clockwise from 12 o'clock. So 5 is exactly at the top, 0 at -115, 10 at +115. Measured numerals: 1 -92, 2 -69, 3 -47, 4 -24, 5 0, 6 +23.5, 7 +47.5, 8 +68, 9 +91, 10 +115.
- Ticks (white): every 100/min: 8 long x 2; every 500: 14 x 3; every 1000: 22 x 4; outer end at radius 226.
- Numerals 1..10: white, extended bold ITALIC (12 deg slant), cap height 42, centres on radius 176. No "0"; at the 0 end there is the word READY (engine running / start-stop) or OFF (ignition off), 15 px, at (560,368).
- "1/min x 1000": dark grey #6C6E70, 15 px, curved along radius 137 at the top.
- Red zone: starts at 8,500 (+80.5 deg; S11-139 80.5, PHOTO 78.7) and runs to 10 (+115): filled sector radius 150-208, #B3000C to #C4101C, plus a thin red arc at radius 217. Engine limiter is 8,700/min [OFF S4] H.
- Inner disc: radius 122, near black #09080A, ring 4 wide silver. The ring has a small triangular notch that travels with the needle.
- Needle: solid red #CE0305, from radius 124 to 228, tapered 7 to 4 px, soft shadow. Rest position with ignition off -118.7 deg.
Inside the disc, all centred on x = 720:
| y | Content | Style |
|---|---|---|
| 206 | R8 logo 72 x 28 | red rhombus + silver "R8" |
| 242 | "km/h" (or MPH) | white, 16 px |
| 286 | SPEED | white, extended bold upright, cap height 62 (three digits: same height, tighter) |
| 345 | gear: P, R, N, D1..D7, S1.., manual "M2S" | white, extended bold, 34 px |
| 373 | drive mode: AUTO (white) / DYNAMIC, PERFORMANCE, DRY, WET, SNOW (red #D90205) / COMFORT, INDIVIDUAL (white) | 15 px caps |
Below the disc: total km left (598,430), trip km right (818,430), 26 px white; bottom strip: clock (615,472), outside temperature (850,472), 26 px white on black.

Left field (x 100-460): selectable list. Header centred (275,163) 24 px white, thin fading underline y 181 (x 119-428); rows at y 236 and 290 (label left x ~120, value right x ~435, 24 px); footer y 370; scroll bar x 456, y 144-380 (grey, white thumb).
 Variant G METER (PHOTO): white circle centre (289,294) radius 68 with 3 thin grey rings and cross hair, white dot; four red values "0.0" at top (289,206), left (193,294), right (389,294), bottom (289,384).
 Variant media (FILM): header orange #FFB300, selected row boxed with a 2 px orange frame #D9A922.
Right field: two round widgets, POWER centre (1087,270) and TORQUE centre (1267,270). Each: outer grey ring radius 78, track radius 62-72 with fine ticks, face #1A1919; "%" 16 px at y 240, value 30 px bold at y 270, title above at y 162 (24 px).
 The value is a RED ring segment #F00003, 11 wide, starting at 6 o'clock and growing CLOCKWISE: angle = 360 x value/100.
Top status strips: two trapezoid tabs (left x 170-560, right x 890-1290, y 40-82, 2 px grey outline that dives under the rev counter): left media/phone/compass, right range symbol + "120 km", phone, signal. 22 px white.
Bottom temperature bars: oil left, segments x 98-329, y 446-454 (white = filled, grey = rest, 7 segments), text (215,477), oil can icon (287,488); gearbox right x 1112-1335, text (1225,478), gear-wheel icon (1153,487). Real cars show "--- C" when cold.
Background: near black #0A0B0D with a faint perspective floor grid in the lower half (#191919 lines) and a lighter horizontal band at y ~120.

Colour table: black #050506, face #1A1919, anthracite #393B3D / #2A2B2B, silver #999999-#E8E8E8, white #FDFDFD, needle red #CE0305, zone red #B5010E, widget red #F00003, text red #D90205, orange #FFB300. [MEAS FILM pixels] H

### 4.2 Shift light (manual mode, near the limit)
The dial face itself lights up in the sector behind the numerals (radius 128-208), growing with revs [MEAS FILM 48.0 s] H:
| Sector | Revs | Angle | Colour |
|---|---|---|---|
| green | 6,400 - 6,850 | +33 .. +42.5 | #55F114 |
| yellow | 6,850 - 8,100 | +42.5 .. +71 | #FDF830 |
| red | 8,100 - 10,000 | +71 .. +115 | #B5010E, flashes bright at the limiter |
Below 6,400 only the static red zone shows. The film shows 8,200/min in 2nd gear with all three lit.

### 4.3 Classic view (second layout, optional)
Two small dials and a wide centre [MEAS S11-138] M (+/-15 px): rev counter centre (246,383) radius 121 with gear and mode inside; speedometer centre (1261,381) radius 121 with digital speed inside; same ring style, red zone from 8.5.
Centre: list box (376-757, 93-368) with rounded grey frame; 3D picture of the car (806-1112, 104-260); oil and gearbox bars under it; top tab bar y 40-75 with the active tab outlined in red; km, trip, clock, temperature in two rows at y 430 and 467; red menu tabs at both edges.
Third layout (navigation): map over the full width, dials shrink further [FILM 40.5 s legend] H.

### 4.4 Start screen
Rev counter alone, numerals dimmed to #4A4C4F, big R8 logo (120 x 48) in the disc, needle at OFF, date top left, thin red lines sweeping out left and right on the top strip [S13-166, S12-070] H.

### 4.5 Fixed displays beside the TFT
- Coolant gauge (left field, y ~-515) and fuel gauge (right field, y ~-211): parallelogram windows ~48 x 62, white LED bars (8 dashes, slanted 10 deg), marks 50 / 90 / 130 C (130 in red) and R / 1/2 / 1/1 (R in red). H
- Tell-tale lens (160 x 18): left arrow, engine, glow/emission, ABS, warning triangle, steering, airbag, brake, parking brake, right arrow; dark grey #333235 with almost invisible black icons when off. H

### 4.6 Fonts
Text: "Audi Type" (Bold/Normal). Numerals: "Audi Type Extended", bold, italic on the scale. Proprietary. Close free stand-ins: text = Titillium Web / Encode Sans; wide numerals = Michroma or Eurostile-Extended-like faces, skewed 12 deg for the scale [EST].

### 4.7 Drop-in constants
```js
const VC = { w:1440, h:540, c:[720,285], rRing:240, rTick:226, rNum:176, rDisc:122, needle:[124,228],
  ang: n => (n - 5) * 23.0,                 // n = rpm/1000, degrees clockwise from 12 o'clock
  offAngle: -118.7, redFrom: 8.5, limiter: 8.7,
  shift: [[6.4,6.85,'#55F114'],[6.85,8.1,'#FDF830'],[8.1,10,'#B5010E']],
  col: { needle:'#CE0305', zone:'#B5010E', widget:'#F00003', white:'#FDFDFD', face:['#3A3B3D','#17181A'], disc:'#09080A', orange:'#FFB300' },
  power:[1087,270,78], torque:[1267,270,78], oilBar:[98,446,231,8], gearBar:[1112,446,223,8] };
```

--------------------------------------------------------------------------------------------------------------------------------
## 5. Materials and colours
--------------------------------------------------------------------------------------------------------------------------------
Hex values are base-colour (albedo) estimates from the official photos, corrected for lighting [MEAS photo + EST] M.
| Material | Where | Base colour | Look |
|---|---|---|---|
| Fine Nappa, black | wing, arc, door roll, seat bolsters, console | #1F2023 | roughness 0.5, fine grain normal map 0.6 mm, soft highlight |
| Alcantara, black | wheel rim, seat centres, headliner, pillars, door inserts, lever grip, strut pad | #26272B (roof a bit darker #222327) | roughness 0.95, sheen 0.6, cloudy brush marks at 100-200 mm scale |
| Soft-touch foam skin | dash top, lower band, door carrier | #1C1D20 | roughness 0.75 |
| Gloss carbon | binnacle housing, vent frames, console frame and side, dash/door wedges, door vents | #15161A with weave highlights #45484D | 2x2 twill, tow 2 mm, repeat 8 mm, diagonal 45 deg, clear coat 1.0 |
| Satin aluminium | wheel spokes, display strip, door handles, lever stem, shift frame, badges | #B4B7BB | metal, roughness 0.35, brushed |
| Bright chrome / polished bars | emblem rings, dial rings, console bars | #D9DBDE | metal, roughness 0.12 |
| Knurled aluminium | MMI ring, volume knob | #C3C6C9 | diamond knurl 1 mm |
| Satin dark-grey plastic | keys, MMI panel, switch strip | #3A3C40 (MMI panel #46484B) | roughness 0.6 |
| Piano black | dial faces, display glass, seat switch panel | #08080A | clear coat, roughness 0.05 |
| Brushed stainless | pedals, footrest | #B9BBBC, slots #0C0C0D | metal, vertical brushing |
| Start button | wheel | #C40026 | satin |
| Velour carpet | floor, step, rear wall | #17181A | roughness 1 |
| Thread, Mercato blue | doors, seats, wheel, lever boot, armrest | #3F66B0 | 0.8 thick |
| Thread, neutral | arc, dash, headliner | #3B3D42 | |
| Fabric headliner (if a car without the Alcantara roof is wanted) | roof | #2B2C2F | [EST] L |

--------------------------------------------------------------------------------------------------------------------------------
## 6. Trim combinations
--------------------------------------------------------------------------------------------------------------------------------
Official statements [OFF S4, S5] H: sport and bucket seats in fine Nappa; new for 2019: pastel silver with rock-grey stitching, palomino brown with steel-grey stitching, black with utopia-blue stitching;
R8 performance design package = leather/Alcantara, Mercato-blue highlights, high-gloss carbon, STANDARD on the V10 performance quattro; sport seats with rhombus pattern instead of the buckets on request.
| Trim | Seats | Main | Insert | Stitching | Inlay | Seen on |
|---|---|---|---|---|---|---|
| A. RECOMMENDED: performance design package | bucket | black Nappa #1F2023 | black Alcantara #26272B | Mercato blue #3F66B0 | gloss carbon | launch cars A1813455/456, A1812845, FILM |
| B. Black diamond | sport, quilted | black Nappa | black Nappa quilted | red #A3262B or grey | gloss carbon | S11 (red), S13 (copper #B08A5A) |
| C. Pastel silver | sport, quilted | black dash, seats/door inserts/console #C9CCCC | same | rock grey #7E8184 | carbon | S12 |
| D. Palomino brown | sport, quilted | black dash, seats #9A5A38 | same | steel grey #85888C | anthracite/carbon | A1813504-507 |
| E. All-black leather buckets with embossed R8 | bucket | black Nappa | black Nappa | black/grey | carbon | A1813741/742/744 |
Why A: it is the standard equipment of this exact model, it is what Audi showed at launch on the Ascari Blue car "IN-R 8103", every master image (PHOTO, FILM) shows it, and the blue thread gives the dark cabin its only accent.
Two-tone rule for C and D: seat colour also on door inserts, armrests, console flanks and lid; dash, arc, binnacle, wheel, upper doors, pillars and carpet stay black [MEAS S12, A1813504] H.

--------------------------------------------------------------------------------------------------------------------------------
## 7. Pre-facelift (2015-2018) against facelift (2019-2023)
--------------------------------------------------------------------------------------------------------------------------------
Dash, arc, binnacle, dials, console, doors, wheel and both seats look identical in shape (S15 photos compared with PHOTO/FILM by eye) M-H. Differences that show:
| Topic | Pre-facelift | Facelift |
|---|---|---|
| Name | V10 / V10 plus | V10 quattro / V10 performance quattro [OFF S4] H |
| Inlays | MATT carbon on the V10 plus (S15 dashboard photo), anthracite paint or gloss black on the V10 [OFF S16; S15] M-H | HIGH-GLOSS carbon in the performance design package [OFF S5] H |
| Accent | - | Mercato-blue stitching, new colours pastel silver, palomino brown, black/utopia blue [OFF S5] H |
| Virtual cockpit | same screen and views, older graphics (details not checked) | "revised" [OFF S6]; the classic view shows a picture of the facelift car [S11-138] H |
| Sill strips | plain/"R8" | "new sill trims" [OFF S7] H |
So 2015-2018 photos are safe for geometry; take colours, carbon finish and screen from 2019+ images.

--------------------------------------------------------------------------------------------------------------------------------
## 8. Matched cameras (for overlay checks)
--------------------------------------------------------------------------------------------------------------------------------
Solved pinhole cameras in THIS frame (x rear, y right, z up; right-handed). Frames are saved lossless as cam_XXX.Xs_matched-camera-frame.png in the reference folder (1920x1080).
Use: camera.position = C; camera.up = U; camera.lookAt(C + F); vertical fov as given; aspect 16:9; principal point centred. Checked with a plain look-at projection: known points land within 1-6 px. [MEAS FILM] H
| Film time s | C (mm) | F (forward) | U (up) | vfov deg |
|---|---|---|---|---|
| 10.7 (whole cabin plan) | 668, -352, 4033 | 0.0470, 0.0371, -0.9982 | -0.4073, 0.9132, 0.0147 | 24.42 |
| 12.4 (driver area plan) | 683, -367, 2297 | 0.0369, 0.0237, -0.9990 | -0.3697, 0.9291, 0.0083 | 24.21 |
| 13.2 | 957, -364, 2214 | -0.1363, 0.0194, -0.9905 | -0.5140, 0.8533, 0.0874 | 26.03 |
| 14.0 (best overview) | 1371, -359, 1943 | -0.4402, 0.0119, -0.8978 | -0.6759, 0.6539, 0.3400 | 29.67 |
| 14.8 | 1660, -357, 1528 | -0.7271, 0.0038, -0.6865 | -0.6392, 0.3612, 0.6790 | 33.96 |
| 15.6 | 1747, -357, 1169 | -0.8933, -0.0029, -0.4495 | -0.4477, 0.0937, 0.8892 | 37.62 |
| 17.4 (driver's view) | 1747, -357, 1032 | -0.9388, -0.0060, -0.3443 | -0.3442, -0.0129, 0.9388 | 39.17 |
| 28.0 (wheel, cluster) | 1495, -358, 963 | -0.9388, -0.0064, -0.3444 | -0.3444, -0.0043, 0.9388 | 39.27 |
| 67.0 (wing) | 1203, 740, 946 | -0.7175, -0.6128, -0.3312 | -0.2612, -0.2042, 0.9435 | 41.59 |
| 70.0 (wing, outlined) | 1111, 800, 938 | -0.6160, -0.7143, -0.3321 | -0.2321, -0.2383, 0.9431 | 42.35 |
| 74.0 (vents, dials) | 1023, -146, 767 | -0.7624, 0.5821, -0.2827 | -0.2676, 0.1141, 0.9567 | 39.96 |
| 80.0 (dials) | 982, -180, 749 | -0.6486, 0.7129, -0.2665 | -0.2188, 0.1608, 0.9624 | 42.66 |
| 82.0 (console + dials) | 1098, -242, 739 | -0.4874, 0.7236, -0.4886 | -0.3080, 0.3812, 0.8717 | 40.47 |
| 83.2 (console) | 1158, -272, 736 | -0.3897, 0.7003, -0.5980 | -0.3362, 0.4964, 0.8004 | 38.93 |
| 88.0 (console, clean) | 1164, -274, 737 | -0.3785, 0.6931, -0.6135 | -0.3383, 0.5133, 0.7887 | 38.77 |
| 91.2 (wide) | 1347, -363, 950 | -0.8931, 0.2109, -0.3974 | -0.3886, 0.0833, 0.9176 | 67.33 |
| 92.0 (widest, driver's eye) | 1360, -369, 965 | -0.9340, 0.1151, -0.3382 | -0.3389, 0.0142, 0.9407 | 72.82 |
Film graphics (white lines, legends) are overlays: 10.7-16 s centre line, 18 s arc, 67-70 s wing.
Real photos:
- PHOTO A1812845 (4961x3661): C (1342, -383, 821), F (-0.94744, 0.08198, -0.30927), U (-0.30893, 0.01704, 0.95093), focal length 3344 px (vfov 57.4), principal point (2398, 1834), small barrel term k1 0.055, k2 -0.056.
  Residual on 24 points: median 1.5 mm. The wheel is adjusted in that photo: move it by (-11, 0, -27) and turn it 2.9 deg more upright before comparing.
- DOOR BaT 144911-058 (2048x1365), closed-door coordinates: C (1468, 259, 796), F (-0.3292, -0.9261, -0.1842), U (-0.0797, -0.1671, 0.9827), focal length 1781 px (vfov 41.9). Residual ~5 mm.

--------------------------------------------------------------------------------------------------------------------------------
## 9. Part list (visible interior parts)
--------------------------------------------------------------------------------------------------------------------------------
| # | Part | Qty | What it does, in plain English |
|---|---|---|---|
| 1 | Monoposto arc, dash section | 1 | A leather band that hoops over the instruments so the driver feels wrapped in a race cockpit. |
| 2 | Monoposto strut, right | 1 | The slanted leg of the arc that ties the dash to the centre console and gives the driver's knee something to lean on. |
| 3 | Monoposto strut, left (door) | 1 | The part of the arc that lives on the driver's door and doubles as armrest front and switch panel carrier. |
| 4 | Strut pad (Alcantara) | 1 | A soft teardrop panel on the inside of the right strut where the knee touches. |
| 5 | Dash base with defroster slot | 1 | The dark skin under the windscreen; its long slot blows air at the glass. |
| 6 | Centre speaker grille | 1 | Fine slots over the middle loudspeaker. |
| 7 | Corner speaker grilles | 2 | Cover the small loudspeakers at both ends of the dash. |
| 8 | Side demister vents | 2 | Keep the side windows clear. |
| 9 | Dashboard wing | 1 | The big leather wing in front of the passenger; hides the airbag and the air ducts. |
| 10 | "quattro" badge | 1 | A small metal name plate that says the car drives all four wheels. |
| 11 | Carbon wedges, dash end and door | 4 | Fill the corners between dash and doors so the wing seems to continue into the door. |
| 12 | Binnacle housing (carbon) | 1 | The free-standing case that carries the digital instrument. |
| 13 | Binnacle hood pad | 1 | Shades the screen from sunlight. |
| 14 | Virtual cockpit display, 12.3 in | 1 | The only main screen; shows revs, speed, map, music and warnings. |
| 15 | Coolant and fuel LED gauges | 2 | Two little bar gauges beside the screen that are always visible. |
| 16 | Tell-tale lens | 1 | A dark strip where warning lamps light up. |
| 17 | Display frame strip | 1 | A bright metal line that outlines the instrument. |
| 18 | Centre air vent, twin | 1 | Blows cabin air; vertical slats steer it left and right. |
| 19 | Vent sliders and thumb wheels | 4 + 4 | Aim the air (sliders) and open or close it (wheels). |
| 20 | Door air vents | 2 | Outer vents, placed in the doors to keep the dash clean. |
| 21 | Climate dials with mini displays | 3 | Turn for fan speed, temperature and air direction; each shows its own setting. |
| 22 | Climate flap keys | 3 | Push for windscreen defrost, climate off, rear window defrost. |
| 23 | Seat heater keys | 2 | Warm the seats. |
| 24 | Steering wheel rim, flat bottomed | 1 | Steers the car; the flat bottom leaves room for the legs. |
| 25 | Airbag cover with four rings | 1 | Hides the driver airbag, works as the horn button. |
| 26 | Side spoke key pads | 2 | Thumb controls for the screen, phone and volume. |
| 27 | Drive select satellite | 1 | Changes the car's character (comfort, auto, dynamic, individual). |
| 28 | Start-stop satellite, red | 1 | Starts and stops the engine. |
| 29 | Performance satellite with turning ring | 1 | Switches on the track programmes and picks dry, wet or snow. |
| 30 | Sport exhaust satellite | 1 | Opens the exhaust flaps for more sound. |
| 31 | Lower spoke with R8 badge | 1 | Third arm of the wheel and decoration. |
| 32 | Shift paddles | 2 | Pull left for a lower gear, right for a higher gear. |
| 33 | Column stalks | 3 | Indicators and high beam, wipers, cruise control. |
| 34 | Column shroud with leather bellows | 1 | Covers the steering column where it meets the instrument. |
| 35 | Rotary light switch panel | 1 | Turns the lamps on. |
| 36 | Front bin with lid strip | 1 | Tray for phone and keys with USB, AUX and 12 V sockets. |
| 37 | Key row | 5 keys | Start-stop off, stability control, hazard, parking aid, spoiler. |
| 38 | Shift plate with gate display | 1 | Metal frame around the lever that shows the chosen position. |
| 39 | Selector lever | 1 | An electric switch shaped like a pistol grip; tells the gearbox P, R, N, D or S. |
| 40 | Volume and track knob | 1 | Audio volume; push sideways to skip tracks. |
| 41 | MMI knob with touch top | 1 | Turn, push and write on it to run the menus. |
| 42 | MMI keys and rockers | 6 | Shortcuts: NAV/MAP, TEL, RADIO, MEDIA, MENU, BACK. |
| 43 | Electric parking brake key | 1 | Locks and frees the rear brakes. |
| 44 | Rear tray with polished bar | 1 | Small lidded box behind the knob. |
| 45 | Carbon console trim with side panel | 1 | Decorative frame around all console controls. |
| 46 | Armrest lid and cup holders | 1 + 2 | Rests the elbow; hides two drink holders. |
| 47 | Media drive | 1 | Slot for disc, SD and SIM cards, behind the armrest. |
| 48 | Glovebox lid with handle | 1 | Storage in front of the passenger. |
| 49 | Bucket seats | 2 | One-piece racing style seats that hold the body in fast corners. |
| 50 | Headrest speaker bars | 2 | Play sound and phone voice right beside the ears. |
| 51 | Belts, buckles, belt straps | 2 each | Hold the occupants; the strap keeps the belt within reach. |
| 52 | Door panels | 2 | Dress the inside of the doors. |
| 53 | Door release handles | 2 | Pull to open the door. |
| 54 | Lock/unlock rockers | 2 | Lock the car from inside. |
| 55 | Passenger pull bar | 1 | Handle to pull the passenger door shut. |
| 56 | Window keys, mirror knob, boot key | 2 + 1 + 1 | Move the windows and mirrors, open the front boot. |
| 57 | Door loudspeakers with grilles and lens | 4 fields | Mid-range by the handle, bass in the strut; the metal sail carries the maker's name. |
| 58 | Accelerator pedal | 1 | Controls engine power; hinged on the floor. |
| 59 | Brake pedal | 1 | Slows the car; hangs from above. |
| 60 | Footrest | 1 | Parks and braces the left foot. |
| 61 | Floor mats and carpet | 2 + 1 | Cover the floor. |
| 62 | Sill plates with R8 logo | 2 | Protect the door sill from shoes. |
| 63 | Headliner with quilted fields | 1 | Soft ceiling. |
| 64 | Overhead console with lamps | 1 | Reading lights and garage-door keys. |
| 65 | Sun visors | 2 | Shade the eyes; vanity mirror inside. |
| 66 | Rear-view mirror with sensor foot | 1 | Shows what is behind; the foot hides camera and rain sensor. |
| 67 | A-pillar trims | 2 | Cover the windscreen posts. |
| 68 | Luggage step | 1 | Carpeted shelf behind the seats (226 litres with the space above it). |
| 69 | Rear wall with net | 1 | Closes the cabin toward the engine; the net holds flat things. |
| 70 | Rear side grilles | 2 | Loudspeaker and air outlets beside the step. |
| 71 | Bulkhead window | 1 | Glass between cabin and engine bay; you see the V10 through it. |
| 72 | Top-tether hatch, luggage eyes | 1 + 4 | Anchor points for a child seat and bags. |

Part 54 position: in the dark recess at the front end of the release handle. Part 57 count: 2 fields per door. Total loudspeakers with B&O: 13, including 2 in each headrest [OFF S4] H.

--------------------------------------------------------------------------------------------------------------------------------
## 10. Gaps and estimates
--------------------------------------------------------------------------------------------------------------------------------
Measured well (use as is): wheel, hub, satellites, binnacle, display and its graphics, arc, wing lip and crease, vents, dials, console top, door panel layout, bucket seat side/front/plan outlines, roof line, mirror.
Weak or estimated:
1. H-point height: 315 +/-25. The sheet's arrow foot (331) and the 977 headroom (300) disagree slightly.
2. Pedal inclination (60 deg from horizontal) is assumed; the feet of the pedals and their lengths are measured. In PHOTO the overlay of footrest and accelerator fits within ~10 mm.
3. Rear shelf and rear wall: x from one plan frame, heights from photos only (+/-40). Media drive height +/-40.
4. Inner sill height, sill plate position, light switch, glovebox lid lower edge, overhead console position: estimates from photos (+/-25).
5. Sport seat sizes: no drawing exists; the official sheet shows the bucket seat. Diamond size 46 x 62 is counted from photos (+/-15 %).
6. Dash top between glass and wing: only grille, vents and trough edge are measured (z 803-816); treat the skin as a gentle sheet through them.
7. The dimension sheet's side view is 1.2 % too tall against its own 1236; heights were scaled by 0.988. Remaining frame error: up to 5 mm in z, 0.5 deg in roll.
8. Column adjustment: nominal position = dimension sheet = film. Real photos show other settings (one example in section 8).
9. European launch cars had 3 wheel satellites, the film and US cars 4. Whether every European performance car lacked the exhaust key is not confirmed.
10. Key row: key 1 (start-stop off) and key 5 (spoiler) depend on market and wing; choose the film layout.
11. Fonts are proprietary; stand-ins are only similar. Icon artwork must be redrawn.
12. Hex colours are estimates from graded press photos; official leather codes were not found. No official steering wheel diameter was found (366 +/-3 measured).
13. The audi.co.uk configurator, cars.com and several 2015 MediaCenter pages refused access or are deleted, so there is no official trim-code table here.
Not found: official interior drawings beyond the dimension sheet; owner's manual pages for the cockpit (button names come from the images themselves).
