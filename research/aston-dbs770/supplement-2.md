# ASTON MARTIN DBS 770 ULTIMATE COUPE: SUPPLEMENT 2 - EXTERIOR SURFACE GEOMETRY (body-shape conflicts settled, 770-only parts measured)

STATUS: research and measurement complete for this run (2026-10-25); synthesis into the model is for a later run.

Conventions: millimetres, kg, degrees. Vehicle frame = OEM body grid: origin on the ground plane, on the car's centre
plane, directly below the FRONT axle centreline; +X REARWARD (rear axle at x = +2805, nose x = -915, tail
x = +3800), +Y to the driver's RIGHT, +Z UP; kerb weight, standard ride height. Left-hand-drive Coupe described.
Tags: [OFF] Aston Martin document/image (URL), [REV] journalist / auction / dealer / parts-catalogue reseller (URL),
[MEAS] measured by me from an image or derived (arithmetic shown), [EST] engineering estimate (basis given).
Confidence H/M/L. "SL" = DBS Superleggera (2018-2023), "770" = DBS 770 Ultimate. "EPC" = the Aston Store
(Nicholas Mee & Co.) public copy of the DBS SL/770 parts catalogue with OEM-style 1080x1080 diagrams [REV].
Builds on: identity.md, exterior-front.md, exterior-side-rear.md, chassis.md, official-sources.md (same folder).
Method: every image was streamed into memory (Python/OpenCV/PIL on the HTTP byte stream, PDF pages rendered by
pdftoppm from stdin) and viewed through a localhost in-memory viewer; nothing downloaded was written to disk.
Pixel-to-frame conversions are given where used.

## Sources (primary first)

O1 [OFF] DBS SL Owner's Guide 20MY LY73-19A321-AA (2019): p.12.9 bonnet release (PDF p.217), p.12.33 lamps,
   p.12.42 "External Dimensions - Coupe" CAD drawing (PDF p.250, raster): https://www.astonmartin.com/guides/LY73-19A321-AA.pdf
O2 [OFF] Official 770 Coupe side elevation (model page, 1920 x 1080):
   https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/scroll-design/desktop_new/dbs-ultimate-design.jpg
O3 [OFF] Official 770 Coupe rear 3/4 hero (model page): https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/desktop/dbs-ultimate-hero.jpg
O4 [OFF] Official 770 Coupe straight rear DBS770Ultimate_05.jpg (press pack mirror, 1024 x 768):
   https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/big/DBS770Ultimate_05.jpg
O5 [OFF] DBS 770 Ultimate Specification (6 Mar 2023): https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/DBS%20770%20ULTIMATE%20Specification.pdf
O6 [OFF] 770 launch release (archived media page): http://web.archive.org/web/20230118132822/https://media.astonmartin.com/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martins-super-gt-flagship/
O7 [OFF] DBS SL launch release and specification (26 Jun 2018): https://www.astonmartin.com/en/our-world/news/2018/6/26/introducing-the-new-dbs-superleggera-two-illustrious-names-one-magnificent-super-gt
O8 [OFF] Car No. 1 charity-auction release (20 Feb 2023): https://www.astonmartin.com/en/our-world/news/2023/2/20/aston-martin-dbs-770-ultimate-raises-750-000-swiss-francs-at-charity-auction
R1 [REV] RM Sotheby's Miami 2026 lot r0064, 2023 DBS 770 Ultimate Volante, ~88-image gallery (1920 x 1440):
   https://rmsothebys.com/auctions/mi26/lots/r0064-2023-aston-martin-dbs-770-ultimate-volante (image URLs in Reference images)
R2 [REV] Aston Store (Nicholas Mee) EPC diagrams and tables: https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-DBS-770-Bonnet-Vents.jpg ,
   https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Bonnet.jpg , roof-panel table (URL in section 6)
R3 [REV] Wikimedia Commons 770 Coupe photo (CC BY-SA 4.0, Oleg Yunakov): https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_770_Ultimate_Coupe.jpg
R4 [REV] Car and Driver SL launch story via AOL reprint (now 404; snippet only): https://www.aol.com/700-club-2019-aston-martin-190000324.html
Main research files in this folder (identity, exterior-front, exterior-side-rear, chassis, official-sources) for the
values being checked.

## 1. Horseshoe vent topology (U + separate lozenges) - SETTLED

Evidence viewed:
- RM drone plan view 867f0167 (770 Volante; bonnet identical to the Coupe) [REV]
  https://cdn.rmsothebys.com/8/6/7/f/0/1/867f0167fd2fc8b6d3cd1cb816ee7ee53c57268f.webp (1920 x 1440)
- RM close-ups: lozenge 8a925e21 https://cdn.rmsothebys.com/8/a/9/2/5/e/8a925e21f9b70b222ba5990469c4fc59353f9ec8.webp ;
  arm 50f3802d https://cdn.rmsothebys.com/5/0/f/3/8/0/50f3802d2dce03f6e4ea6f79422bee1a9af63c34.webp [REV]
- EPC diagram "Coupe-DBS-770-Bonnet-Vents" https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-DBS-770-Bonnet-Vents.jpg [REV]

Answer [MEAS H for topology and counts]:
- The 770 bonnet carries THREE vent openings, not one: (a) ONE U-shaped "horseshoe" (closed end forward) whose two
  arms run rearward and outward, and (b) TWO separate lozenge-shaped louvred vents, one over each front wheel,
  outboard of the U arm tips and NOT connected to the U (painted bonnet skin, ~70-90 mm wide, between them).
- The EPC diagram shows the same split as separate solid parts: one long one-piece black carbon U frame (both arms
  and the front cross-slot in one moulding) = "Carbon Gloss / Gloss Tint Bonnet Vent Assembly" PY73-16A758-AA/-BA;
  two separate oval louvred pieces, each above a blue-grey tray = "Left / Right Carbon Bonnet Vent" PY73-16C692/
  16C693 (the lozenges) with the trays = "Right / Left Water Shedder" PY73-02418/02419 (my matching of names to
  shapes: EST M; the EPC callout column is empty). official-sources.md's reading "louvred legs of the horseshoe"
  is wrong: the L/R vents are the outboard lozenges.
- Image-measured footprint (drone image, dark-pixel components; conversion of exterior-front.md 2.2:
  X = 1442 + (px - 958)/s, Y = (738.5 - py)/s, s = 2090/(7850 - z) px/mm, z of the local skin from the side
  profile): U component px x 369-601, y 574-909 -> X -550..+258 (with z 780 at the front, 920 at the tips),
  Y +/-550..565; right lozenge px x 459-622, y 495-549 -> X -229..+317, Y +635..+815 (z 850); left lozenge
  px x 456-617, y 929-988 -> X -236..+303, Y -638..-835. These reproduce exterior-front.md 6.2/6.3 within 15-40 mm,
  so its outline point lists are CONFIRMED and should be used.
- Fins:
  | Element | Fins | Orientation (plan) | Size | Evidence |
  |---|---|---|---|---|
  | U front cross-slot (base of the U, X -588..-450, |Y| < 300) | none; plain carbon channel, black floor | - | opening 100-130 deep | drone, 56366193, EPC |
  | Each U arm | 5 small gill slots, each a short slot with a raised curved lip on its forward/outer edge, in the carbon channel floor | slot long axis 29-46 deg (mean ~38 deg) to the car axis, i.e. 10-25 deg off the arm axis (arm at ~19 deg): oblique-LONGITUDINAL, not transverse | slot ~80-100 long x 10-16 wide, pitch ~29 px = ~97 mm in X, centres (R arm) X ~ -115, -30, +70, +165, +275 (EST from px 443/468/498/527/560 at s 0.298) | drone blob fit, 50f3802d close-up (5 gills counted) |
  | Each lozenge | 5 curved carbon blades (6 openings incl. the two end gaps) | blades run ACROSS the lozenge, ~55-65 deg to the car axis (outboard ends rearward), stacked like venetian-blind slats, each blade convex up and raked so the slot behind it opens rearward | blade chord ~90-110 (fills the slot pitch), span = local lozenge width 100-130, pitch ~95-110 mm along the lozenge | 8a925e21 close-up (5 blades counted), drone |
