ASTON MARTIN DBS 770 ULTIMATE COUPE: SUPPLEMENT 1 - MECHANICAL PACKAGE AND UNDERBODY
(where the engine, steering rack, transaxle, fuel tank, battery, exhaust, cooling pack, engine-bay hardware and
underbody panels actually sit; targeted follow-up to powertrain.md, chassis.md and official-sources.md. Research
date 2026-10-25.)

Conventions: mm, kg, degrees. Vehicle frame (OEM body grid): origin on the ground plane, on the car's centre plane,
directly below the FRONT axle centreline; +X REARWARD (rear axle x = +2805, nose x ~ -915, tail x ~ +3800),
+Y to the driver's RIGHT, +Z UP; heights at kerb weight / standard ride height. The left-hand-drive car is described.
Tags: [OFF] Aston Martin document; [REV] review / dealer / auction / independent parts catalogue; [MEAS] measured
from an image or derived (arithmetic shown); [EST] engineering estimate (basis given). Confidence H/M/L.
"SL" = DBS Superleggera (2018-2022), "770" = DBS 770 Ultimate (2023). "EPC" = the Aston Store (Nicholas Mee & Co.)
public reproduction of the DBS SL parts catalogue (independent dealer, OEM-style catalogue art), tagged [REV].
Sister-model rule: EPC art is shared with the DB11 V12 (the platform donor). It is used here only for parts the
770 carries over (engine, driveline, fuel, exhaust, cooling, subframes); 770-only changes are listed separately.

How the EPC "phantom car" diagrams were measured (method used throughout, [MEAS L-M]):
- Several EPC diagrams (Driveline, Frame-and-Mounting, Engine-Structure, Engine-Sump, Engine-Exhaust-Manifold-
  and-Turbo, Engine-Air-Cleaner-and-Emission, Battery-Electrical-Wiring, Coupe-Heatshields) show the assembly
  inside the same transparent car, rendered from the same front-left-high camera (1080 x 1080 px). The near side
  of the car is its LEFT side (the nose points to the lower left of the image).
- Two plane homographies were fitted: one for the hub-centre plane (z = 345) from the four hub centres read on the
  Driveline image (far-front/right (215,560), near-front/left (505,790), far-rear/right (675,348) = halfshaft outer
  joint, near-rear/left (968,465) = halfshaft outer joint) with world points x 0 / 2805, y +/-832.5 / +/-822.5
  (tracks 1665/1645), and one for the ground plane (z = 0) from the four tyre bottoms ((215,662) (505,902) (675,422)
  (968,548)). A pixel then defines a viewing ray (its points on the two planes); the ray is intersected with a known
  plane (y = 0 for centreline parts, or an assumed z). Script kept outside the project.
- Sanity check: both ends of the torque tube, taken on the centreline (y = 0), come out at z = 346 and 337, i.e. at
  hub height as expected for a crank-height driveline; the halfshaft inner joints come out at x 2770-2779 (rear
  axle 2805). Reading error ~ +/-10 px = ~ +/-50-80 mm in x and y; z is only constrained by the assumed plane.
  Other diagrams have slightly different framing (offsets up to ~25-40 px); where used, the offset was corrected
  by aligning the wheel ellipses.

======================================================================
## Sources (primary first)
======================================================================
| # | Source | URL | Used for |
|---|---|---|---|
| O1 | [OFF] DBS SL Owner's Guide 20MY, LY73-19A321-AA (Aug 2019), text read by streaming the PDF through pdftotext (no file saved) | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf | p.12.6 jacking warnings; p.12.9 bonnet ("Lift on the rear edges of the bonnet ... held open by two gas struts"); p.12.10 engine-bay figure legend; p.12.13 capacities; p.12.23-12.30 fuse boxes and battery; p.12.39-12.41 technical data |
| O2 | [OFF] SPL-30-1754 "DBS 770 Ultimate Essential Aftersales Launch Information" (28 Apr 2023), NHTSA copy | https://static.nhtsa.gov/odi/tsbs/2023/MC-10236664-0001.pdf | 770 battery (Yuasa 70 Ah L3 AGM) |
| O3 | [OFF] 770 straight-rear press image DBS770Ultimate_05.jpg (1024 x 768; photographer Dominic Fraser, 28 Feb 2023), mirrored by Auto International with the press release | https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/big/DBS770Ultimate_05.jpg | tailpipe count, shape, position |
| O4 | [OFF] DBS 770 Ultimate Specification (PDF on Aston letterhead, 6 Mar 2023), mirrored by Auto International; also "Ground Clearance (ex. Air Dam) 120 mm / (inc. Air Dam) 90 mm", "Approach Angle 9.5 deg", "Departure Angle 13 deg" | https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/DBS%20770%20ULTIMATE%20Specification.pdf | "stainless steel exhaust system with centre exits"; "Fuel Tank 78 litres"; "enhanced front cross member, and thicker rear undertray"; "Carbon Fibre Engine Cover" option; "Exhaust Tailpipes - Dark Finishers" |
| O5 | [OFF] SPL-14-1038 "AGM Battery Care" (Dec 2018; DB11, Vantage, DBS SL): Banner H8 AGM 92 Ah | https://static.nhtsa.gov/odi/tsbs/2018/MC-10154213-9999.pdf | SL battery type (via powertrain.md S9) |
| O6 | [OFF] SB-14-1096 "Jumpstart Nut update" (DB11, Aug 2018) | https://static.nhtsa.gov/odi/tsbs/2018/MC-10145036-9999.pdf | engine-bay fuse box carries the battery feed (via powertrain.md S10) |
| R1 | [REV] RM Sotheby's lot r0064, 2023 DBS 770 Ultimate VOLANTE (blue, yellow wheels, LHD, US car), 88-image gallery | https://rmsothebys.com/auctions/mi26/lots/r0064-2023-aston-martin-dbs-770-ultimate-volante | engine bay with bonnet open: https://cdn.rmsothebys.com/4/2/c/2/f/2/42c2f2f72e43aa62933ff3a0089043ece65350f6.webp (1920 x 1440); rear 3/4: https://cdn.rmsothebys.com/5/5/1/d/4/4/551d442d347fd45f0060455781ae79cb98b2c7e2.webp |
| R2 | [REV] Aston Store EPC diagrams, 1080 x 1080 JPEG, pattern https://www.astonstore.co.uk/wp-content/uploads/2024/06/<Name>.jpg (exceptions noted) | see "Reference images" | all package positions measured with the method above |
| R3 | [REV] Quicksilver "DB11 V12 Race Catalysts" product image (shows the OE-replacement downpipe catalysts: one per bank) | https://www.astonstore.co.uk/wp-content/uploads/2021/08/Aston-Martin-DB11-Race-Catalysts.webp | catalyst layout |
| R4 | [REV] Yuasa YBX9096 (70 Ah, 760 A EN, AGM, L3) technical data via Tayna / Yuasa data sheet | https://www.tayna.co.uk/car-batteries/yuasa/ybx9096/ ; https://butik.msverige.se/bilder/artiklar/pdf/YBX9096.pdf | case 278 x 175 x 190 mm, ~19.5-20.5 kg |
| R5 | [REV] autozine DB11 page: wheelbase +65 mm "primarily by means of pushing the front axle forward ... allows the V12 motor to sit almost entirely behind the front axle" | https://autozine.org/Archive/Aston/new/DB11.html | engine vs front axle |
| R6 | [REV] Wheels (AU), DB11 Geneva 2016: welded aluminium subframes, double wishbones, "EPS system from ZF" | https://www.wheelsmag.com.au/news/events/2016-geneva-motor-show-aston-martin-db11-revealed | rack supplier, subframes (DB11; carry-over to SL/770 [EST H]) |
| P1 | Project files read first: powertrain.md, chassis.md, official-sources.md, identity.md, exterior-front.md, exterior-side-rear.md, interior-cabin.md, interior-cockpit.md | ~/Projects/watches-atelier/research/aston-dbs770/ | baseline values and the contradictions resolved below |

Not reachable this session: the Aston Store HTML catalogue pages now answer HTTP 403 (images still load); the
owner's-guide raster figures (engine-bay figure p.12.10, fuse-box location figures p.12.23/12.27, jacking-point
figure p.12.6) could not be viewed as images without saving files, so only their legends were read.

======================================================================
## 1. AE31 engine height, damper/flexplate x, sump
======================================================================
1.1 Answer (model values)
| Item | Value | Tag / basis |
|---|---|---|
| Crank / driveline axis height | z = 340 (+/-40) | [MEAS L-M] EPC Driveline: torque-tube front and rear flange centres on y = 0 back-project to z 346 and 337; the propshaft inside the tube is coaxial with the crank and the 8HP input, so the crank sits at hub height. Agrees with powertrain.md's 330 within error |
| Engine inclination | ~0 deg (tube ends 9 mm apart in z over 1690 mm = 0.3 deg, within error) | [MEAS L] |
| Torque-tube front face = engine bell-housing face | x = +600 (+/-70) | [MEAS M] Driveline image, front flange ring centre (468,590) -> x 598 |
| Flexplate plane | x ~ +580 | [EST] ~20 mm ahead of the bell face |
| Crank damper front face | x ~ -200 (+/-60) | [EST M] bell face 600 minus engine length ~800 (block: 5 x ~103 bore pitch + 89 bore + 2 x ~35 end walls + 21.5 bank offset = ~695; front timing cover ~45; damper/pulley ~55). Cross-check [MEAS L]: on the EPC Engine-Structure image the front of the plenum shroud back-projects to x ~ -170 at z ~ 710; R1 photo shows the plenum fronts at the line of the under-bonnet brace base (turret tops, x ~ 0) with the cam-cover/timing-cover fronts ahead of it |
| Front of the engine relative to the axle | the V12 sits "almost entirely behind the front axle" [REV R5]; only the timing cover and accessory drive (~200 mm) are ahead of x = 0 | H |
| Engine mounts (2) | x ~ +135, y ~ +/-230, top z ~ 300 | [MEAS L] Frame-and-Mounting image, the two cylindrical mounts on the front subframe ((335,630) and (415,690) at z = 300 -> y +219 / -237); ~cylinder 2/8 position |
| Sump (wet, "Am31 Oil Pan Assembly" + windage tray, 10.8 L incl. filter [OFF O1]) | deep section x -120 ... +430, y +/-190, bottom z 155; rear section x +430 ... +560 stepped up to bottom z ~205 so the subframe rear cross-tube can pass beneath; pan rail (joint to block skirt) z ~300 | [EST M]: ground clearance 120 [OFF O4] + ~15-20 mm undertray and stand-off -> bottom ~150-160; crank 340 - 155 = ~185 mm crank-to-pan-floor; footprint = block bottom (~700 x ~380) |
| Oil cooler and filter module ("Oil Cooler and Filter Assembly", water-to-oil, coolant fed by "Oil Cooler Feed/Return Pipe" of the HT circuit) | on the LEFT side of the sump towards the rear: box ~200 x 120 x 150 at (+430, -260, 250); "Oil Cooler Heatshield" between it and the left downpipe | [MEAS L] EPC Engine-Sump image (module below the rear half of the pan on the near = left side) + [REV R2 part names] |
| Dressed engine envelope | x -200 ... +600; y +/-400 (cam covers/WCACs to +/-410, turbos to +/-420); z 155 (sump) ... 780 (plenum covers) | [EST M] |

1.2 What this changes in the existing estimates
- Keep crank z 330-340 and the sump bottom ~155-160, but the sump must stop at x ~ +560 and start at x ~ -120:
  its front is BEHIND the steering rack (section 2) and its floor is ABOVE the front undertray (section 10).
- The "front cross member at z 180-260, x -150..+100" in chassis.md cannot coexist with a sump at z 155: move the
  subframe front cross member forward of the sump (x -320 ... -220) and keep the two subframe side members
  outboard of the pan (|y| 300-450); give the rear cross tube a notch-free path under the stepped rear of the pan.
  Proposed non-colliding subframe (all [EST L], guided by the EPC Frame-and-Mounting image, which shows a
  rectangular welded ladder whose centre lies ~200 mm behind the front axle line):
| Member | x | y | z | Section |
|---|---|---|---|---|
| Front cross member (770 "enhanced", carries the rack on top) | -320 ... -220 | +/-430 | 120 ... 175 | box ~100 x 55, cast nodes at the ends |
| Side members (L/R), carry the engine mounts and the lower-wishbone rear pivots | -270 ... +600 | +/-300 ... +/-450 (centre +/-380) | 125 ... 290 (rising rearward) | box ~90 x 70 |
| Rear cross tube | +500 ... +560 | +/-400 | 125 ... 185 | tube dia 60 |
| Body mounts (4 studs up) | corners: (-270, +/-450) and (+590, +/-420) | | top z ~300 | |
| Engine mounts | (+135, +/-230) on short brackets from the side members | | 220 ... 300 | hydraulic [EST] |

======================================================================
## 2. Steering rack position
======================================================================
| Item | Value | Tag / basis |
|---|---|---|
| Rack type | rack-and-pinion with axially-parallel electric assist: motor + belt/ball-nut unit on the RIGHT end of the rack housing (LHD), pinion and input shaft on the LEFT end; 3 vertical bolts through the housing into the subframe + 1 bolt/nut near the pinion; tie rods with inner boots and outer ball joints ("Steering Gear Assembly Electric L/R Drive", "Steering Track Rod End") | [REV R2] EPC DBS-Superleggera-Steering-Rack-Assembly (From 2022 MY) image, URL https://www.astonstore.co.uk/wp-content/uploads/2024/07/DBS-Superleggera-Steering-Rack-Assembly.jpg ; ZF supplier [REV R6] |
| Ahead of or behind the axle | AHEAD of the front axle line (front steer) | [MEAS L] + [EST M]: (a) the EPC Coupe-Heatshields "Steering Rack Heatshield" (light-grey ribbed sheet, low at the front of the engine bay) back-projects to x -240 ... -285 on the centreline at z 200-250 after correcting the image framing; (b) the engine and its wet sump occupy x -120 ... +600 at the rack height, so a rear-steer rack would have to pass through the sump; (c) the turbos and their catalysts sit at the FRONT of each bank at x ~0 (section 9), which is why a rack ahead of the axle needs a heat shield |
| Rack centreline | x ~ -230 (+/-90), z ~ 190 (+/-50), y 0 | [EST L] |
| Housing length (between inner joints) | ~700 (inner ball joints at y +/-350); tie rods ~400 to outer joints at (x ~ -150, y +/-760, z ~ 230) | [EST L] from the 1665 track and the EPC proportions (boots occupy ~0.18 of the joint-to-joint span each) |
| EPAS motor | cylinder dia ~110 x ~220 long, parallel to the rack, behind it, at y +200 ... +420 | [MEAS L] EPC image proportions |
| Pinion / intermediate shaft | pinion at y ~ -330, input shaft rising rearward and upward to the column (LHD); RHD: pinion at y ~ +330 and the motor moves to the left end ("L/R Drive" variants) | [REV R2] |
| Steering-rack heat shield | ribbed aluminium sheet ~300 x 200, at x ~ -250 ... -150, z ~ 230-280, between the rack and the turbo downpipes | [MEAS L] |
| Relation to the accessory drive | alternator (front lower right) and A/C compressor (front lower left) sit ABOVE the rack: their bodies at z >= 250, x -210 ... -40 (section 9). With the rack axis at z 190 (housing top ~225) the two do not collide; move the alternator box of powertrain.md from z 300 to z 330 if a tighter clearance check is wanted | [EST M] |
| Relation to the sump | sump front face x -120: ~80 mm behind the rack housing | [EST M] |

======================================================================
## 3. ZF 8HP95 transaxle and torque tube
======================================================================
3.1 Facts
- "Rear mid-mounted eight-speed automatic", "Alloy torque tube", "Carbon fibre prop shaft" [OFF O4]; ZF 8HP95 [OFF O1
  p.12.40 "Touchtronic IV ... ZF 8HP95"]; "limited-slip differential with integrated coolant jacket" [OFF O1];
  transmission oil incl. cooler 9.6 L, rear differential 1.1 L [OFF O1 p.12.13].