- So: identity.md's "longitudinal louvres" fits the ARM gills only approximately (they are oblique, short slots);
  exterior-front.md's "transverse gill fins" for the arms is wrong in orientation (count 5 is right); its lozenge
  description (5 transverse blades, 6 slots) is right.
- Function: the U and lozenges are hot-air outlets for the radiator/engine-bay air and the front wheel arches
  ("Drawing increased air flow through the engine radiators" [OFF press release 18 Jan 2023]).
- SL difference: the SL had two inboard "flared nostril" vents (KY73-16C692-AB) in the same panel area; the 770
  replaced the whole bonnet (PY73-16612-AB) and the vents.

## 2. Bonnet hinge, extent, struts, opening angle - SETTLED (front-hinged)

Evidence:
- Owner's guide LY73-19A321-AA p.12.9 (PDF p.217) "Bonnet Release" [OFF H]: "Lift on the rear edges of the bonnet
  and pull upward and lift until fully open. The bonnet is then held open by two gas struts." The 12.9 figures show
  only the release button (driver's end of the instrument panel) and the two manual cables; no bonnet geometry.
  https://www.astonmartin.com/guides/LY73-19A321-AA.pdf
- RM engine-bay photo 42c2f2f7 (770 Volante) [REV H]: taken from the windscreen looking forward (engine-cover
  lettering upside down, cowl HVAC meshes in the foreground): the clamshell stands up at the FAR (front) end with
  its carbon inner skin and both wheel-arch cut-outs facing the camera, the cowl edge is free -> the bonnet is
  hinged at the FRONT and lifts at the rear. Two gas struts visible at the outer edges of the bay (image px x ~470
  and ~1430 of 1920), lower ends on the inner wing/strut-tower area, upper ends on the inner skin.
  https://cdn.rmsothebys.com/4/2/c/2/f/2/42c2f2f72e43aa62933ff3a0089043ece65350f6.webp
- EPC "Coupe-Bonnet" (SL bonnet, underside view) [REV M]: two multi-link (gooseneck) hinges with the gas strut
  attached to each hinge sit on the edge NEAR the two SL nostril openings (the front of the panel); the opposite edge
  carries the two strikers ("Bonnet L/R Striker") that engage the latches on the scuttle side. Parts: 1 bonnet gas
  strut x2, L/R bonnet hinge assemblies, "Hinge Assembly Hood L/R", adjustable stops, 1 latch assembly + 2
  strikers. https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Bonnet.jpg
Answer:
- FRONT-HINGED clamshell [OFF + REV H]. official-sources.md's part-list line "hinged at the rear" and its extent
  "x ~ -700..+1150, z 760-1000" are WRONG; exterior-front.md 6.1 is right.
- Extent [MEAS M, exterior-front.md 6.1/11 confirmed on the drone image]: nose lip x -912 (z 600-620); rear edge
  (shut line to the cowl) x +430 at Y 0, +445 at |Y| 250, +480 at 510, +550 at 670, +645 at 720 (A-pillar base
  corner); sides: under the headlamps at z ~540-560 to the front arch, over the arch lip, down the wing behind the
  arch to the fender-louvre/door line at x ~+700 (section 5). The "+1150" in official-sources.md would put the
  bonnet edge mid-door: impossible.
- Hinges [EST L]: two, under the front corners of the clamshell, just behind the headlamps and outboard of the
  radiator pack: pivot ~ (x -480 +/-100, y +/-560, z ~690). Basis: EPC hinge position next to the SL nostril
  openings (front third of the panel), headlamp rear end x -372 (exterior-front 7), engine-bay photo.
- Latches/strikers: two, at the rear corners of the bay on the scuttle crossmember, ~ (x +400, y +/-480, z ~880)
  [EST M from EPC striker positions + "Bonnet Latches" fuse (two latches) in the owner's guide].
- Gas struts [EST L]: one per side, lower end on the inner wing ~ (x +80, y +/-640, z ~720), upper end on the
  inner skin ~ (x -120, y +/-600) when shut; extended length ~420-480, body Ø 18-20, rod Ø 8, black.
- Opening angle [EST L]: ~50 deg (rear edge rises to ~ z 1,700 at its centre); no source gives the angle. Basis:
  hinge-to-rear-edge lever ~910 mm (from -480 to +430), so 50 deg lifts the rear edge by ~700 mm above its
  closed height and gives head room over the V12; in 42c2f2f7 the raised inner skin's rear edge is above the top
  of the frame from a camera at ~1.7 m.
- Animation: rotate the whole clamshell (incl. vents, badge, wing tops) about the hinge axis Y-parallel through
  (x -480, z 690), rear rising; 0 -> 50 deg in ~1.2 s with strut damping.

## 3. 770 diffuser and lower rear aperture

Evidence and scales:
- RM straight rear elevation e8304e7a (770 Volante; rear lower body = Coupe part numbers, EPC "Coupe-Rear-Bumper")
  [REV] https://cdn.rmsothebys.com/e/8/3/0/4/e/e8304e7a3f6ab17a09fb18fc3697108ba15373b4.webp (1920 x 1440). The
  Q yellow accent paint on every trailing edge makes the edges traceable by colour. Camera ~13 m behind (long lens):
  scale 0.597 px/mm at the tail plane (tailpipe pair centres 851.5 px apart = 2 x 707 mm; pair spacing 72 px =
  122 mm; both give 0.59-0.60), 0.5655 px/mm at the haunch (1114 px = 1970 mm); centre px 973.3. z anchored on the
  tailpipe centres z 416 (SL drawing, confirmed on the official 770 rear by supplement-1.md): z = 416 - (py - 984)/0.597,
  y = (px - 973.3)/0.597 (viewer's left = car's left = -y).
- Official 770 COUPE straight rear DBS770Ultimate_05.jpg (1024 x 768, teal studio) [OFF]
  https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/big/DBS770Ultimate_05.jpg
  shows the same edge pattern (highlighted lower vanes + fence kinks), so the Volante-measured shape applies to the Coupe.
- RM rear-corner close-ups 6d053f07 (left) and 851166dc (right) [REV]:
  https://cdn.rmsothebys.com/6/d/0/5/3/f/6d053f07a0456f27e7f3e10c2780e9705a60babc.webp ,
  https://cdn.rmsothebys.com/8/5/1/1/6/6/851166dc02e7b84013757dd2b776dd1e2d6e7886.webp
- Official 770 Coupe right side elevation (model page) for the side profile (scale and transform in section 7).

3.1 Topology (rear view, right half; mirror for left) [MEAS M]
| Element | |y| | z | Shape / notes |
|---|---|---|---|---|
| Central diffuser trailing edge (top surface of the main ramp ends here) | 0 .. 558 | 316 (lower edge) - 337 (upper edge) of a ~21 mm vertical accent band; horizontal, no fins | carbon 2x2 twill, accent = edge face (Q yellow on the RM car; carbon on press cars) |
| Outer fence (one per side), trailing edge | from (558, 316) to (655, 200) | runs DOWN and OUTWARD at ~50 deg to horizontal | vertical carbon fence, the diffuser's outer side wall; its lower edge forms the side-view kick-up (3.3) |
| Lower vane / tunnel floor lip (one per side) | 278 .. 571 | 267 (horizontal); inner end hooks up to z ~285 at |y| 278 | thin carbon blade below the main trailing edge, forming a letter-box exit (z 267..316) between |y| 290 and 558 |
| Inner fins (one per side) | ~280 (under the hook) | from the lower vane down to ~z 200 [EST L] | short vertical carbon strakes, seen dark in 6d053f07 / 851166dc |
| Outer diffuser cladding trailing edge (L/R "Rear Diffuser Cladding" PY73-14G360/361) | 655 .. 865 | 259 (outer end) to 285, i.e. ~level, slightly rising inboard | separate carbon pieces outboard of the fences, under the bumper corners |
| Painted lower bumper corner lip | 625 .. 850 | 300 - 346 | body colour (blue on the RM car), visible below the tailpipes |
- Vertical elements in the diffuser: 4 (2 outer fences + 2 inner fins); the central 0.55 m wide section is a plain
  ramp with no strakes. This differs from the SL, whose diffuser has 2 side fences and a plain centre with a black
  finish (SL drawing; 770 described as "a unique design of rear diffuser" [OFF press release]).
- 770 diffuser part: "Carbon Gloss (Tint) Rear Bumper Diffuser" PY73-33612-AA/-CA + L/R cladding PY73-14G360/361
  + L/R heatshield PY73-17D836/837 [REV EPC].

3.2 Lower rear aperture (black/carbon field below the painted rear panel) [MEAS M]
- Top edge = bottom of the painted rear panel: z 615 at y 0, 610 at |y| 360, 604 at |y| 560, 598 at |y| 700,
  592 at |y| 780; at |y| ~830-850 it turns down the outer side to z ~500 and then inboard into the painted lower
  corner lip (|y| 850, z ~345).
- Inside it (all carbon or black): central plate recess (US plate 305 x 152 centred y 0, z ~480-520 on the RM car;
  EU plate on the official car reads "DBS 770 ULTIMATE"); a carbon sweep-blade on each side running from below the
  tail-lamp outer end inboard and down above the tailpipes; honeycomb-perforated black panel (hex holes ~12-15 mm)
  around each tailpipe pair; tailpipes 2 per side at |y| ~646 and ~768, z ~416, OD ~87-92, round, dark-chrome
  rings (supplement-1.md owns the tailpipes); the diffuser below from z ~337 down.
- Outline polyline of the aperture (y, z), right half, clockwise from the top centre: (0, 615) (360, 610) (560, 604)
  (700, 598) (780, 592) (835, 560) (850, 500) (850, 400) (840, 346) (625, 346) (600, 337) then along the diffuser
  trailing edge (558, 337) (0, 337). [MEAS M, +/-15]

3.3 Side profile and kick-up (official 770 Coupe side elevation, section 7 transform) [MEAS M]
- Lower edge of the rear lower body / fence (x, z): (3133, 145) (3219, 145) (3306, 152) (3392, 161) (3479, 179)
  (3566, 211) (3609, ~272) then rounding up into the trailing edge at x ~3,720-3,760.
  Local kick-up: ~6 deg from x 3,130 to 3,390, ~12 deg 3,390-3,480, ~20 deg 3,480-3,566, ~50 deg beyond (rounded).
- Upper edge of the carbon side piece behind the rear wheel: (3219, 200) (3306, 207) (3349, 221) (3392, 242)
  (3479, 260) (3566, 280).
- Central ramp: from the flat floor (z ~150 at x ~3,300) to the trailing edge (z 316-337 at x ~3,720-3,760) ->
  ~170 mm rise over ~440 mm, mean ~21 deg [EST M from the SL drawing's ramp + the 770 trailing-edge height].
- Departure-line check (13 deg tangent to the rear tyre, r 346): z 127 at x 3,392, 147 at 3,479, 177 at 3,609;
  every measured lower-edge point lies above it.
- Trailing-edge height: 316-337 (770, measured) vs 337-346 (SL drawing): use 316 (edge underside) / 337 (top).
  identity.md's ">= ~220 / 221" is only the departure-line lower bound, not the edge.

## 4. 770 carbon sill cladding and rear piece

Evidence: official 770 Coupe side elevation (section 7 transform), RM close-up 4d287eea (left sill ahead of the rear
wheel, yellow-edged carbon blade) [REV] https://cdn.rmsothebys.com/4/d/2/8/7/e/4d287eea85972c61c74856f34d7aacda240b27f6.webp ;
owner's-guide CAD drawing p.250 (SL sill silhouette) [OFF].
- Part: L/R "Carbon (Tinted) Sill Cladding" PY73-23934/23935-AA/BA + L/R "Sill Applique" PY73-10608/10609 + rear
  sill applique/film PY73-10624/10625 [REV EPC]. "A new carbon fibre sill element visually lowers the side profile
  towards the rear wheel" [OFF press release].
- Shape (RM 4d287eea): a wedge-shaped carbon skirt under the painted sill. It is invisible at the front of the door
  and grows rearward; its outer face looks down-and-out (~35-45 deg from vertical), its lower edge (Q-accented on
  the RM car) sweeps DOWN towards the rear wheel and turns up into the front edge of the rear wheel arch.
- Lower-edge polyline (x, z) [MEAS M, +/-10]: (~1,300, ~185) start, merging into the SL sill line (z 178-206 at
  x 600-1,315, which is the SL sill crease) -> (1,600, ~175) -> (1,834, 148) -> (2,007, 146-152) -> (2,180, 155-159)
  -> (2,325, 163) -> (~2,400, ~200) turning up into the arch.
  Upper edge (joint to the painted sill): (1,300, 185) -> (1,834, 235) -> (2,007, 282) -> (2,180, 263) [bright
  highlight line, i.e. the crease where the carbon starts].
- Depth: the visible carbon face is ~85-135 mm tall at x 1,830-2,180 (z ~148 -> ~235-282). Relative to the SL: the
  SL owner's-guide drawing's sill BOTTOM silhouette is z 144-148 along the whole wheelbase, so the 770 blade does NOT
  lower the silhouette; it brings the visible outer edge down from the SL sill crease (z ~215-270 here) to ~150 and
  pushes it outboard ~20-30 mm [EST], which is the "visually lowers" effect. exterior-side-rear.md 6.3's proposed
  lower edge "z 122 at x 2,380 (46 mm deeper than the SL sill)" is NOT supported: measured ~155-165 there; the 770
  spec keeps 120 mm ground clearance.
- Plan: outer face at |y| ~935-955 at the bottom edge [EST M: body side ~965 at the rocker crease, blade flared].
- Piece behind the rear wheel (the rear end of the rear lower body, "linking up with the revised rear diffuser"
  [REV evo]): from the rear arch rear edge (x ~3,130) to the diffuser fence (x ~3,610): lower edge (3133, 145)
  (3306, 152) (3392, 161) (3479, 179) (3566, 211) (3609, 272); upper edge (3219, 200) ... (3566, 280); i.e. a
  ~55-70 mm tall carbon blade that kicks up with the diffuser (section 3.3). exterior-side-rear.md's EST "x
  3,235-3,460, lower edge 125-150" is close in x but too low; use the measured line.

## 5. Fender louvre / side strake behind the front wheel, and the 'DBS' script

Evidence: RM close-up 7f08b281 (left front wing, 770 Volante) [REV]
https://cdn.rmsothebys.com/7/f/0/8/b/2/7f08b2814a69be7485b2220d1198d1fa1c4f7a24.webp ; official 770 Coupe side
elevation (section 7 transform) [OFF]; owner's-guide drawing p.250 (SL slot outline) [OFF].
- What it is: a tapering slot along the top of the front wing between the wheel-arch top and the door shut line
  (exits arch air: the SL "open stirrup"/"curlicue"), filled on the 770 with a carbon "Fender Louvre" insert [OFF
  release: "2x2 Twill Carbon Fibre ... Fender Louvre as standard"]; SL standard was gloss black.
- Count [MEAS H]: FOUR thin curved carbon louvre blades (each with a bright, polished-looking leading edge) plus
  the broad carbon front wall of the duct at the arch end. Not one blade (exterior-side-rear.md wrong).
- Blade orientation: in side view each blade edge rises towards the FRONT at ~30-40 deg to horizontal (top
  forward), blades parallel, edge pitch ~95-110 mm along x; blade surfaces curved (concave forward), ~45-60 mm deep
  into the slot [EST from the 3/4 view].
- Slot extent on the 770 photo [MEAS M]: rear tip (x 672, z 731); top edge nearly level at z ~765 from x ~150 to
  ~650; lower edge rising from z ~650 at x ~240 (where the slot opens into the arch lip) to the rear tip; the front
  end (x ~150-240) merges with the arch opening. SL drawing: x +100..+756, z 688..768 (exterior-front 6.4).
  Chosen: x +140..+700, top z 765, front height ~110 (z 655-765) tapering to a point at (690, 735).
- official-sources.md's "770 side strake at x 450-1100, z 450-700" (EPC LY73-280B62/63 "770 Ultimate Side Strake")
  has no image support: the louvre insert sits where the SL slot is; the LY73 parts are the carbon insert and its
  surround ("Side Strake Wing"), not a new strake on the door.
- 'DBS' script badge [MEAS M]: chrome italic capitals "DBS" on the wing side face below the louvre, centre
  (x 553, |y| ~965, z 406), size ~92 x 30 (official side photo px 1248-1280 x 640-651 at 2.886 mm/px); RM close-up
  shows the same badge ~100 mm below and ~80 mm ahead of the louvre's rear tip. exterior-front.md 6.4 (x 540-630,
  z 393, 95 x 25) agrees within 15 mm. Both sides.

## 6. Standard Coupe roof panel material

| Source | What it says | Tag |
|---|---|---|
| 770 spec sheet (6 Mar 2023) https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/DBS%20770%20ULTIMATE%20Specification.pdf | standard "Roof Panel - Body Coloured (Coupe only)"; options "Roof Panel: Tinted Black 2x2 Twill Carbon Fibre / 2x2 Twill Carbon Fibre"; body "Extruded Bonded Aluminum Body Structure with Composite Panels" | [OFF] H (no material named for the standard panel) |
| SL launch release 2018 https://www.astonmartin.com/en/our-world/news/2018/6/26/introducing-the-new-dbs-superleggera-two-illustrious-names-one-magnificent-super-gt | standard "Exterior body coloured roof"; options "Roof panel finishes - Gloss Black painted, 2x2 Twill Gloss Carbon Fibre, 2x2 Twill Gloss Carbon Fibre Tinted Black"; "carbon fibre body panels across the exterior body" | [OFF] H |
| Car and Driver launch story, as reprinted by AOL (both reprints now HTTP 404; text known only from search-engine snippets) https://www.aol.com/700-club-2019-aston-martin-190000324.html | "the standard roof panel is aluminum"; carbon roof a $4,545 option | [REV] L (unverifiable now) |
| EPC "DBS Superleggera Coupe Roof Panel Parts" https://www.astonstore.co.uk/product-category/complete-catalogue-new/aston-martin-dbs-superleggea-parts/dbs-superleggera-body-system-coupe-parts/dbs-superleggera-coupe-body-structure-parts/dbs-superleggera-coupe-roof-panel-parts/ | only one panel row: KY73-C50202-BB "Roof Panel Carbon Satin" (+ HY53-16740-AB "Pad-Chmsl On Rear Hdr", AD43-13407-AA foam pad); diagram borrowed from the DB12 | [REV] M |
Answer: the standard Coupe roof is PAINTED BODY COLOUR (H). Its substrate is not stated by Aston Martin. The only
catalogue roof panel is a carbon panel in a SATIN (i.e. exposed-weave option) finish, so the EPC row does not prove
that the painted standard panel is carbon; the "aluminium" claim rests on a dead Car and Driver reprint. Choose:
standard = aluminium skin painted body colour [REV L-M], option = carbon panel KY73-C50202 (gloss 2x2 / tinted /
satin) [REV M]. For rendering this does not matter (paint). official-sources.md's "carbon" and
exterior-side-rear.md's "aluminium" are both unproven; identity.md's "aluminium/composite" is the honest reading.
Roof geometry: section 7 (peak x 1,810) and section 8 (crown). CHMSL sits at its rear header (section 10).

## 7. Official side elevation: windscreen, A-pillar, roof peak, doors, handle

Sources: owner's guide LY73-19A321-AA PDF p.250 "External Dimensions - Coupe" (DBS SL CAD line drawing, raster,
rendered at 300 dpi from stdin) [OFF]; transform from exterior-front.md 2.1: x = (3093 - px) x 4.0,
z = (2060 - py) x 4.0 (embedded raster ~11 mm per source pixel, so +/-10 mm). Cross-check: official 770 Coupe
right-side elevation https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/scroll-design/desktop_new/dbs-ultimate-design.jpg
(1920 x 1080) [OFF]: rim circles (Hough) at px (483.5, 671.5) rear and (1455.5, 662.5) front -> wheelbase 972 px ->
2.886 mm/px; ground line py 785.5 at the front tyre, 791.5 at the rear (0.35 deg roll); transform
x = (1455.5 - px) x 2.886, z = (785.5 + (1455.5 - px) x 0.00617 - py) x 2.886. Hub heights from tyre bottoms:
front 355, rear 346 (+/-6).
| Point | p.250 drawing (SL) | 770 photo | Chosen | Previous conflicting values |
|---|---|---|---|---|
| Windscreen base on the centreline (cowl dip) | (572-599, 916-922) | - | (590, 920) | ext-front (590, 930) OK; side-rear (591, 904) z low; cockpit x 700 wrong |
| Windscreen header (glass top, centreline; slope change into the roof) | (1,340-1,380, 1,240-1,250); kink seen at (1,338, 1,239) | - | (1,345, 1,240) | ext-front (1,280, 1,225) too far forward; side-rear (1,343, 1,226) OK in x |
| Windscreen rake (centreline) | 25.4 deg (x 612-772), 23.8 deg (772-1,172), flattening to ~17 deg at the header | - | 24 deg mean | both reports' 23-25 deg OK |
| A-pillar foot | front edge = screen base corner x ~645 (plan, |y| ~720); rear edge meets the belt at (786, 908) | - | footprint x 645-790, z 908-925, |y| ~720-760 | ext-front x 640 = front edge; side-rear (774, 896), cockpit 730, cabin ~760 = points on the rear edge |
| Roof peak | plateau z 1,288 (+/-4) over x 1,692-1,932, centre 1,812 | - | x 1,810, z 1,285 (official height) | identity 1,815 OK; side-rear 1,923 = end of plateau; cockpit 1,790 OK |
| Rear header (roof to backlight step) | x ~2,590, z ~1,200 (24 mm step) | - | (2,590, 1,200) | side-rear 2,593 OK |
| Front door shut line (vertical part) | x 716-724 for z 300-890, rounding rearward into the belt at (752, 908) | x 719 | x 720 | side-rear 698-765, cabin 667-706 |
| Rear door shut line | (2,080, 922) at the belt -> (2,098, 789) -> (2,050, 638) -> (2,000, 532) -> (1,952, 444) -> (1,912, 373) -> lower corner (1,876, 346) | - | as drawn | side-rear (2,083-2,105) OK |
| Door bottom edge | (1,876, 346) -> (1,788, 337) -> (1,652, 328) -> (740, 286); straight, rising 3 deg rearward | (1,891, 351) -> (738, 298) | as drawn, z 286-300 at the front | side-rear 277 front; cabin 317 |
| Door length at the belt | 2,080 - 720 = 1,360 (1,328 to the rounded corner at 752) | - | 1,360 +/-20 | 1,318 (side-rear) and 1,390 (cabin) both off by ~40 |
| Exterior handle (flush slot) | x 1,801-1,967, z 762-787, centre (1,885, 775); a dark square button at the FRONT end (x ~1,820) | px 770-828, py 512-532 -> x 1,895 +/-10, z 772, length 167 | centre (1,888, 774), 168 x 25, button at the front end | side-rear 1,910/779; cabin 1,850/770 |
| Mirror housing | x 1,013-1,230, z 958-1,056 | - | as side-rear 5 | identity x ~1,050 is the housing nose; tip at the glass end x ~1,200-1,225 |
| Body bottom silhouette (sill) | z 140-148 along x 500-2,300 | 770 carbon blade edge 146-165 (section 4) | 145 | - |
| B-pillar strip (black, between door glass and quarter glass) | front line (2,012, 920) -> (2,124, 1,134); rear line (2,076, 923) -> (2,164, 1,128); leans 27.6 deg top-rearward, ~45-60 wide in x | - | as drawn | side-rear (2,048-2,188) OK |
| Rear quarter glass (fixed) | front edge = strip rear line (x 2,076 at the belt, 2,164 at the top); pointed rear tip (2,588, 1,027) | - | x 2,076 -> 2,588 | side-rear tip 2,635 and cockpit 2,550 bracket it; cabin 2,480 too short |
| Front-most body point | clamshell nose lip x -912 at z 600-620; splitter lip x ~-905 at z 155-180 | - | (-915, 0, 610) | identity 430-470 and side-rear ~330 wrong |
| Rear-most body point | top-silhouette trace ends at (3,772, 616); bumper shoulder | - | (3,800, 0, ~620) | identity 650-700, side-rear 2.2 "~720" wrong (its own 2.4 gives 622) |
| Rear screen | from the rear header (2,590, 1,200) down at 16-17 deg to its base where the slope breaks at (3,370, ~988) | - | as drawn | side-rear base 3,339 / ~1,000 OK |
| Front wheel arch | (drawing: ext-front 9) | opening edge r ~392 at hub height (dark-arch extent 136 px), arch lip top at r ~417 above the hub (z ~767); tyre-to-arch gap ~32 at the sides, ~45 at the top | opening r 395 (sides) - 405 (top), lip outer r 417 | identity lip ~765 / gap ~60 too big; ext-front r 390/415 gap 30 OK |
| Rear body width label | "1970" printed on the p.250 rear view | - | 1,970 | 1,968 = 2018 press figure |

## 8. Body cross-sections (half-width y vs z, right side; mirror for the left)

Anchors used (all measured unless marked): plan maximum half-widths from the RM drone image (dark/non-road mask,
s(z) model of exterior-front.md 2.2 at z 720, scaled x1.013 so the front and rear maxima equal the official 971 /
985): x 0: 971; 357: 959; 698: 942; 869: 937; 1,210: 921; 1,381: 913; 1,551: 905; 1,722: 895; 1,892: 888;
2,063: 883 (narrowest); 2,233: 897; 2,404: 955; 2,575: 982; 2,745: 985; 2,916: 968; 3,086: 909; 3,257: 859;
3,427: 786; 3,598: 617 [MEAS M, +/-15]. These agree with exterior-side-rear.md 14.2 (dimensions.com plan) within
15 mm, so the door skin really is at y +/-885..920 (exterior-side-rear.md right; interior-cabin.md's "+/-985 at the
door aperture" is the haunch value, wrong for the door). Side glass: bottom |y| 768 at z 917, top |y| 640 at
z 1,180 (26 deg tumblehome, exterior-side-rear 4.1); roof crown at the peak (0, 1,285) (406, 1,271) (510, 1,253)
(594, 1,225) (622, 1,205) (644, 1,173) (exterior-side-rear 4.3); centreline heights from the p.250 top silhouette
(section 7); rear outline from exterior-side-rear 14.1; front-view silhouette from exterior-front 5.0. Points
between anchors are [EST M-L] loft guides.

| Station | Section polyline (y, z) from the centreline top down the right side | Key values |
|---|---|---|
| x = 0 (front axle) | (0, 912) bonnet centre -> (300, 908) -> (560, 893) valley outboard of the horseshoe arm -> (790, 900) wing crown over the wheel -> (880, 872) -> (940, 815) -> (968, 745) -> (971, 720) max -> (968, 742) arch lip; below z ~740 the wheel opening (tyre outer face y 965, hub z 350) | shoulder = wing crown z ~900 at y ~790; max half-width 971 at z ~720; no rocker (wheel) |
| x = 720 (A-pillar foot / front shut line) | (0, 981) windscreen centre -> (400, 968) -> (640, 930) screen base corner -> (740, 916) A-pillar foot -> (800, 905) belt/shoulder -> (880, 860) -> (925, 760) -> (942, 680) max -> (935, 560) -> (925, 400) -> (915, 300) door bottom crease (z 286-300) -> (905, 230) sill -> (870, 150) rocker underside | belt half-width ~800 at z 905; max 942 at z ~680; rocker ~905 at z 230 |
| x = 1,400 (mid-door) | (0, 1,252) roof crown -> (400, 1,239) -> (500, 1,222) -> (560, 1,200) roof edge -> (596, 1,190) cant-rail strip inner edge -> (655, 1,140) strip outer edge = DLO top -> (768, 919) glass at the belt (26 deg tumblehome) -> (790, 915) waist finisher -> (850, 890) shoulder -> (900, 800) -> (913, 676) max (mid-door highlight line z 676) -> (910, 560) -> (900, 440) -> (895, 385) lower-door crease -> (880, 320) door bottom -> (885, 215) sill crease -> (895, 180) 770 blade starts -> (800, 145) underbody | roof crown 1,252; cant rail 596-655; belt 768-790 at z ~917; max 913; rocker ~885-895 |
| x = 2,100 (B-pillar / rear shut line) | (0, 1,272) -> (420, 1,258) -> (530, 1,235) roof edge -> (560, 1,215) cant rail -> (620, 1,177) DLO top -> (754, 930) glass at the belt -> (780, 925) waist -> (835, 860) start of the haunch crease -> (880, 760) -> (885, 690) max (narrowest station of the car) -> (880, 520) -> (875, 410) lower-door crease -> (880, 300) -> (905, 260) sill crease -> (935, 200) 770 carbon blade face -> (935, 150) blade lower edge -> (800, 140) | narrowest body 883-891; tumblehome 26 deg; 770 blade flares the rocker to ~935 |
| x = 2,805 (rear axle) | (0, 1,141) backlight centre -> (448, 1,120) backlight edge -> (500, 1,110) -> (654, 1,080) C-pillar blade outer edge -> (743, 974) deck at the C-pillar base -> (838, 938) -> (882, 908) haunch crease -> (940, 840) -> (982, 763) -> (985, 740) max; below z ~758 the rear wheel opening (arch flare lip |y| ~985, tyre outer face 975) | haunch max 985 at z 735-763; shoulder (haunch-top crease) |y| 882 at z 908 |
| x = 3,700 (tail) | (0, 975) Aeroblade lip -> (540, 960) -> (585, 900) tail-lamp band top -> (600, 850) lamp band -> (600, 800) -> (595, 620) bumper shoulder -> (570, 600) aperture top -> (550, 480) -> (540, 340) diffuser outer fence -> (0, 316) diffuser trailing edge | plan half-width ~595 here (3,689); lip z 960-980 |
Notes: the section above the belt is the glasshouse (glass + pillars), which narrows from |y| 768 (belt) to ~640
(DLO top) at 26 deg and then to the cant rail and roof crown; the transverse roof crown is ~45 mm (centre z minus
the roof edge z). Below the belt the side is a convex barrel with its outermost point at z ~680-740 (front wing
~720, door ~676-690, haunch ~735-763), tucking in ~20-30 mm to the rocker. All [EST M] except the anchors listed.

## 9. Wheel spoke topology, spoke and dish depth

Evidence: official 770 Coupe side elevation (face-on front wheel, rim circle r 98-100 px at 2.886 mm/px) [OFF];
RM near face-on yellow wheel 8c745369 https://cdn.rmsothebys.com/8/c/7/4/5/3/8c745369efa43e650c026d5648fb0eb8ecf9048e.webp [REV].
Method: angular intensity profiles on circles about the refined hub centre (px 1458.0, 664.0), Fourier power of the
5-, 10- and 20-fold harmonics at each radius [MEAS H for symmetry orders].
| Radius band (mm) | Dominant symmetry | Reading |
|---|---|---|
| 0-55 | none | centre cap (AM wings) Ø ~95-100; 5 wheel bolts on a ~114 mm PCD (5 x M14x1.5, EPC HY53-1K024) |
| 60-145 | 10-fold (h10 0.14-0.29; h5 <= 0.02) | 10 PRIMARY spokes with 10 small inner windows (teardrop/pentagonal) between them, then 10 larger hexagonal windows |
| 150-195 | 20-fold (h20 0.20-0.22) | each primary spoke splits into a Y: 20 branches |
| 200-240 | low harmonics (circumferential) | a polygonal ring web (the "honeycomb" cross bars) joining the branches |
| 245-275 | 20-fold (h20 0.16-0.23) | 20 straight RIM spokes with 20 trapezoidal outer windows |
| ~283 | rim | rim flange inner edge (rim lip outer r ~288) |
- So chassis.md's topology (10 primary -> 20 Y-arms -> polygon ring -> 20 rim spokes) is CONFIRMED; official-sources.md's
  "5 short petal spokes" is wrong (no 5-fold component at any radius; the only 5-fold items are the bolts).
  Window counts: 10 small (inner) + 10 hexagonal (middle) + 20 outer.
- Depth [EST L, no profile view found]: spoke faces are flat-topped with chamfered edges; rim spokes ~30-35 mm deep
  (front-to-back), primary spokes ~45-55 mm; the spoke face plane is set ~15-20 mm behind the outer rim lip at the
  rim and slopes inward to the hub face ~50-60 mm behind the lip plane (concave dish, needed to clear the 410 mm
  front CCB caliper visible through the windows in 8c745369). Rim widths 9.5J F / 11.5J R are SL values [EST M].
- Finishes [OFF release]: Satin Silver, Satin Black, or Satin Black with Diamond Turned faces; Q painted (yellow on
  the RM car).

## 10. Tail lamps, CHMSL, rear sensors, camera, plate lamps, fog and reverse lamps

Evidence: RM tail-lamp close-up e083b002 https://cdn.rmsothebys.com/e/0/8/3/b/0/e083b002ddc53c04ac31d474012e08d9902e7c7d.webp ;
RM rear elevation e8304e7a (scale of section 3) [REV]; official 770 Coupe rear DBS770Ultimate_05.jpg and model-page
rear 3/4 hero https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/desktop/dbs-ultimate-hero.jpg [OFF];
owner's guide p.12.33 lamp list [OFF]; EPC roof/badging groups [REV].
- Owner's guide [OFF H]: all exterior lamps LED in sealed units; "Rear direction indicators", "Stop and tail lamps",
  "Centre High Mounted Stop Lamp (CHMSL)", "Registration plate lamps", "Rear fog lamp", "Reverse lamp"; side
  repeaters in the door mirrors.
- Tail-lamp cluster per side = TWO sealed pieces split at the boot-lid shut line: an inner piece on the boot lid and
  an outer piece on the rear wing, both smoked/dark lenses (EPC: "2019 Red Lens" and "2019 Smoked Lens" sets). Inside
  each piece: ONE continuous red light-guide blade (tail + stop) with fine vertical optic ribs (no discrete LED
  segments visible; ~80-100 ribs on the outer blade in e083b002), above it a silver finely ribbed reflector band, and
  on the outer piece a second silver ribbed band below the red blade [MEAS M]. Assignment of the silver bands
  [EST L]: upper band = amber rear direction indicator (LEDs hidden behind the smoked lens), lower band = reverse.
  No evidence of SEQUENTIAL indicators on the DBS SL or 770 (no source mentions them) - model a plain flash.
- Rear fog lamp [MEAS M position, EST M function]: a small rectangular lamp with 4 LED dots on the centre of the
  diffuser trailing edge, y 0, z ~316-327, ~65 x 12 mm, visible on both the RM car (in the yellow edge band) and the
  official Coupe (F1-style centre lamp).
- CHMSL [REV EPC + OFF image, M-H]: at the REAR EDGE OF THE ROOF, under a slim carbon (or primed/painted) cover
  ("Carbon CHMSL Rear Roof Cover", "CHMSL Primed Rear Roof Cover", DB11 "Pad-Chmsl On Rear Hdr" HY53-16740-AB);
  the official rear-3/4 hero shows a dark strip across the roof trailing edge above the backlight. Position: rear
  header x ~2,590, z ~1,195-1,205, across |y| <= ~300 (lit length ~500-600) [EST M].
- Rear camera [MEAS M]: at the top centre of the lower aperture, in the lip under the painted rear panel,
  (x ~3,780, y 0, z ~605-610) (small notch seen on both the RM and the official image).
- Rear parking sensors [MEAS M]: inner pair in the carbon plate-surround panel at |y| ~308, z ~463 (Ø ~18-20,
  black); outer pair not resolved on the images (owner's guide "inner and outer sensors") - EST on the bumper
  corners at |y| ~700, z ~560.
- Plate: EU 520 x 111 plate centred (y 0, z ~495) on the carbon panel; US 305 x 152 plate in a frame. Plate lamps:
  two small LED lamps in the top lip of the plate recess either side of the camera, |y| ~100, z ~600 [EST L].
- Black trapezoid blocks either side of the US plate (|y| ~217, z 436-540, ~70 x 100) on the RM car are hidden behind
  the EU plate on the official car: most likely plate-mounting blocks, not lamps [EST L].

## 11. Launch press car paint colour

- No Aston Martin caption, release or media-site page names the paint of the Jan 2023 press Coupe (press release
  text, archived media page and the Malaysian reprint pack checked) [OFF absence, H].
- All press images are lit with strong cyan/teal studio light (R channel ~0). Chroma test on the official side
  elevation (my numbers, mean RGB): background B/G 0.99-1.03, floor 0.93, tyre sidewalls 1.08-1.14, door paint
  1.16-1.20, front wing 1.24, NEUTRAL black carbon sill 1.33. Because the neutral carbon reads bluer than the paint,
  the B/G > 1 of the paint is a property of the lighting/tone curve in dark areas, not of the paint. identity.md's
  conclusion "B/G > 1 -> blue-black" is therefore not supported, and the "dark green" readings (exterior-front,
  interior-cockpit, official-sources) are the teal light itself. The paint is a near-black of undeterminable hue
  [MEAS M].
- Circumstantial match [EST M]: car No. 1 (first hand-built Coupe, auctioned 20 Feb 2023) is officially "Ultramarine
  Black paint, Trophy Silver livery touches, Q by Aston Martin Cote d'Azure Blue interior"
  https://www.astonmartin.com/en/our-world/news/2023/2/20/aston-martin-dbs-770-ultimate-raises-750-000-swiss-francs-at-charity-auction ;
  the press car shows silver-edged intake blades and blue interior contrast (strap/welts), i.e. the same spec.
  Chosen for the replica: Ultramarine Black (very dark blue-black metallic, base ~#121827), labelled "press car
  colour not officially named". No neutral-light photo of the press car was found.

## Resolved contradictions

| Topic | Correct value (this report) | Evidence | Files holding a wrong/inferior value |
|---|---|---|---|
| Horseshoe topology | U (front cross-slot without fins + 2 arms with 5 oblique gill slots each) PLUS 2 separate lozenge vents over the wheels with 5 transverse blades each; L/R "Carbon Bonnet Vent" PY73-16C692/693 = the lozenges | drone 867f0167 dark-component analysis; close-ups 8a925e21/50f3802d; EPC diagram (separate pieces) | official-sources.md (U at x ~-300, y +/-450, "louvred legs" to +500); identity.md ("longitudinal louvres" only half right); exterior-front.md arm fins "transverse" (orientation wrong, count right) |
| Bonnet hinge and extent | front-hinged; rear edge x +430 (centre) to +645 (corners); nose x -912 | owner's guide 12.9 "lift on the rear edges"; RM 42c2f2f7; EPC Coupe-Bonnet | official-sources.md part list ("hinged at the rear", x -700..+1150, z 760-1000) |
| Fender louvre | 4 thin carbon blades + carbon front duct wall, edges inclined ~30-40 deg rising forward; slot x +140..+700, top z 765, front height ~110 | RM 7f08b281; official side elevation | exterior-side-rear.md ("one curved blade", 300 x 450 zone); official-sources.md (x 450-1100, z 450-700) |
| Roof panel material | painted body colour standard; substrate unproven (aluminium per dead C&D reprint; only catalogue panel is the satin-carbon option) | section 6 | official-sources.md ("carbon" stated as fact); exterior-side-rear.md (aluminium as fact) |
| Roof-peak x | 1,810 (plateau 1,690-1,930 within 4 mm) | p.250 top-silhouette trace | exterior-side-rear.md 1,923 (end of plateau) |
| Windscreen | base (590, 920); header (1,345, 1,240); rake ~24 deg | p.250 | exterior-front.md header x 1,280; interior-cockpit.md base x ~700; interior-cabin.md inner header ~1,150 (interior line) |
| A-pillar foot | x 645 (front edge, screen corner) to 786-790 (rear edge at the belt), z 908-925 | p.250 + drone plan | none strictly wrong; they quote different edges (ext-front front edge; others rear edge) |
| Door | front shut line x 720; rear shut line meets the belt at x 2,080; length at belt 1,360; bottom z 286 (front) - 346 (rear) | p.250 + 770 photo | exterior-side-rear.md 1,318 / bottom 277; interior-cabin.md 1,390 / front 667-706 / bottom 317 |
| Handle centre | (1,888, ~915, 774), 168 x 25, push button at the front end | p.250 (1,885, 775) + 770 photo (1,895, 772) | exterior-side-rear.md 1,910; interior-cabin.md 1,850 (both ~25-40 off) |
| Rear quarter glass | x 2,076 (belt) to tip 2,588 (z 1,027) | p.250 | interior-cabin.md (2,080-2,480); exterior-side-rear.md tip 2,635; interior-cockpit.md 2,550 (closest) |
| Door-skin half-width | 883-921 (narrowest 883 at x ~2,063) | drone plan + dimensions.com | interior-cabin.md (+/-985) |
| Nose height | front-most point = clamshell lip at z 600-620 (x -912/-915); splitter lip z 155-180 at x ~-905 | p.250 | identity.md (430-470); exterior-side-rear.md (~330) |
| Tail height | rear-most point z ~616-622 (bumper shoulder) | p.250 trace | identity.md (650-700); exterior-side-rear.md 2.2 (~720) |
| Diffuser | trailing edge z 316 (underside) - 337 (top) at |y| < 558; departure line is only a lower bound | RM rear + official rear | identity.md (">= ~220", 221 used as an edge); official-sources.md (z ~150-350 box) |
| Front wheel arch | opening r 395-405, lip r 417, gap ~32-45 | 770 side photo | identity.md (gap ~60) |
| Rear body width | 1,970 | owner's guide p.250 label; SL Volante sheet | identity, chassis, exterior-front, official-sources (1,968 = 2018 pre-production figure) |
| Front half-width | 971 (1,942/2) | SL spec | exterior-side-rear.md 958 at x 13 is its drawing's value, 1.3 % low |
| Mirror outer tip | x ~1,200-1,225 (glass end), z ~1,000 | p.250 housing x 1,013-1,230 | identity.md (x ~1,050 = housing nose) |
| Dimension baseline | 4,715 / 1,285 / 2,145 | 770 spec + owner's guide | official-sources.md (4,712 / 1,280 / 2,146 = 2018 SL press kit) |
| Wheel spokes | 10 primary -> 20 (Y) -> ring web -> 20 rim spokes; no 5-fold | harmonic analysis, official image | official-sources.md ("5 short petal spokes") |
| Launch paint | not officially named; hue undeterminable under teal light; working choice Ultramarine Black (car No. 1 spec match) | section 11 | exterior-front.md / official-sources.md / interior-cockpit.md ("dark green" = lighting); identity.md's chroma proof invalid (but its choice stands) |
| Hub height | front 350, rear 348 (+/-6) | 770 side photo tyre bottoms 355 F / 346 R; identity photo 344 / 348; OEM drawing 356 F (drawn tyre); tyre static-radius estimate ~345-347 | none badly wrong; use 350 / 348 everywhere (exterior-front 356 and chassis 344 are the extremes) |
| Rolling circumference (animation) | front 2,202, rear 2,193 mm (free circumference x 0.975) -> 760 rear-wheel rpm at 100 km/h | tyre geometry (free OD 719 / 716) | official-sources.md (uses the free 2,251); chassis.md (0.354 m radius = 2,224, too large); powertrain.md 2,183 is within 0.5 % |
| Fuel filler flap | on the TOP of the RIGHT rear haunch beside the deck (RM drone: rounded rectangle ~180 x 130 at x ~2,970-3,150, y +627..+755, z ~950-980, measured on the Volante; Coupe EST same area just outboard of the C-pillar blade) | drone 867f0167, RM 7a4e147f | exterior-side-rear.md (side face, x 3,150, z 880) |
| Tailpipes (seen while measuring the rear) | 4 round tips in 2 pairs at the OUTER ends of the lower aperture, |y| ~646 / ~768, z ~416 | RM rear e8304e7a, official rear 05 | powertrain.md (oval, |y| 380-500, z 280-320); identity.md ("four centre tailpipes in the diffuser") - supplement-1.md owns this |
| Under-bonnet brace (seen in 42c2f2f7) | one black triangular brace: transverse bar between the turret tops + two legs to an apex at the scuttle centre | RM 42c2f2f7 | chassis.md (single tube) - supplement-1.md owns this |

## Part list

(New or corrected entries only; other parts are in the main files.)
| id | name | category | zone | visible | description | key facts |
|---|---|---|---|---|---|---|
| bonnet-horseshoe-vent | Horseshoe bonnet vent (U frame) | body trim | exterior | yes | One-piece carbon U-shaped vent frame let into the bonnet; it lets hot radiator and engine-bay air out over the bonnet. | PY73-16A758-AA/BA; X -588..+258, |Y| <= 565; front cross-slot plain; 5 oblique gill slots per arm (~80-100 x 10-16, pitch ~97) |
| bonnet-lozenge-vent-l / -r | Bonnet wing vent, left / right | body trim | exterior | yes | Separate louvred carbon vent over each front wheel that releases wheel-arch and engine-bay air. | PY73-16C692/693; X -236..+317, |Y| 635-835; 5 curved transverse blades, pitch ~95-110 |
| bonnet-water-shedder-l / -r | Bonnet vent water shedder | body | engine-bay | no | Plastic tray under each wing vent that catches rain coming through the louvres and drains it away. | PY73-02418/02419 (blue-grey trays in the EPC diagram) |
| bonnet-hinge-l / -r | Bonnet hinge (multi-link) | closure hardware | engine-bay | no (visible bonnet open) | Front hinge on which the clamshell swings up at its rear edge. | 2 per car, ~ (x -480, y +/-560, z 690) [EST L] |
| bonnet-gas-strut-l / -r | Bonnet gas strut | closure hardware | engine-bay | no (visible bonnet open) | Holds the heavy clamshell open. | 2; ~420-480 extended [EST L] |
| bonnet-striker-l / -r | Bonnet striker and latch | closure hardware | engine-bay | no | Pins on the bonnet's rear edge that lock into the two electric latches at the scuttle. | 2 latches ("Bonnet Latches" fuse), 2 manual cables |
| fender-louvre-l / -r | Fender louvre insert (770 carbon) | body trim | exterior | yes | Carbon blades in the slot behind each front wheel that let arch air out along the flank. | 4 thin blades + front duct wall; slot x +140..+700, top z 765, front height ~110 |
| diffuser-770 | 770 rear diffuser | aero | underbody | yes | Carbon diffuser that accelerates the underbody air to the rear and balances front downforce. | PY73-33612; trailing edge z 316-337 at |y| < 558; 2 outer fences, 2 inner fins, 2 lower vanes (z 267) |
| diffuser-cladding-l / -r | Rear diffuser cladding | aero | underbody | yes | Carbon side pieces outboard of the diffuser fences under the bumper corners. | PY73-14G360/361; |y| 655-865, trailing edge z 259-285 |
| sill-cladding-770-l / -r | 770 carbon sill cladding | body trim | exterior | yes | Wedge-shaped carbon skirt under the sill that visually lowers the side towards the rear wheel. | PY73-23934/23935; lower edge z ~185 (x 1,300) -> 146 (x 2,000) -> 163 (x 2,325), up into the arch |
| rear-lower-blade-l / -r | Carbon blade behind the rear wheel | body trim | exterior | yes | Short carbon blade from the rear arch to the diffuser fence continuing the sill line. | lower edge (3,133,145) ... (3,609,272); ~55-70 tall |
| dbs-script-badge | 'DBS' wing script | badge | exterior | yes | Chrome model script on each front wing below the louvre. | centre (553, +/-965, 406), ~92 x 30 |
| chmsl | Centre high-mounted stop lamp + carbon cover | lighting | exterior | yes | Third brake light at the rear edge of the roof under a slim carbon cover. | rear header x ~2,590, z ~1,200; lit length ~500-600 [EST] |
| rear-fog-lamp | Rear fog lamp | lighting | exterior | yes | Small centre lamp in the diffuser edge for fog. | y 0, z ~320, ~65 x 12, 4 LED dots |
| rear-camera | Rear camera | electronics | exterior | yes | Reversing / 360-view camera at the top of the plate recess. | (3,780, 0, ~607) |
| rear-pdc-sensor | Rear parking sensors | electronics | exterior | yes | Ultrasonic sensors in the rear panel. | inner pair |y| ~308, z ~463; outer pair EST |
| fuel-filler-flap | Fuel filler flap | body | exterior | yes | Flush flap over the fuel filler on the top of the right rear haunch. | ~180 x 130 rounded rectangle, x ~2,970-3,150, y +630..+755 (Volante measured) |
| wheel-770 | 21-inch 770 wheel (corrected topology) | wheel | chassis | yes | Forged-look multi-spoke wheel: 10 primary spokes split into 20 that meet a ring web and 20 rim spokes. | 10 + 10 + 20 windows; rim spokes r 245-275; satin silver / satin black / diamond-turned |

## Reference images

| URL | Shows | View | Resolution | Measurement use |
|---|---|---|---|---|
| https://www.astonmartin.com/guides/LY73-19A321-AA.pdf (PDF p.250) | OEM CAD side/front/rear of the DBS SL Coupe with dimensions | orthographic | page raster 1775 x 888 (~11 mm/px) | YES (primary; section 7) |
| https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/scroll-design/desktop_new/dbs-ultimate-design.jpg | official 770 Coupe right side | side elevation, long lens | 1920 x 1080 (2.886 mm/px) | YES (770-only parts, handle, wheel) |
| https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/big/DBS770Ultimate_05.jpg | official 770 Coupe rear | rear elevation | 1024 x 768 | topology only (low res, teal light) |
| https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/desktop/dbs-ultimate-hero.jpg | official 770 Coupe from rear-left above: roof, CHMSL strip, deck | rear 3/4 high | 1920 x 1080 | shapes |
| https://cdn.rmsothebys.com/8/6/7/f/0/1/867f0167fd2fc8b6d3cd1cb816ee7ee53c57268f.webp | 770 (Volante) plan view | top (drone) | 1920 x 1440 | YES with the perspective model (vents, plan widths, fuel flap) |
| https://cdn.rmsothebys.com/e/8/3/0/4/e/e8304e7a3f6ab17a09fb18fc3697108ba15373b4.webp | 770 rear with yellow-edged diffuser | rear elevation, ~13 m | 1920 x 1440 (0.597 px/mm at the tail) | YES (section 3) |
| https://cdn.rmsothebys.com/6/d/0/5/3/f/6d053f07a0456f27e7f3e10c2780e9705a60babc.webp ; https://cdn.rmsothebys.com/8/5/1/1/6/6/851166dc02e7b84013757dd2b776dd1e2d6e7886.webp | rear corners: tailpipes, honeycomb panel, diffuser fences/vanes/fins | rear 3/4 low, close | 1920 x 1440 | shapes |
| https://cdn.rmsothebys.com/7/f/0/8/b/2/7f08b2814a69be7485b2220d1198d1fa1c4f7a24.webp | fender louvre (4 blades) and DBS script | side 3/4 close | 1920 x 1440 | counts |
| https://cdn.rmsothebys.com/4/d/2/8/7/e/4d287eea85972c61c74856f34d7aacda240b27f6.webp | 770 carbon sill cladding ahead of the rear wheel | low side 3/4 | 1920 x 1440 | shape |
| https://cdn.rmsothebys.com/8/a/9/2/5/e/8a925e21f9b70b222ba5990469c4fc59353f9ec8.webp ; https://cdn.rmsothebys.com/5/0/f/3/8/0/50f3802d2dce03f6e4ea6f79422bee1a9af63c34.webp | lozenge vent (5 blades); U arm (5 gills) | close | 1920 x 1440 | counts |
| https://cdn.rmsothebys.com/4/2/c/2/f/2/42c2f2f72e43aa62933ff3a0089043ece65350f6.webp | bonnet open (front-hinged), struts, brace | from windscreen | 1920 x 1440 | hinge evidence |
| https://cdn.rmsothebys.com/8/c/7/4/5/3/8c745369efa43e650c026d5648fb0eb8ecf9048e.webp | 770 wheel near face-on | wheel | 1920 x 1440 | spoke topology |
| https://cdn.rmsothebys.com/e/0/8/3/b/0/e083b002ddc53c04ac31d474012e08d9902e7c7d.webp | tail-lamp internals | rear 3/4 close | 1920 x 1440 | lamp layout |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-DBS-770-Bonnet-Vents.jpg ; .../Coupe-Bonnet.jpg | EPC: vent part split; bonnet hinges/strikers | phantom 3/4 | 1080 x 1080 | part split |
| https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_770_Ultimate_Coupe.jpg | 770 Coupe (silver, red stripe): horseshoe gills + both lozenges, painted roof | high front 3/4 | 4302 x 3227, CC BY-SA 4.0 | vent layout cross-check |

## Gaps and estimates

- No 770-specific orthographic drawing exists; p.250 is the SL. 770-only parts were measured on the official side
  photo (2.886 mm/px; +/-10 on hard edges) and the RM Volante rear (z anchored on the SL tailpipe height 416).
- Bonnet hinge position, strut geometry and opening angle (50 deg) are EST L: no side photo with the bonnet open.
- Diffuser inner-fin depth (to z ~200) and central ramp angle (~21 deg) are EST; the trailing-edge heights are MEAS.
- Fender-louvre blade depth/chord EST; blade count H.
- Roof-panel substrate (aluminium vs carbon) unresolved; paint finish certain.
- Wheel spoke depth and dish depth EST L (no profile/section view found).
- Tail-lamp function zones (indicator vs reverse bands) EST L; rear-fog identification of the centre diffuser lamp
  EST M; outer rear PDC sensors and plate lamps not located.
- Coupe fuel-flap position is transferred from the Volante (EST); the Coupe's C-pillar blade may move it outboard.
- Cross-sections (section 8) are loft guides: anchors measured, intermediate points EST M-L.
- Press-car paint hue cannot be measured under the teal studio light; Ultramarine Black is an inference.
- Superseded skeleton note: the earlier interrupted run left only headings; everything here was re-measured in this run.