- EPC Transmission-Assembly (https://www.astonstore.co.uk/wp-content/uploads/2024/06/Transmission-Assembly.jpg)
  [REV]: a conventional longitudinal 8HP with the torque converter in a bell at the FRONT, a "Flexplate Adaptor"
  (splined hub + flexplate disc with 6 lightening holes) that the propshaft drives, the oil pan and mechatronic
  underneath, and an output at the rear carrying the separate "8HP to Differential Shaft".
- EPC Differential-Assembly (https://www.astonstore.co.uk/wp-content/uploads/2024/06/Differential-Assembly.jpg):
  a separate "FNL DRIVE UNIT" casting (machined aluminium) with a large radially-ribbed round side cover on one side
  (crown-wheel side), an output with a black round cover on the other, a black square "Differential Plastic
  Coolant Cover" underneath (the coolant jacket), and a long breather pipe [REV]. DB11 description: transfer gears
  at the rear of the differential so the crown wheel sits alongside the transmission [REV powertrain.md S18].
- EPC Driveline image: torque tube = cast/extruded aluminium tube with bell-shaped flanges at both ends, 3 black
  rectangular damping/insulation pads along its length; halfshafts with 2 CV joints each [REV].

3.2 Positions and dimensions
| Item | Value | Tag / basis |
|---|---|---|
| Torque tube | front flange face x +600, rear flange face x +2290 -> length ~1690 (flange to flange); axis y 0, z ~340 | [MEAS M] (rear flange ring centre (742,440) -> x 2287, z 337) |
| Torque-tube section | tube OD ~110-120 over the middle ~1300 mm; both ends flare into bells ~380-420 dia over ~180 mm length | [MEAS L] image proportions (flare dia / tube dia ~ 3.4) |
| Carbon propshaft | inside the tube, OD ~70, runs at engine speed, length ~1700 | [EST]; [OFF O4] |
| 8HP95 main case | converter-housing front face x ~ +2290; case length ~800 to the output -> rear end x ~ +3090; axis z ~340; bell OD ~350-380, case width ~330 tapering to ~220 at the rear; height ~400 incl. the ~70 mm oil pan (pan bottom z ~150) | [MEAS L] length/bell-diameter ratio ~2.3 read on the EPC image (foreshortening corrected from the face ellipse 310 x ~240 px); [EST L] absolute size (no published 8HP95 dimensions found) |
| Gearbox vs rear axle | the case straddles the axle line: ~515 mm ahead of x 2805 and ~285 mm behind it | [MEAS L-M] |
| Final-drive unit and halfshaft inner joints | inner CV joints at x ~2775, y +51 / -167 -> diff centre y ~ -58 (offset to the LEFT), joint spacing ~220; FNL unit envelope ~350 (x) x 420 (y) x 300 (z) around (2805, -60, ~290), tucked beside/below the gearbox tail; transfer-gear housing behind the gearbox at x ~3090-3230 | [MEAS L] Driveline image (inner joints (795,400) and (835,415) on the z = 345 plane); layout [EST L] after the DB11 description |
| Halfshafts | from the inner joints to the hubs (y +/-822.5), lengths ~770 R / ~650 L; shaft dia ~35, CV boots black | [MEAS L] |
| Transmission mounts | "Dual Isolated Transmission Mount" (2 large rubber mounts on the front of the rear subframe) at x ~2470, y ~ +/-280, z ~330 | [MEAS L] Frame-and-Mounting image ((705,400), (800,445)) |
| Rear subframe | x ~2280 ... 3070, y +/-480, z 150 ... 400 | [MEAS L] same image |
| Masses | 8HP95 + converter + oil ~100 kg; FNL unit ~35 kg; torque tube + propshaft ~25 kg | [EST L] |

3.3 Relation to the rear seats (rear H-point (2215, +/-290, 380) from interior-cabin.md)
- The rear bell of the torque tube (x 2110-2290, dia ~400, top z ~540) and the front of the gearbox bell (x 2290-
  2450, dia ~370) lie ON THE CENTRELINE between the rear seats, under the raised rear tunnel console. With the
  rear tunnel needing |y| >= ~230 of clearance, the rear seat cushions must start at |y| ~240: a 380-wide cushion
  is then centred at |y| ~430, not 290. Either move the rear H-points to y +/-400 or narrow the inboard cushion
  edge. [EST M]
- The gearbox's rear 2/3 (x 2450-3090) is behind the rear seatbacks, under the fuel tank (section 4) and between
  the rear subframe rails.
- interior-cockpit.md's rear H-point x ~2450-2550 would put the rear seatbacks into the fuel tank (section 4); the
  interior-cabin.md value x ~2215-2300 is the one compatible with the mechanical package. [EST M]

======================================================================
## 4. Fuel tank
======================================================================
4.1 Capacity
| Source | Value |
|---|---|
| 770 spec sheet [OFF O4] | "Fuel Tank 78 litres" (also the DB11 V12 spec value) |
| SL owner's guide p.12.13 [OFF O1] | "Fuel Tank (Max/Usable) 80/75 Litres" |
Resolution: not a real conflict. 78 L is the marketing/nominal figure; 80 L is the brim capacity and 75 L the
usable volume in the technical data. Quote 78 L as the official headline; model ~80 L of internal volume. [OFF H]

4.2 Shape (EPC Fuel-Tank-Assembly, https://www.astonstore.co.uk/wp-content/uploads/2024/06/Fuel-Tank-Assembly.jpg) [REV M]
- One blow-moulded black plastic (HDPE) tank, a long transverse box with rounded edges, vertical ribs on the front
  face, two raised lobes on the top separated by a central dip, and a central underside tunnel (saddle): a
  "Fuel Tank Remote Jet Pump" transfers fuel from the second lobe to the main pump, which only makes sense for a
  two-sump saddle tank.
- Top openings: main pump/sender module under a round flange with lock ring and "Fuel Tank Cover Plate" + gasket
  (one lobe); sender/jet-pump access in the other; 770: "770 Ultimate Fuel Pump and Carrier" PY73-9351-AA
  (higher-flow pump for 770 PS [EST]) [REV official-sources.md 9.1].
- Mounting: 2 steel "Fuel Tank Support Strap" L/R passing under the tank front-to-rear near each end, 2 upper +
  2 lower "Packer" L/R (grey-green foam blocks) at the two ends, front and rear rubber isolating strips, a clamp
  plate. Fuel filter assembly and PRV are separate items.
- EPC Fuel-Distribution image: the feed and vapour lines leave the tank's front-left lower corner and run forward
  along the underfloor as a bundle of three lines to the engine, where they split into the two fuel rails.
- Filler: "Fuel Filler Pipe Assembly" ~700 mm long, bent, from a filler cup with capless neck down and forward to a
  rubber hose at the tank inlet (EPC Fuel-Filler image); flap at the REAR RIGHT of the car [OFF O1 p.3].

4.3 Location - answer
- NOT under the rear seat cushions and NOT in the boot: the tank is a transverse saddle tank BEHIND the rear
  seatbacks, AHEAD of the rear axle line, straddling the 8HP95 case, between the rear wheel arches; its top lies
  under the parcel shelf. [EST M] Evidence:
  (a) the gearbox occupies x 2290-3090 on the centreline at z 150-540 (section 3), which explains the saddle;
  (b) EPC Coupe-Rear-Sound-Insulation shows the large "Interior Rear Bulkhead NVH" mat (vertical, full cabin
      width, with an inverted-U notch at its bottom centre for the tunnel) behind the rear seats and a horizontal
      mat lying above/behind its top edge, which matches "Upper Fuel Tank NVH" on a tank behind the bulkhead [REV L
      - mats are not labelled on the art];
  (c) the ~700 mm filler pipe from a rear-right flap reaches a tank top just ahead of the rear axle;
  (d) the battery occupies the low right-rear floor area ahead of the right rear wheel arch (section 5), so the
      tank cannot extend down to the floor there.
- Model (all [EST L]):
| Feature | Value |
|---|---|
| Overall box | x +2500 ... +2790 (290 deep), y -520 ... +450 (970 wide; right end shortened to clear the battery), z +330 ... +700 |
| Saddle tunnel underneath | centred y 0, 440 wide (y +/-220), from z 330 up to z 580 (clears the gearbox case top ~540 and the transfer housing) |
| Lobes | left lobe y -520 ... -220, right lobe y +220 ... +450, bottoms at z 330 (left) / 380 (right) |
| Top surface | two raised pads (pump flange dia ~150 on the left lobe, sender cover dia ~120 on the right lobe) and a central dip ~40 deep |
| Volume check | gross 970 x 290 x 370 = 104 L, minus saddle 440 x 290 x 250 = 32 L -> 72 L; plus the lobes' extra depth at the left (+~6 L) and rounded-edge losses (-~5 L) -> ~75-80 L, consistent with 80/75 L |
| Clearances | rear seatback rear face (H-point 2215, 25-28 deg back angle) reaches x ~2490 at z 650: tank front face at 2500 clears it; rear damper top mounts at |y| >= 600 outboard of the tank ends; boot floor (z ~620 at x > 2850, interior-cabin.md) behind it |
- Wrong / superseded: powertrain.md "(+2350, 0, 650); 400 x 900 x 250" (its x-range 2150-2550 runs through the rear
  backrests); official-sources.md "ahead of the rear axle" is correct but incomplete; identity.md "between the rear
  seats and the rear axle, ahead of the transaxle" is wrong only in "ahead of the transaxle" (it sits ON the
  transaxle).

======================================================================
## 5. 12 V battery
======================================================================
| Item | DBS Superleggera | DBS 770 Ultimate | Tag |
|---|---|---|---|
| Type | Banner 92 Ah AGM (H8 case; "Banner H8 AGM 12 V 92 Ah 850 A EN" in SPL-14-1038) | "Yuasa 70Ah L3 Absorbent Glass Mat (AGM)", 12 V, 70 Ah, reserve capacity 120 min, CCA 450 (DIN) / 760 (EN) | SL [OFF O1 p.12.30, O5] H; 770 [OFF O2] H (listed by Aston under "New Features Introduced for DBS 770 Ultimate") |
| Case | EN H8/L5: 353 x 175 x 190 mm, ~26 kg | EN L3: 278 x 175 x 190 mm, ~19.5-20.5 kg (Yuasa YBX9096 matches every published figure; the SPL does not name the part number) | sizes [REV R4] H; model attribution [EST M] |
| Clamp | "Battery Clamp" (Car-Battey group) | "770 Ultimate Battery Clamp" PY73-10A668-BA - a new clamp for the 75 mm shorter case | [REV official-sources.md 9.1] H |
| Location | "To access the vehicle battery remove the trim panel, located in the right rear environment" | same place (only the clamp changes) | [OFF O1] H; carry-over [EST H] |

Where exactly (model values, [MEAS L]):
- EPC Battery-Electrical-Wiring (phantom car): the main battery cable ("Battery Cable Assembly plus to PSS", "Engine
  Bay Battery Cable") runs from the engine-bay power distribution at the front right, along the floor on the right
  of the tunnel (back-projects to y ~ +360 ... +450 at z 150-200), to red battery terminals at about x 2500-2590,
  y +410 ... +480, z 200-250, with the cable bundle continuing outboard to y ~ +620-700 (quarter-panel side).
- So the battery stands on the floor of the RIGHT REAR passenger area, behind the right rear seat's side trim,
  just ahead of / inboard of the right rear wheel arch. It is NOT in the boot.
- Model: box 278 (x) x 175 (y) x 190 (z), long axis along x, centre (+2540, +540, 215) (floor at z ~120 in a
  recess), terminals on top (+ red cap to the front, - black), vent elbow + 390 mm vent tube to the outside, an
  "Intelligent Battery Monitor System" sensor on the negative terminal, steel clamp across the top; trim panel
  (leather/Alcantara quarter trim) covers it. SL: same position, case 353 long, centre (+2500, +540, 215).
- Battery conditioner socket ("Trickle Charger Socket Assembly", magnetic disc) is in the boot, reachable with the
  deck lid open [OFF O1]; the jump-start positive is in the engine bay main fuse bank (section 9) [OFF O6].
- Wrong / superseded: powertrain.md (Banner 92 Ah for the 770; boot location (+3300, +500, 350)).

======================================================================
## 6. Exhaust tailpipes (770 rear)
======================================================================
6.1 Measurement on the official straight-rear image O3 (1024 x 768) [MEAS M]
- Body silhouette: x_px 235 ... 784 at the haunch (549 px = 1968 mm -> 3.585 mm/px at the haunch plane). The tail
  face is ~0.75 m nearer the camera than the haunch, so its scale is ~3.3-3.4 mm/px (camera distance 8-15 m).
- Four bright tip rims, two per side, at the OUTER ends of the black lower rear aperture, level with the top of
  the diffuser, well outboard of the number plate:
| Tip | Centre (px) | Rim extent (px) | Offset from centre line (px) | y (mm) at 3.3-3.4 mm/px |
|---|---|---|---|---|
| Left outer | (289.5, 526) | 25 w x 25 h | 219.5 | -725 ... -746 |
| Left inner | (324.5, 527) | 29 w x 25 h | 184.5 | -609 ... -627 |
| Right inner | (700.5, 529) | 27 w x 25 h | 191.5 | +632 ... +651 |
| Right outer | (733.5, 527) | 27 w x 26 h | 224.5 | +741 ... +763 |
  Means: inner |y| ~630, outer |y| ~745; pair spacing ~120. Rim outer size ~26.5 x 25 px = ~88-90 x 83-85 mm.
- Height: tip centres sit 129 px below the lit LED line of the tail lamps (row ~398); at 3.3-3.4 mm/px that is
  425-439 mm below the LED line (z ~840-850 on the SL drawing) -> tip centre z ~405-425.
- Shape: circular rims (width/height 1.0-1.16; the extra width is perspective on the angled bumper face). The RM
  rear-3/4 photo of a 770 Volante (R1) shows the same two-per-side layout at the outer ends of the aperture, with
  perforated mesh panels between the tips and the number-plate recess; finishers dark (standard "Dark Finishers").
6.2 Answer
- 770 = SL layout: 4 ROUND tips, OD ~90 (model 92, the SL drawing value), two per side at the OUTER ends of the
  lower aperture; centres y +/-646 and +/-768, z 416, tip faces at x ~ +3770 (SL dimension-drawing values from
  exterior-side-rear.md, now confirmed on the 770 within the +/-20 mm measurement error). [MEAS M]
- "centre exits" in the 770 spec sheet [OFF O4] does NOT mean central tips: the photo shows no tips inboard of
  |y| ~600. Read it as "exiting through the rear centre section (lower valance/diffuser) rather than the sides";
  the tips did not move inboard. [MEAS H for the layout; interpretation of the phrase EST]
- EPC parts per side (Coupe-Rear-Bumper and Exhaust-Pipe-and-Shield groups) [REV]: one "Outer Tail Pipe" (exhaust
  system part, stainless or titanium, a twin-outlet end piece from the silencer) and one "Inboard Tailpipe
  Finisher" (bumper-mounted twin trim, variants "with Mesh", "no Mesh", "Bright"); in the rear-bumper art each
  finisher appears as two joined short cylinders. So 2 + 2 parts make the 4 visible tips.
- Wrong: powertrain.md "oval ~110 x 75, pair centres y +/-(380-500), z 280-320"; identity.md part list "four centre
  tailpipes in the diffuser".

======================================================================
## 7. Exhaust routing under the car
======================================================================
7.1 Facts
| Item | Value | Tag |
|---|---|---|
| Catalysts | 2 catalytic converters, one per bank, with 4 oxygen sensors (2 per bank) | [OFF O1 p.12.39] H |
| Catalyst position | close-coupled at each turbine outlet ("Exhaust Manifold Catalyst" belongs to the Manifold & Turbo group); each is a short downpipe: flared V-band inlet ~130 dia at the turbine, can ~125 dia x ~200, braided flex section, 3-bolt triangular outlet flange | [REV R2 part grouping; REV R3 photo of the OE-replacement units, which come as exactly two downpipe cats] H |
| "4 bricks" | the aftermarket description "600 cell primary and 400 cell secondary" (powertrain.md S25) describes two substrates inside each of the 2 cans; "2 converters" (guide) and "4 bricks" can both be true. Model 2 cans | [REV L] |
| Pipework | stainless steel ("Muffler Quad Ss", "Exhaust Centre"); titanium option ("Muffler Ti", "Exhaust Centre Ti", "Titanium Outer Tail Pipe") | [OFF O4; REV R2] H |
| Cross pipes | "fully catalysed stainless-steel exhaust system with cross pipes" (SL/DB11 spec) | [OFF, via powertrain.md S3/S5] |
| Active valves | 2 "Exhaust Actuator" units, one at each end of the rear silencer (EPC art); one fuse "Exhaust Flaps" 15 A (Left Powerhold box F8); owner's guide: "exhaust bypass valves" open at lower engine speed in Sport+ | [OFF O1 p.12.25 and Sport mode text; REV R2 art] H for count 2 (M) |
| Silencers | ONE transverse rear box ("Muffler Quad Ss") behind the rear axle under the boot floor, with a large pressed heat shield on top; plus two parallel straight-through centre sections ("Exhaust Centre") under the tunnel | [REV R2] M |
| Heat shields | "Heat Shield Underbody" (long brass-coloured trough over both front/centre pipes, Y-shaped at its front end), "Heat Shield Mfloor" (mid floor), rear-box top shield, "Bracket Heat Shield"; rear bumper "L/R Rear Bumper Heatshield" (silver plates near the tips) and "Shield Rear Bumper Opg" | [REV R2] |

7.2 Route (DB11-V12-Exhaust-Pipe-and-Shield art, https://www.astonstore.co.uk/wp-content/uploads/2024/03/DB11-V12-Exhaust-Pipe-and-Shield-Parts.jpg,
and the identical Exhaust-Pipe-and-Shield.jpg in /2024/06/) [REV M for topology, EST L for coordinates]
| Segment | From -> to (x, y, z) | Pipe | Notes |
|---|---|---|---|
| Turbine outlet + catalyst (L/R) | (+20, +/-330, 400) -> (+420, +/-260, 210) | can 125, flare 130 | drops down and rearward beside the sump; oxygen sensors before and after the can |
| Front intermediate pipes "Front Inter Exhaust" (L/R) | 3-bolt flange (+420, +/-260, 210) -> converge to (+900, +/-55, 190) | 70-76 OD, gentle S-bends | pass under the bell-housing/torque-tube front flange |
| Centre section "Exhaust Centre" (2 parallel tubes) | (+900 ... +2000, y +/-55, z 190) | ~90 OD straight-through resonator tubes | under the tunnel, below the torque tube (tube bottom z ~280); balance/cross connection near the rear end of this section at x ~1900-2000 |
| Rear intermediate pipes (L/R) | (+2000, +/-55, 190) -> diverge round the gearbox and FNL unit -> (+3150, +/-260, 330) | 70-76 OD | left pipe rises past the left of the gearbox, right pipe past the right; clamps with spring-loaded joints |
| Rear silencer "Muffler Quad SS" | box x +3170 ... +3470, y -320 ... +320, z 240 ... 450 (~640 x 300 x 210), rounded corners, stamped ribs | stainless | 2 inlets at the front corners; 2 valve actuators at the ends; top heat shield ~750 x 380 |
| Outlets | from each box end, one twin "Outer Tail Pipe" to the tips at (+3770, +/-646 / +/-768, 416) | ~76 OD | through the inboard finisher in the bumper aperture |
- Mountings: rubber hangers (red in the art) - 2 at the centre section, 4 around the rear box; "L/R Rear Muffler
  Bracket", "L/R Exhaust Mounting Bracket".

======================================================================
## 8. Front cooling pack
======================================================================
8.1 Inventory (EPC Engine-High-Temperature-System, Engine-Low-Temperature-System, Transmission-Cooling,
Engine-Cooling-Fan, Coupe-Grille-Opening-Panel, Coupe-Front-End-Module) [REV M] + owner's guide [OFF]
| Item | Count | What it is | Tag |
|---|---|---|---|
| Main HT (engine) radiator | 1 | aluminium core with black plastic side tanks, behind the grille, steeply inclined (top rearward), sealed to the grille duct with foam "L/R Radiator Seal" strips; FROSTOX HT12, system 29.7 L incl. transmission cooling; pressure cap 180 kPa on the expansion tank | [REV R2; OFF O1] |
| LT radiator (charge-air circuit) | 1 | "Low Temperature System Radiator Assembly", same footprint and angle as the HT radiator in the art, stacked in front of it in the pack ("Radiator Pack 400mm Rubber Seal") | [REV R2] position in the stack [EST M] |
| Auxiliary radiators | 2 (L/R) | small, near-square cores ("L/R Auxiliary Radiator", LT circuit hoses "Auxilary Hx Outlet") in the front corners, fed by "L/R Auxiliary Radiator Duct" from the outboard grille/lower-intake area | [REV R2] |
| A/C condenser | 1 | in front of the radiators ("AC Condenser Rubber Seal" in the LT group; "Air Conditioning Condenser Assembly") | [REV R2] |
| Transmission radiator | 1 | "front mounted transmission radiator with transmission mounted heat exchanger and pump" [OFF O1 p.12.40]: a slim, long horizontal core low at the front (EPC Transmission-Cooling, also drawn in the HT art), coolant piped ~3 m to a water-to-oil heat exchanger + electric pump on the gearbox | [OFF O1; REV R2] |
| Engine oil cooler | 1 | NOT an air cooler at the front: a water-to-oil cooler in the "Oil Cooler and Filter Assembly" on the sump (section 1), fed by the HT "Oil Cooler Feed/Return Pipe" | [REV R2] H. kfz-tech's "oil cooler behind a lower front opening" (powertrain.md S26) is most likely the transmission radiator or an auxiliary radiator |
| Cooling fan | 1 | single large fan (~11 swept blades, dia ~460-480) with a brushless motor and integral finned controller, in a black rectangular shroud with 4 rubber pressure-relief flap vents in each side panel (8 total); one 100 A fuse "Cooling Fan" (Engine Primary box F2) and a "Central Fan Module" circuit | [REV R2 Engine-Cooling-Fan art; OFF O1 p.12.24] H for count |
| Electric pumps | 2 LT pumps ("E-Pump", fuses "Coolant Water pump A" and "Coolant water pump Bank B", 20 A each) + 1 transmission-cooling pump; mechanical water pump on the engine front (belt) | [OFF O1; REV R2] |
| 770 change | new splitter with two outboard vents + clamshell horseshoe vent "to increase airflow through the engine radiators" | [OFF O4 / press release] |

8.2 Layout for the model (all [EST L] unless marked; the EPC art is isolated, not in the phantom car)
| Part | Centre (x, y, z) | Size | Orientation / notes |
|---|---|---|---|
| Grille opening (reference) | x -900 ... -800, y +/-585, z 228-592 | 1170 x 364 | from exterior-front.md [MEAS M] |
| Grille duct / "Grille Opening Panel" | x -830 ... -700 | funnel from 1170 x 364 to ~760 x 470 | black plastic, foam-sealed |
| A/C condenser | (-735, 0, 380) | 740 x 450 x 16 | inclined 35 deg from vertical, top rearward |
| LT radiator | (-705, 0, 385) | 720 x 450 x 26 | same incline, 25 mm behind the condenser |
| HT main radiator | (-670, 0, 390) | 720 x 470 x 36 core + black end tanks 40 wide each side | same incline; filler-less (cap on the expansion tank) |
| Fan shroud + fan | (-590, 0, 400) | shroud 640 x 540 x 90; fan dia 470, hub dia 150 | parallel to the radiator; fan axis inclined 35 deg (down-forward) |
| Upper radiator support (black plastic, with grey-green foam blocks) | (-640, 0, 600) | 1100 x 120 x 60 | carries the bonnet latch strikers |
| Lower radiator support beam (steel) + 2 diagonal braces to the body | (-780, 0, 180); braces to (-350, +/-650, 250) | 900 x 60 x 40 | |
| Auxiliary radiators L/R | (-640, +/-690, 330) | 300 x 300 x 40 | near-vertical, angled ~30 deg outboard-rearward, ahead of each front wheel; ducts from the outboard lower intakes (|y| 564-877, z 176-428) |
| Transmission radiator | (-760, 0, 200) | 620 x 110 x 30 | horizontal-ish, low, behind the lower grille, above the splitter (splitter underside z ~150 at x -800) |
| Air exit | up through the bonnet horseshoe vent and the two vent legs over the wheels; down through the front undertray slot (section 10) | | |
- Clearance check: rack (x -230) and subframe front cross member (x -320 ... -220) stay behind the lower edge of the
  inclined pack (~x -800 at z 180 to -560 at z 600). Airboxes (section 9) sit above-behind the aux radiators.

======================================================================
## 9. Engine-bay component map
======================================================================
Evidence: R1 photo (770 Volante, LHD, bonnet open, seen from the windscreen), EPC phantom diagrams measured as
described at the top, owner's-guide fuse lists [OFF O1]. Engine-bay contents are identical for Coupe and Volante.
| Item | Position (x, y, z) | Size | Tag / basis |
|---|---|---|---|
| Airboxes L/R ("L/R Airbox Assembly", MAF on each clean-air duct) | centre (-520, +/-290, 560); extent x -745 ... -315, |y| 120 ... 460, z 450 ... 660 | ~430 x 340 x 210 each | [MEAS L] Engine-Air-Cleaner phantom (centres back-project to (-515, +266) and (-528, -281) at z 560); R1: two large black boxes filling the front corners of the bay with a black cover between them |
| Clean-air ducts to the turbos | black ribbed hoses ~80 ID dropping from the rear-outboard corner of each airbox to the compressor inlet | | [MEAS M] R1 |
| Turbochargers (L/R, twin-scroll, MHI) | (0, +/-330, 420) - at the FRONT end of each bank, low and outboard | ~260 x 200 x 190 | [MEAS L] Manifold-and-Turbo phantom (far turbo at y +330 -> x -15, z 421; near turbo at y -330 -> x -6, z 459). CORRECTS powertrain.md (+350 ... +600) |
| Exhaust manifolds L/R | x -110 ... +460, y +/-250, z 460-550, on the outside of each head, feeding forward to the turbo | | [MEAS L] same image |
| Charge-air coolers (WCAC) L/R | (+200, +/-340, 620) | ~520 x 110 x 160 | [MEAS L] Air-Cleaner phantom; R1 black boxes outboard of the plenums |
| Secondary-air pumps L/R | (-600, +/-600, 360) - low in the front corners below/behind the airboxes, ahead of the wheel arches | dia ~110 x 160 | [EST L] EPC Engine-Secondary-Air-System shows two pumps at the far ends of long hoses (~1 m) that run back to two control valves near the bulkhead; fuses "Secondary Air Pump A" (right box D) and "B" (left box E) [OFF O1] -> one per side |
| Secondary-air control valves + vacuum tank | valves (+560, +/-260, 600) at the rear of each head; vacuum tank (black can dia ~90 x 200) on a bracket at (+800, +300, 560) | | [EST L] |
| Brake booster + master cylinder (LHD) | booster axis along x at (+860, -480, 620), dia ~250, depth ~170; master cylinder ahead of it to x ~+700; white reservoir with yellow-labelled cap on top at (+720, -470, 760) | | [MEAS M] R1 (reservoir at the left rear corner of the bay, by the scuttle); owner's guide: "Brake fluid reservoir ... changes sides for left and right hand drive" [OFF O1]; "Basotec Brake Booster Heatshield" [REV] |
| Electric vacuum pump | (+600, -560, 380), cast pump ~180 x 120 x 120 on a rubber-mounted bracket, hose to the booster | | [EST L]; fuse "Vacuum Pump" 40 A + "Vacuum Pump Monitor" in the LEFT engine fuse box E [OFF O1] -> left side |
| ABS/ESP modulator | (+700, +520, 480), aluminium valve block ~150 x 130 x 110 + motor dia 80 + black ECU cover, on a 3-point bracket | | [EST L]; "ABS Module" fuses in the RIGHT engine fuse box D and right powerhold [OFF O1] -> right side; EPC Electronic-Brake-Control-1 shape [REV] |
| Coolant expansion ("supply") tank | (+200, -560, 760): black tank with black screw cap carrying a red/yellow warning label, at the LEFT rear of the bay beside the left turret top | ~200 x 120 x 180 | [MEAS M] R1; owner's guide [3] "Engine coolant reservoir" [OFF O1]; cap 180 kPa [REV R2]. CORRECTS powertrain.md ("translucent white tank, front-right" - that DB11 photo is of a RHD car, so its white tank is the brake-fluid reservoir) |
| Oil filler cap | round black cap at the front of the engine, right of centre, ~(-160, +150, 700) | dia ~60 | [MEAS L] R1; owner's guide [1] [OFF O1]; "Oil Filler Cap" is in the EPC Engine-Cover (front cover) group [REV] |
| Oil dipstick | yes ("Oil Dipstick Tube", Engine-Sump group); handle at ~(-100, -200, 650) | | [OFF O1 [2]]; position [EST L] |
| Washer reservoir (3.5 L) | white tank ~200 x 130 x 260 at (-700, +660, 330) in the right front corner behind the bumper; black filler neck rising to a cap at the bay edge (-560, +620, 640); pump at its base | | capacity [OFF O1]; shape [REV R2 Coupe-Windscreen-Washer]; position [EST L] |
| Engine primary fuse box (A) + jump-start post | right rear of the bay, ahead of the right scuttle: black ribbed box ~260 x 120 x 90 with a red-capped positive post, at (+640, +620, 740); a second black box with a white "CAUTION" label at (+460, +560, 760) | | [MEAS M] R1; jump-start + at this fuse bank [OFF O1/O6] |
| Left/right engine fuse boxes (E/D) and powerhold boxes (F/C) | one pair per side on "L/R Upper/Lower Engine Bay Fusebox Bracket": (+550, +/-600, 650) | ~180 x 120 x 80 | [OFF O1 names; REV R2 brackets]; positions [EST L] |
| ECMs (2) | "L/R ECU Bracket": one per side, in the scuttle plenum under the cowl, (+900, +/-480, 700) | ~200 x 160 x 50 each | two ECMs [OFF powertrain.md S11]; position [EST L] |
| CPC module | in the cabin (shares a bracket with the Cat-5 tracker) | | [REV R2] position [EST L] |
| Under-bonnet brace | see section 11 | | |
| Scuttle | black plastic panel with two trapezoidal mesh grilles (L/R), x ~+880 ... +950, z ~780 | | [MEAS M] R1 |
RHD: brake booster, master cylinder, reservoir and the steering pinion move to the right; fuse boxes and the
jump post stay on the right [OFF O1, O6].

======================================================================
## 10. Underbody panels
======================================================================
10.1 Panel set (EPC Coupe-Front-Undertrays, Coupe-Mid-Undertrays, Coupe-Rear-Undertrays, Coupe-Rear-Bumper) [REV M]
| Panel | Material / look | Shape (from the art) | Position for the model [EST L unless marked] |
|---|---|---|---|
| Front undertray | black moulded plastic/composite, many fasteners | large plate whose leading edge follows the curved bumper plan (full width), with a raised rim and a central rectangular slot (~420 x 90) carrying a silver aluminium duct insert | x -860 ... -340, y +/-800 (narrowing to +/-620 at the rear corners ahead of the wheels), z 135-150 (splitter underside z 152 at x -844 to 132 at x -400, exterior-front.md [MEAS M]) |
| Front undertray airdam | black flexible strip with a grey wear edge | narrow curved lip along the undertray's leading edge | x -880 ... -840, full width, lowest point z ~90 at the centre ("Ground Clearance (inc. Air Dam) 90 mm" [OFF O4]) |
| Venturi vanes L/R | black plastic | curved strakes ~520 long x ~60 tall, sweeping from inboard-front to outboard-rear | x -600 ... -230, from |y| 450 to |y| 760, hanging 40-60 below the undertray |
| Front mid undertray | bare aluminium sheet (~2 mm) with stamped stiffening beads, a raised square bead frame and 9-10 domed fastener bosses | near-square main plate with a narrower tapered tail at the rear | x -340 ... +700 (tail to +900), y +/-450 (tail +/-200), z ~130; under the sump and subframe |
| Volante front mid undertray | different part | | Volante only |
| Rear mid undertray | aluminium sheet with two oblong stamped openings (~200 x 60, NACA-like vents) and one long bent-up side flange | rectangle with notched corners | under the tunnel behind the gearbox front: x +1900 ... +2600, y +/-300, z ~135 [EST L] |
| Rear undertray ("thicker rear sheer panel undertray" on the 770) | bare aluminium plate (SL ~3 mm, 770 thicker, ~4-5 mm [EST L]), bolted at 6 points through slotted bosses, 4 oval access holes (drain plugs) on one side, angled flanges along both long edges | trapezoid | under the rear subframe and the gearbox/FNL unit: x +2600 ... +3170, y +/-480, z ~150; closes the subframe box in plan (shear panel) |
| Shield rear bumper opening | small pressed heat shield | | over the bumper aperture next to the rear silencer, x ~3450-3600 |
| Rear diffuser (770: deeper, carbon) | carbon fibre, gloss | channels + fins, side fences | from x ~3170 (silencer front) to the tail; see exterior-side-rear.md section 11 |
10.2 Floor shape seen from below [EST M]
- The cabin floor is the bonded-aluminium floor pan itself (flat, ~z 125-140) between the extruded sills; the tunnel
  (torque tube at z 340, exhaust centre pipes at z ~190) is open at its bottom between x ~900 and ~1900 except for
  the long underbody heat shield, then closed by the rear mid undertray and the rear undertray. Net effect from
  below: an almost flat underside from the airdam to the diffuser, interrupted by a ~350-wide recessed tunnel
  strip (depth ~50) with the two exhaust pipes and their brass-coloured heat shield visible, the two halfshafts
  and the rear silencer showing ahead of the diffuser. "Flat underbody" is the published description.
- 770 thicker rear undertray: same outline as the SL, x +2600 ... +3170 [EST L]; only the thickness changes [OFF O4].
10.3 Ground-line checks (resolves the nose/tail/diffuser height conflicts, see "Resolved contradictions")
- Approach 9.5 deg [OFF O4] from the front contact patch: z = 915 x tan 9.5 = 153 at the nose (x -915) -> the splitter lip
  is the lowest point at the nose, ~150-155. [MEAS H]
- Departure 13 deg [OFF O4, same on the SL] from the rear contact patch: z = 995 x tan 13 = 230 at the tail (x 3800) -> the lowest
  points of the tail (diffuser fences/fin bottoms) at ~225-235. The diffuser's top/trailing edge (the channel
  roof) is a different feature at z ~337-346 (SL measured, exterior-side-rear.md). [MEAS M]

======================================================================
## 11. 770 engine bay with the bonnet open
======================================================================
Photo R1 (1920 x 1440), 2023 DBS 770 Ultimate Volante, LHD, taken from the windscreen looking forward, bonnet raised.
| Feature | What the photo shows | Tag |
|---|---|---|
| Bonnet | front-hinged carbon clamshell raised at its REAR edge, two gas struts at the front corners of the bay; underside is exposed 2x2-twill carbon with black inner frame and bolted inner panels; the two horseshoe-vent legs show as large openings in the underside over the wheel arches | [REV H]; owner's guide "Lift on the rear edges of the bonnet ... held open by two gas struts" [OFF O1 p.12.9] |
| Cross brace | ONE-PIECE TRIANGLE (A seen from above), matt BLACK: a straight transverse bar between the two suspension turret tops (each end a flat pad with 3 bolts and a large round access hole over the damper top nut; turret tops are bare cast aluminium) and two legs running rearward and inward to an apex bolted on the scuttle centre just ahead of the cowl panel. Channel/I section ~60 wide x ~30 deep with raised edge flanges | [REV H] |
| Brace coordinates | base bar x ~ +30, y +/-600, z ~800; apex (+870, 0, 780); bar section 60 x 30 | [MEAS L] perspective reading + powertrain.md |
| Plenums | two long plenum covers in light silver-grey with a fine sand-cast texture (satin), rounded front ends, recessed where the brace legs pass | [REV H] |
| Front shroud lettering | black textured shroud across the front of the plenums with raised silver characters, read from the nose: "V12" (large) / "5.2" (large) / "TWIN TURBO" (small) | [REV H] |
| Centre strip | black strip between the plenums carrying 2 rows x 6 small black rectangular pads (~25 x 10) along its edges, a brushed-aluminium builder's plaque mid-length (~75 x 40, "HAND BUILT IN GREAT BRITAIN" + builder's signature line) and below it the Aston Martin wings outline | [REV H] |
| Optional carbon engine cover | the 770 spec lists "Carbon Fibre Engine Cover" as an option/accessory [OFF O4]; not fitted on R1; no photo of it found. Model it as a 2x2-twill gloss carbon replacement of the centre strip + front shroud, same outline [EST L] | |
| Other items visible | black airboxes in both front corners with a black cover between; ribbed black compressor-inlet hoses dropping at the front-outer corners; WCAC boxes outboard of the plenums; coolant expansion tank (black, red/yellow label) left rear; brake-fluid reservoir (white, yellow cap) left rear by the scuttle; fuse/jump box with red post right rear; black scuttle panel with two trapezoidal mesh grilles; black engine-bay side liners | [REV H] |
| Coupe vs Volante | engine bay hardware is the same; the Volante adds body stiffening under the front (not visible here) | [EST M] |
Brace colour on the Coupe: the only 770 photograph is of a Volante; the SL Volante spec lists "Black underbonnet
cross brace" and the DB11 Coupe brace is silver-grey. Model the 770 Coupe brace BLACK [EST M].

======================================================================
## Build recipe (package summary, all positions vehicle frame; supersedes powertrain.md 5.2 rows where they differ)
======================================================================
| Part | Primitive | Size (L x W x H) | Centre (x, y, z) | Colour (sRGB) / finish |
|---|---|---|---|---|
| Crank axis / damper | cylinder along x | damper dia 200 x 50 | (-175, 0, 340) | black rubber ring, steel hub |
| Front timing cover | plate | 60 x 520 x 380 | (-120, 0, 470) | cast aluminium #9FA2A3 |
| Sump deep section | rounded box | 550 x 380 x 145 | (+155, 0, 228) | cast aluminium #8F918F |
| Sump rear step | rounded box | 130 x 380 x 95 | (+495, 0, 253) | same |
| Oil cooler/filter module | box | 200 x 120 x 150 | (+430, -260, 250) | aluminium + black filter can |
| Alternator | cylinder along x | dia 150 x 170 | (-120, +230, 330) | aluminium #B5B5B5 |
| A/C compressor | cylinder along x | dia 130 x 200 | (-110, -230, 320) | aluminium/black |
| Steering rack housing | cylinder along y | dia 60 x 700 | (-230, 0, 190) | cast aluminium #B0B2B4, black boots |
| EPAS motor | cylinder along y | dia 110 x 220 | (-170, +310, 200) | black + silver |
| Rack heat shield | ribbed plate | 300 x 200 x 2 | (-200, 0, 255) | aluminium |
| Front subframe | see 1.2 | | | cast/welded aluminium #A7A9AC |
| Turbo (L/R) | 2 snails + core | 260 x 200 x 190 | (0, +/-330, 420) | compressor aluminium; turbine heat-darkened #4A4440 |
| Catalyst downpipe (L/R) | flared cone + can + flex | can dia 125 x 200 | (+220, +/-300, 300), axis down-rearward 40 deg | stainless, heat-tinted |
| Torque tube | cylinder + 2 bells | tube dia 115 x 1330; bells dia 400 x 180 | axis (600 ... 2290, 0, 340) | aluminium #9B9D9F, 3 black pads |
| 8HP95 case | tapered cylinder + pan | 800 long, dia 370 -> 220, pan 450 x 280 x 70 | axis (2290 ... 3090, 0, 340) | cast aluminium #A3A5A4, steel pan #5A5C5E |
| FNL drive unit | box + ribbed disc | 350 x 420 x 300 | (2805, -60, 290) | machined aluminium #C2C4C5, black covers |
| Transfer housing | box | 140 x 260 x 280 | (3160, -30, 320) | cast aluminium |
| Fuel tank | saddle box | 290 x 970 x 370 | (2645, -35, 515), saddle 440 x 250 under | black HDPE #1A1A1A |
| Battery (770) | box | 278 x 175 x 190 | (2540, +540, 215) | grey/black case, red + cap |
| Exhaust centre pipes (2) | cylinders along x | dia 90 x 1100 | (1450, +/-55, 190) | stainless #8E8F8C under a brass-tone heat shield #B8A47A |
| Rear silencer | rounded box | 300 x 640 x 210 | (3320, 0, 345) | stainless #8E8F8C, shield #B8A47A |
| Tailpipe tips (4) | tubes along x | OD 92, ~120 visible | (3770, +/-646 / +/-768, 416) | dark finisher #2B2B2D (std), bright Ti option |
| Main radiator pack | slabs | 720 x 470 x ~110 total | (-690, 0, 390), 35 deg incline | aluminium cores #9EA3A6, black tanks |
| Fan + shroud | disc in frame | 640 x 540 x 90 | (-590, 0, 400) | black PP #151515 |
| Aux radiators (2) | slabs | 300 x 300 x 40 | (-640, +/-690, 330) | aluminium |
| Transmission radiator | slab | 620 x 110 x 30 | (-760, 0, 200) | aluminium |
| Airboxes (2) | rounded boxes | 430 x 340 x 210 | (-520, +/-290, 560) | black textured #1C1C1C |
| WCACs (2) | boxes | 520 x 110 x 160 | (+200, +/-340, 620) | black |
| Brake booster | cylinder along x | dia 250 x 170 | (+860, -480, 620) | silver zinc #B8BABB |
| Coolant tank | box | 200 x 120 x 180 | (+200, -560, 760) | black, red/yellow label |
| Under-bonnet brace | 3 bars | 60 x 30 section | base (+30, +/-600, 800), apex (+870, 0, 780) | matt black #141414 |

======================================================================
## Resolved contradictions
======================================================================
| Topic | Correct value | Evidence | File(s) holding the wrong value |
|---|---|---|---|
| Front/rear hub height | 345 F / 345 R (+/-5) for loaded (static) radius | 265/35 R21 D 718.9 -> free r 359.5; 305/30 R21 D 716.4 -> 358.2; loaded ~0.96 x free = 345 / 344; photo measures 344 / 348 (identity.md); torque-tube back-projection consistent with 345 | exterior-front.md 356 (and 340 in its 5.1); exterior-side-rear.md 352 / 350 (both a few mm high); official-sources.md 347/346 acceptable |
| Rolling size for wheel/engine animation | use the DYNAMIC rolling circumference: rear 2.183 m (r_dyn 347.5), front 2.191 m; 100 km/h = 763 rear-wheel rpm; 340 km/h in 7th = 2596 wheel rpm = 6,260 engine rpm | dynamic circumference ~0.97 x pi x D (powertrain.md 13.1) | chassis.md 0.354 m (749 rpm - too large); official-sources.md 2.251 m (free circumference); identity.md 2.19-2.20 m is within 1 % (ok) |
| Rev limit and idle | idle 650 rpm, maximum engine speed 7,200 rpm | owner's guide technical data [OFF O1 p.12.39] outranks a road-test remark | powertrain.md (redline 7,000 [REV], idle ~700 [EST]) |
| Catalyst count | 2 catalytic converters (1 per bank, close-coupled at each turbine outlet), each possibly holding 2 substrates (600 + 400 cpsi) | [OFF O1]; EPC part grouping; Quicksilver OE-replacement pair [REV R3] | powertrain.md "4 bricks" is not wrong as a substrate count but must not be modelled as 4 cans |
| Fuel tank capacity | 78 L official headline; 80 L brim / 75 L usable | O4 vs O1, different definitions | none wrong; state both |
| Coolant capacity | 29.7 L (engine coolant system incl. transmission cooling, DBS SL) | [OFF O1 p.12.13]; the 29 L figure is the DB11 V12 flush fill quantity | powertrain.md (29 L, DB11 bulletin) |
| Battery | 770: Yuasa 70 Ah L3 AGM 278 x 175 x 190 with clamp PY73-10A668-BA; SL: Banner 92 Ah H8; both behind a trim panel in the right rear passenger area, on the floor ahead of the right rear wheel arch (~(2540, +540, 215)) | [OFF O2, O1]; EPC cable route [MEAS L] | powertrain.md (Banner for the 770, boot at (+3300, +500, 350)); official-sources.md (Banner only) |
| Exhaust tailpipes | 4 round tips OD ~92, 2 per side at the outer ends: y +/-646 and +/-768, z 416 | measured on the official 770 straight-rear image O3 | powertrain.md (oval 110 x 75 at y +/-380-500, z 280-320); identity.md ("four centre tailpipes in the diffuser") |
| Under-bonnet cross brace | one-piece black triangle: base bar between the turret tops (x ~+30, y +/-600, z ~800), apex at the scuttle (x ~+870) | R1 photo of a 770 | chassis.md (dia-40 tube tower to tower, x +80, y +/-650, z 760; colour cited to the SL spec) |
| Bonnet hinge and extent | front-hinged clamshell, lifts at the rear edge; rear edge x ~+430 centre / +645 corners as in exterior-front.md | owner's guide "Lift on the rear edges of the bonnet" [OFF O1 p.12.9]; R1 photo | official-sources.md part list ("hinged at the rear"; bonnet to x +1150 - beyond the windscreen base at ~+590-700) |
| Fuel tank location | transverse saddle tank behind the rear seatbacks, ahead of the rear axle, straddling the 8HP95 case: x 2500-2790, y -520 ... +450, z 330-700 | section 4 | powertrain.md (centre +2350: runs through the rear backrests); identity.md ("ahead of the transaxle"); interior-cabin.md ("raised rear floor/tank area" under the cushions) |
| Rear seat H-point (package side only) | x ~2215-2300 is compatible with the drivetrain and tank; |y| should be ~400 (cushions outboard of the tunnel, |y| >= 240) | section 3.3 | interior-cockpit.md (x ~2450-2550 collides with the tank); interior-cabin.md (y +/-290 collides with the torque-tube bell) |
| Nose height | lowest nose point = splitter lip z ~150-155 (approach 9.5 deg); the clamshell lip over the grille is the most FORWARD point at z ~600-620 | 915 x tan 9.5 = 153 | identity.md "nose z ~430-470" (neither the lowest nor the most forward feature); exterior-side-rear.md "~330 (EST)" |
| Tail / diffuser heights | lowest tail points (diffuser fences/fins) z ~225-235 at x ~3800 (departure 13 deg); diffuser trailing edge (channel roof) z ~337-346 (SL) and ~30-40 higher on the deeper 770 diffuser [EST]; most rearward point of the body z ~620 | 995 x tan 13 = 230; exterior-side-rear.md measurements | identity.md "tail z ~650-700" and exterior-side-rear.md table 2.2 "~720" (rear-most point is at ~622); official-sources.md "diffuser z ~150-350" (150 is too low) |
| Turbo position (found while answering Q9) | at the front of each bank, (0, +/-330, ~420) | EPC Manifold-and-Turbo phantom | powertrain.md 5.2/6.3 (+350 ... +600) |
| Coolant expansion tank | black tank, left rear of the bay (LHD photo) | R1 + EPC | powertrain.md 11 ("translucent white, front-right" = the brake reservoir of a RHD DB11) |
Not resolved here (outside this assignment): roof, glass, door, mirror, H-point x of the FRONT seats, steering
animation range and turning circle, compression ratio, wheel spoke topology, tyre load index, carbon weave scale,
press-car colour, sill-plaque numbering, filler-flap shape.

======================================================================
## Part list
======================================================================
(only parts not already listed in the other files, or corrections to their entries)
| id | name | category | zone | visible when assembled | description | key facts |
|---|---|---|---|---|---|---|
| steering-rack-heatshield | Steering rack heat shield | heat shield | engine-bay | no | A ribbed aluminium sheet that keeps exhaust heat from the turbo downpipes off the rubber boots and electronics of the steering rack. | ~300 x 200; x ~-200, z ~255 [MEAS L] |
| epas-motor | EPAS motor (axially parallel) | steering | chassis | no | Electric motor and belt/ball-nut drive on the rack that supplies the power assistance. | right end of the rack (LHD); dia ~110 x 220 [REV R2] |
| oil-cooler-filter-module | Oil cooler and filter module | lubrication | engine-bay | no (from below: partly) | A water-to-oil heat exchanger with the oil filter, bolted to the sump; engine coolant takes heat out of the oil. | left rear of the sump; replaces any front air-oil cooler [REV R2] |
| catalyst-downpipe | Catalytic converter downpipe (L/R) | exhaust | engine-bay | no | One close-coupled converter per bank right after the turbo, cleaning the exhaust before it runs under the car. | 2 total, 4 O2 sensors [OFF O1] |
| exhaust-centre-section | Exhaust centre pipes with balance pipe | exhaust | underbody | yes (from below) | Two parallel straight-through pipes under the tunnel, cross-connected so the banks share pulses. | ~90 OD, x 900-2000 [EST L] |
| exhaust-underbody-heatshield | Underbody exhaust heat shield | heat shield | underbody | yes (from below) | Long brass-coloured trough over the front and centre exhaust pipes that protects the floor and torque tube. | "Heat Shield Underbody", "Heat Shield Mfloor" [REV R2] |
| rear-silencer | Rear silencer "Muffler Quad SS" | exhaust | underbody | yes (from below/rear) | One transverse box behind the rear axle that quiets the exhaust and splits it into four tips. | ~640 x 300 x 210; Ti option [REV R2] |
| exhaust-valve-actuator | Exhaust bypass valve actuator (x2) | exhaust | underbody | no | Electric actuators at the silencer ends that open bypass flaps in Sport+ and at high load. | 1 fuse "Exhaust Flaps" 15 A [OFF O1] |
| rear-silencer-heatshield | Rear silencer heat shield | heat shield | underbody | no | Pressed sheet above the rear box that protects the boot floor. | ~750 x 380 [EST L] |
| inboard-tailpipe-finisher | Bumper tailpipe finisher (L/R twin) | exhaust trim | exterior | yes | Twin-ring trim set in the rear bumper that frames each pair of tips. | variants mesh / no mesh / bright [REV R2] |
| transmission-radiator | Front transmission radiator | cooling | engine-bay | partly (through the lower grille) | Slim coolant radiator low in the nose that cools the gearbox's coolant loop. | "front mounted transmission radiator" [OFF O1] |
| transmission-heat-exchanger | Transmission heat exchanger and e-pump | cooling | underbody | no | Coolant-to-oil cooler and electric pump on the gearbox at the rear. | 9.6 L transmission oil incl. cooler [OFF O1] |
| lt-radiator | Low-temperature (charge-air) radiator | cooling | engine-bay | no | Radiator in the front pack for the separate water circuit that cools the intake charge. | [REV R2] |
| aux-radiator | Auxiliary radiator (L/R) | cooling | engine-bay | partly | Small radiators in the front corners, ducted from the outboard intakes, adding LT cooling. | ~300 x 300 [EST L] |
| cooling-fan | Radiator cooling fan and shroud | cooling | engine-bay | no | One large electric fan behind the radiators that pulls air through when the car is slow. | 1 fan, 100 A fuse, 8 flap vents [REV R2, OFF O1] |
| lt-epump | Low-temperature circuit e-pumps (x2) | cooling | engine-bay | no | Electric pumps that circulate the charge-air coolant. | fuses "Coolant Water pump A / Bank B" [OFF O1] |
| secondary-air-pump | Secondary-air pump (L/R) | emissions | engine-bay | no | Electric air pumps that blow air into the exhaust after a cold start so the catalysts light off sooner. | 40 A fuses A/B [OFF O1] |
| vacuum-pump | Electric vacuum pump | brakes | engine-bay | no | Supplies vacuum to the brake booster because a turbo engine gives little manifold vacuum. | 40 A fuse, left box [OFF O1] |
| abs-modulator | ABS/ESP hydraulic modulator | brakes | engine-bay | no | Valve block, pump and controller that modulate brake pressure at each wheel for ABS, stability and torque vectoring. | right side [EST L] |
| washer-reservoir | Washer fluid reservoir | body | engine-bay | no | 3.5 L tank with pump feeding the windscreen washers. | [OFF O1] |
| ecm-pair | Engine control modules (x2) | electronics | engine-bay | no | Two engine computers, one per bank, controlling fuel, ignition, boost and valve timing. | "L/R ECU Bracket" [REV R2] |
| fuel-tank (correction) | Fuel tank (saddle) | fuel | underbody | no | Plastic saddle tank behind the rear seats over the gearbox, holding the fuel low and inside the wheelbase. | 78 L headline (80/75) [OFF]; x 2500-2790 [EST L] |
| battery (correction) | 12 V AGM battery | electrical | interior | no | Starts the engine and buffers the electrical system; mounted low behind the right rear trim. | 770 Yuasa 70 Ah L3 278 x 175 x 190 [OFF O2] |
| underbonnet-brace (correction) | Under-bonnet triangular brace | structure | engine-bay | no (bonnet open: yes) | One-piece black triangle that ties both front suspension turrets to each other and to the scuttle so the front end cannot flex. | 770 photo R1 [REV H] |
| front-undertray-airdam | Front undertray air dam | aero | underbody | yes (from below/front) | Flexible lip on the leading edge of the front undertray that sets the lowest point at the nose. | z ~90 ("Ground Clearance (inc. Air Dam) 90 mm") [OFF O4] |
| venturi-vane | Venturi vane (L/R) | aero | underbody | yes (from below) | Curved underbody strakes ahead of the front wheels that steer air outward and help the underfloor suck the car down. | ~520 long [EST L] |
| front-mid-undertray | Front mid undertray | aero/protection | underbody | yes (from below) | Stamped aluminium plate closing the underside of the engine bay. | x -340 ... +700 [EST L] |
| rear-mid-undertray | Rear mid undertray | aero | underbody | yes (from below) | Aluminium plate closing the tunnel ahead of the rear subframe, with two small vents. | [REV R2] |
| rear-bumper-opening-shield | Rear bumper opening shield | heat shield | underbody | no | Small shield protecting the rear bumper opening from the silencer. | "Shield Rear Bumper Opg" [REV R2] |

======================================================================
## Reference images
======================================================================
| URL | What it shows | View | Resolution | Good for measurement? |
|---|---|---|---|---|
| https://cdn.rmsothebys.com/4/2/c/2/f/2/42c2f2f72e43aa62933ff3a0089043ece65350f6.webp | 770 Volante engine bay, bonnet open: brace, plenums, lettering, plaque, reservoirs, fuse box, scuttle, bonnet underside | from the windscreen looking forward, high | 1920 x 1440 | layout and colours yes; dimensions only relative |
| https://cdn.rmsothebys.com/5/5/1/d/4/4/551d442d347fd45f0060455781ae79cb98b2c7e2.webp | 770 Volante rear: tip pairs at the outer ends, mesh panels, diffuser | rear-left 3/4, low | 1920 x 1440 | tip layout (perspective) |
| https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/big/DBS770Ultimate_05.jpg | official 770 Coupe straight rear | rear elevation, long lens | 1024 x 768 | YES for tip y/z (section 6) |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Driveline.jpg | torque tube + halfshafts in the phantom car | front-left 3/4 high | 1080 x 1080 | YES (calibration image for all phantom measurements) |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Frame-and-Mounting.jpg | front subframe with 2 engine mounts; rear subframe with 2 transmission mounts | same | 1080 | positions L |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Engine-Structure.jpg ; Engine-Sump.jpg | AE31 in the car; sump with oil-cooler module | same | 1080 | engine envelope L |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Engine-Exhaust-Manifold-and-Turbo.jpg | manifolds and turbos at the front of each bank | same | 1080 | turbo positions L |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Engine-Air-Cleaner-and-Emission.jpg | airboxes in the front corners, WCACs, ducts | same | 1080 | positions L |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Battery-Electrical-Wiring.jpg ; Car-Battey.jpg | battery cable route to the right rear; battery, clamp, IBS, vent, conditioner socket | phantom / isolated | 1080 | battery location L |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Heatshields.jpg | bonnet heat shields, steering-rack heat shield, booster shield, boot-floor insulation | phantom | 1080 | rack side (front steer) L |
| https://www.astonstore.co.uk/wp-content/uploads/2024/07/DBS-Superleggera-Steering-Rack-Assembly.jpg | rack with axially-parallel EPAS motor, tie rods | isolated | 1080 | shape |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Transmission-Assembly.jpg ; Differential-Assembly.jpg ; Transmission-Cooling.jpg | 8HP95, flexplate adaptor; FNL drive unit; transmission cooling loop with front radiator | isolated | 1080 | shapes, proportions |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Fuel-Tank-Assembly.jpg ; Fuel-Distribution.jpg ; Fuel-Filler.jpg ; Evaporative-Emission.jpg | saddle tank, straps, packers, pump modules; feed lines; filler pipe; carbon canister | isolated | 1080 | tank shape |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Rear-Sound-Insulation.jpg | rear bulkhead NVH mat with tunnel notch, upper mats | phantom, zoomed | 1080 | tank/bulkhead relation L |
| https://www.astonstore.co.uk/wp-content/uploads/2024/03/DB11-V12-Exhaust-Pipe-and-Shield-Parts.jpg (same art: /2024/06/Exhaust-Pipe-and-Shield.jpg) | full exhaust from the cat flanges to the tips, heat shields, 2 actuators | isolated 3/4 | 1080 | topology |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Engine-High-Temperature-System.jpg ; Engine-Low-Temperature-System.jpg ; Engine-Cooling-Fan.jpg ; Coupe-Grille-Opening-Panel.jpg ; Coupe-Front-End-Module.jpg | cooling pack parts, fan, ducts, radiator supports | isolated | 1080 | shapes |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Front-Undertrays.jpg ; Coupe-Mid-Undertrays.jpg ; Coupe-Rear-Undertrays.jpg ; Coupe-Rear-Bumper.jpg | undertray set, venturi vanes, rear bumper/diffuser/finishers | isolated | 1080 | panel outlines |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Engine-Secondary-Air-System.jpg ; Engine-Management.jpg ; Power-Brake.jpg ; Electronic-Brake-Control-1.jpg ; Coupe-Windscreen-Washer.jpg | SAI pumps/valves/vacuum tank; harness + 2 ECM brackets; booster + vacuum pump; ABS unit; washer tank | isolated | 1080 | shapes |
| https://www.astonstore.co.uk/wp-content/uploads/2021/08/Aston-Martin-DB11-Race-Catalysts.webp | pair of downpipe catalysts (one per bank) | product shot | 800 x 800 | cat shape |
| https://www.astonmartin.com/guides/LY73-19A321-AA.pdf p.12.6, 12.10, 12.23, 12.27, 12.42-43 | jacking points, engine-bay service points, fuse-box locations, dimension drawings | raster figures | PDF | not viewed this session (see Gaps) |

======================================================================
## Gaps and estimates
======================================================================
1. No underside (lift) photograph of a DB11 V12, DBS SL or 770 was found in this session; underbody panel
   positions (section 10) are estimates fitted around the measured driveline, not measured outlines.
2. The owner's-guide raster figures (p.12.10 engine-bay service points, p.12.23/12.27 fuse-box locations, p.12.6
   jacking points) were not viewed; only their legends were read. Viewing them would firm up the oil filler,
   dipstick and fuse-box positions (now L).
3. Phantom-diagram measurements: one camera fitted from 8 wheel points; +/-50-80 mm in x/y, and z only as good as
   the assumed plane. Engine mounts, turbos, airboxes, WCACs, battery and the rack heat shield are [MEAS L].
4. 8HP95 absolute dimensions are not published by ZF in any source found; case length 800 and bell 350-380 are
   proportion-based estimates.
5. Fuel tank location rests on packaging logic plus unlabeled EPC sound-mat art; the alternative (tank under the
   rear seat cushions) was rejected because of the gearbox position, the filler-pipe length and the battery
   position, but no document states the location in words. Dimensions are fitted to 80 L.
6. Steering rack: "ahead of the axle" is supported by two indirect observations (heat-shield position, sump
   blocking any rear-steer path); rack x (-230) and z (190) are L.
7. Cross-pipe position, centre-section length and rear-silencer size are read from an isolated, unscaled EPC
   exploded view: topology M, coordinates L. Valve count 2 is from the art (two actuators) - M.
8. Subframe geometry (section 1.2) is a self-consistent proposal, not a measured outline. The 770 "enhanced front
   cross member" and "thicker rear undertray" are documented only in words [OFF O4].
9. The 770 Coupe's brace colour is inferred (photo is of a Volante). No photograph of the optional carbon engine
   cover was found.
10. ECM, ABS, vacuum-pump, washer-tank and secondary-air-pump positions are estimates from fuse-box side
    assignments and EPC shapes (L).
