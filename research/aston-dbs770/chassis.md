# ASTON MARTIN DBS 770 ULTIMATE COUPE: STRUCTURE, SUSPENSION, STEERING, BRAKES, WHEELS AND TYRES (research brief for a to-scale model)

STATUS: COMPLETE (first full version, 2026-10-25). Search budget ran out before road-test data could be gathered (see Gaps 14).

Conventions: mm, kg, degrees. Vehicle frame (OEM body grid): origin on the ground plane, on the car centre plane,
directly below the FRONT axle centreline; +X rearward (rear axle at x = +2805, nose at x = -915, tail at x = +3800),
+Y to the driver's RIGHT, +Z up. Heights at EU kerb weight, standard ride height. Positions are given for the RIGHT
side (+Y) unless stated; the left side is the mirror (y -> -y). The car described is left-hand drive; RHD differences
are noted where they exist (they are confined to the steering column/rack pinion side and pedal box).
Tags: [OFF] Aston Martin (spec sheet, press release, model page, brochure page), [REV] press/review/auction/dealer/
fitment database, [MEAS] measured from an image or derived from other numbers (arithmetic shown), [EST] engineering
estimate (basis given). Confidence H/M/L.
Abbreviations: SL = DBS Superleggera (2018-2023, the parent car); 770 = DBS 770 Ultimate; DB11 = the 2016 car whose
bonded-aluminium architecture both share; CCB = Carbon Ceramic Brakes; ADS = Adaptive Damping System; EPAS = electric
power-assisted steering.

## Sources (primary first)

| # | Tag | Source | URL |
|---|---|---|---|
| S1 | OFF | DBS 770 ULTIMATE SPECIFICATION (Aston Martin spec sheet, PDF on AM letterhead, distributed with the 5 Mar 2023 Malaysian launch kit) | https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/DBS%20770%20ULTIMATE%20Specification.pdf |
| S2 | OFF | Press release, 18 Jan 2023, Gaydon: "Unleashing DBS 770 Ultimate: A ferocious farewell to Aston Martin's Super GT flagship" (media.astonmartin.com, archived) | https://web.archive.org/web/20230118132822/https://media.astonmartin.com/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martins-super-gt-flagship/ ; same text: https://www.astonmartin.com/en-us/our-world/news/2023/1/18/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martin-s-super-gt-flagship |
| S3 | OFF | astonmartin.com DBS 770 Ultimate model page, overlay tiles (archived Feb 2024): engineering tiles 3 (handling & steering), 4 (dynamics & suspension), 5 (brakes); design tile 1 (wheels) | https://web.archive.org/web/2024/https://www.astonmartin.com/en/models/dbs-770-ultimate/models-overlay-page---engineering-tile-4?m=1 (tiles 3, 5 and design-tile-1 at the same path) [VERIFY 2026-10-25: live tile URLs return 404 and /en/models/dbs-770-ultimate now serves Vanquish content; web.archive.org refused connections, so the archived tiles could not be re-read. The steering-column, +25 % lateral-stiffness, cross-member/undertray, 1472 deg F and 'lower unsprung mass' wording is independently confirmed in the S4 brochure page] |
| S4 | OFF | DBS 770 Ultimate brochure page (US) | https://www.astonmartin.com/en-us/models/brochures/dbs-770-ultimate-brochure |
| S5 | OFF | DBS Superleggera press kit, 26 Jun 2018 (Attachments 3 Engineering, 4 Performance/Driving Dynamics) | https://web.archive.org/web/20180710070758/https://media.astonmartin.com/introducing-the-new-dbs-superleggera-two-illustrious-names-one-magnificent-super-gt/ ; same text incl. Attachment 1 specification (live, checked 2026-10-25): https://www.astonmartin.com/en/our-world/news/2018/6/26/introducing-the-new-dbs-superleggera-two-illustrious-names-one-magnificent-super-gt |
| S6 | OFF | DBS Superleggera Coupe official specification page (astonmartin.com, archived 5 Dec 2020) | https://web.archive.org/web/20201205173756/https://www.astonmartin.com/en/Models/dbs-superleggera/Specification?m=1&modelId=756466b6-bf21-4ed4-8cdb-7bc79ec6bd2c&cultureName=en [VERIFY 2026-10-25: web.archive.org unreachable; the SL figures it is cited for (tracks 1665/1645, 13.09:1, 2.4 turns, 12.4 m, 4712/2146/1942/1968/1280, 9.5/13 deg, caliper colours, Dark Anodised std, under-bonnet cross brace, TPMS) are all re-confirmed in the S5 live mirror's Attachment 1. NOT re-confirmable: SL EU kerb 1845 kg and 1799 kg wet-kerb figure] |
| S7 | OFF | DB11 launch release (Geneva 2016), archived | https://web.archive.org/web/20260316094714/https://media.astonmartin.com/aston-martin-db11-the-latest-in-an-illustrious-bloodline/?lang=eng [VERIFY 2026-10-25: archive unreachable, not re-read; DB11 EPAS and 'pressings, extrusions and castings' confirmed via R4] |
| S8 | OFF (tyre maker, not Aston Martin) | Pirelli catalogue, Aston Martin fitments 265/35R21 and 305/30R21 | https://www.pirelli.com/tyres/en-gb/car/catalogue/size/265_35-r21/aston-martin ; https://www.pirelli.com/tyres/en-gb/car/catalogue/size/305_30-r21/aston-martin |
| R1 | REV | evo, DBS 770 Ultimate review | https://www.evo.co.uk/aston-martin/dbs/770-ultimate |
| R2 | REV | Motoring Research, DBS 770 Ultimate review | https://www.motoringresearch.com/car-reviews/aston-martin-dbs-770-ultimate-review/ |
| R3 | REV | Carscoops launch report | https://www.carscoops.com/2023/01/aston-martin-dbs-770-ultimate-debuts-with-an-760-hp-v12-and-gorgeous-21-inch-wheels/ |
| R4 | REV | Autocar, DB11 Geneva tech analysis (structure, Bilstein dampers, panel materials) | https://www.autocar.co.uk/car-news/motor-shows-geneva-motor-show/aston-martin-db11-video-analysis-full-tech-details-prices-and |
| R5 | REV | PistonHeads, DB11 Volante driven (torsional rigidity 34 kN m/deg coupe, 22 Volante) | https://www.pistonheads.com/news/driven/aston-martin-db11-volante-driven/37564 |
| R6 | REV | Autozine, DB11 (pressings/extrusions/castings, rivets+adhesive+welding, 15 % stiffer than DB9, suspension retune) | https://autozine.org/Archive/Aston/old/DB11.html |
| R7 | REV | koleso.ee fitment database, DBS Superleggera AM7 2018-2023 (rims, ET, bolts, torque, pressures) | https://koleso.ee/en/valuveljed/aston-martin/dbs-superleggera/77/am7-2018-2023/126 |
| R8 | REV | tirewheelguide.com, 2022 DBS Superleggera fitment | https://tirewheelguide.com/sizes/aston-martin/dbs-superleggera/2022/ |
| R9 | REV | Supercars.net 770 summary (reprints press text) | https://www.supercars.net/blog/the-aston-martin-dbs-770-ultimate |

(More sources are cited inline where used.)

======================================================================
## 1. Identity and every difference from the DBS Superleggera
======================================================================

1.1 Identity [OFF S2] H
- DBS 770 Ultimate: final edition of the 2018-2023 DBS; announced 18 Jan 2023 at Gaydon; 499 cars = 300 Coupes + 199
  Volantes, all sold before release; production from Q1 2023, deliveries from Q3 2023. Built at Gaydon, UK.
- Body: "Extruded Bonded Aluminum Body Structure with Composite Panels", two-door 2+2 [OFF S1].
- Front-mid-mounted 5.2 V12 twin-turbo, rear-mounted ZF 8-speed transaxle in an alloy torque tube with carbon-fibre
  prop shaft, mechanical LSD [OFF S1] (S1 says only "Rear mid-mounted eight-speed automatic"; the ZF make is from the SL
  spec [OFF S5] and the 770 launch report [REV R3]). (Powertrain is another researcher's scope; mentioned only where it loads the chassis.)

1.2 Chassis-relevant differences 770 vs SL (only items Aston Martin itself lists for the 770)

| Item | DBS Superleggera (SL) | DBS 770 Ultimate | Source |
|---|---|---|---|
| Front structure | DB11-derived bonded aluminium, std front cross member | "enhanced front cross member" (evo calls it a "beefed up front subframe"); front-end LATERAL stiffness +25 % ("local front end lateral stiffness") | [OFF S1,S2,S3] H; [REV R1] |
| Rear underbody | std rear undertray | "thicker rear undertray" / "thicker rear sheer [shear] panel undertray" | [OFF S1,S2,S3] H |
| Global torsional stiffness | baseline | +3 % | [OFF S1,S2] H |
| Steering column mounting | compliant (isolated) mounting implied | "new solid mounted steering column" | [OFF S1,S2] H |
| Steering ratio | 13.09:1 | 13.09:1 (unchanged) | [OFF S6 / S1] H |
| Lock-to-lock | 2.4 turns | 2.27 turns (spec sheet) | [OFF S6 / S1] M (see 7.3) |
| Turning circle | 12.4 m | 12 m | [OFF S6 / S1] M |
| Dampers | ADS with Skyhook, GT/Sport/Sport+ | same hardware, "unique damper calibration and software tune" | [OFF S1,S2] H |
| Springs | coil | carried over ("the existing springs are carried over") | [REV R2] M |
| Front/rear suspension layout | forged double wishbone / multi-link | same (spec sheet lists the same layout) | [OFF S1,S5] H |
| Brakes | CCB 410x38 F / 360x32 R, 6-pot / 4-pot | identical: "uses the same 410mm x 38mm front discs and 360mm x 32mm rear as fitted to the DBS" | [OFF S2] H |
| Std caliper colour | "Dark Anodised" | "Black Painted" | [OFF S6 / S1] H |
| Optional caliper colours | Black, Red, Grey, Yellow | Grey, Yellow, Red, Vivid Orange, Bronze (+4 more via Q) | [OFF S6 / S1] H |
| Wheels | 21" forged Y-spoke (std), 21" lightweight forged twin-spoke (opt) | new unique 21" "multi-spoke" honeycomb design, Satin Silver std, Satin Black, opt Satin Black Diamond Turned | [OFF S5,S6 / S2,S1] H |
| Rim widths | 9.5J F / 11.5J R | not restated; tyres identical so same widths assumed | [OFF S5] H for SL; [EST H] carry-over |
| Tyres | Pirelli P Zero 265/35 R21 F, 305/30 R21 R, "A7" bespoke | same sizes and make, "Bespoke Summer Tyres Designed Specifically for DBS" | [OFF S5,S6 / S1,S2] H |
| Kerb weight (EU) | 1845 kg | 1845 kg (Coupe), 1945 kg (Volante) | 770: [OFF S1] H (also evo R1); SL 1845: [OFF S6] M - not re-confirmable 2026-10-25 (S6 archive unreachable; SL press kit gives dry 1693 only) |
| Weight distribution | 51:49 | 51:49 Coupe, 50:50 Volante | [OFF S6 / S1] H |
| Ride height / ground clearance | 120 (ex air dam) / 90 (inc air dam) | identical | [OFF S6 / S1] H |
| Height | 1280 | 1285 | [OFF S6 / S1] H (+5 mm; reason not stated, ground clearance unchanged [EST L: rounding/measurement basis]) |
| Length | 4712 | 4715 | [OFF S6 / S1] H (+3 mm; attributing it to the new front splitter is an inference, not stated by Aston [EST M]) |
| Width inc. mirrors | 2146 | 2145 | [OFF S6 / S1] H |
| Body side sills | painted/carbon strake | new carbon fibre sill element (S2: "A new carbon fibre sill element"; 2x2 twill per the S1 Lower Body Package) | [OFF S2, S1] H (body scope) |

Things that are NOT changed for the 770 (confirmed carry-over): CCB disc sizes [OFF S2]; tyre sizes [OFF S1,S2];
suspension layout [OFF S1]; steering ratio [OFF S1]; wheelbase 2805, overhangs 915/995, ground clearance 120/90,
approach 9.5 deg, departure 13 deg [OFF S1 vs S6]. Tracks are NOT restated for the 770; the wheels have the same
widths/tyres and the body is unchanged, so SL tracks 1665/1645 carry over [EST H].

1.3 Volante (brief): same chassis hardware; kerb 1945 kg (+100), 50:50 distribution, 0-62 mph 3.6 s [OFF S1].
Expect the DB11 Volante pattern of extra stiffening: a "garden gate" cross-structure across the front of the engine bay,
thicker sill walls and a crossmember above the boot opening (DB11 Volante: 22 kN m/deg vs 34 for the coupe) [REV R5,
DB11 data, not confirmed for the DBS Volante: M].

======================================================================
## 2. Global dimensions, mass and wheel-centre positions
======================================================================

2.1 Official dimensions (770 Coupe) [OFF S1] H, SL values from [OFF S6]

| Quantity | 770 | SL | Note |
|---|---|---|---|
| Length | 4715 | 4712 | nose x = -915, tail x = +3800 |
| Width inc. mirrors | 2145 | 2146 | S1 says only "Width 2,145 mm"; "inc. mirrors" inferred from the SL value 2146 (including door mirrors) [OFF S5] |
| Body width ex mirrors, front / rear | (not stated) | 1942 / 1968 | rear haunches are the widest point |
| Height | 1285 | 1280 | |
| Wheelbase | 2805 | 2805 | rear axle x = +2805 |
| Front / rear overhang | 915 / 995 | 915 / 995 | 915+2805+995 = 4715 (checks) |
| Front / rear track | (not stated) | 1665 / 1645 | carried over [EST H] |
| Ground clearance ex / inc air dam | 120 / 90 | 120 / 90 | lowest point = front air dam at z = 90 |
| Approach / departure angle | 9.5 / 13 deg | 9.5 / 13 deg | |
| Turning circle | 12 m | 12.4 m | see 7.3 |
| EU kerb weight | 1845 kg | 1845 kg (SL value unverifiable 2026-10-25: S6 archive unreachable; the SL press kit S5 gives dry 1693 kg only) | EU kerb includes 75 kg driver and 90 % fuel |
| Dry weight / wet kerb (lightweight options) | (not stated) | 1693 / 1799 kg | SL only; 1693 confirmed [OFF S5]; 1799 unverifiable (S6 only) |
| Weight distribution F:R | 51:49 | 51:49 | |
| Fuel tank | 78 L | | |

Note: the astonmartin.com 770 brakes tile says the car "reins in 1945kg" [OFF S3; not re-checkable 2026-10-25, tile 404 and archive unreachable]; that is the Volante figure. The
Coupe EU kerb weight is 1845 kg [OFF S1; REV R1 "an 1845kg car even when fitted with all the lightest options"].

2.2 Axle and corner loads at 1845 kg, 51:49 [MEAS: arithmetic]
- Front axle 941 kg (470 kg per wheel); rear axle 904 kg (452 kg per wheel).
- Static vertical load per front tyre 4.62 kN, per rear 4.43 kN.
- Centre of gravity x = 0.49 x 2805 = 1374 mm behind the front axle (x = +1374). CG height: not published;
  z_CG ~ 470 [EST L, typical for a 1280-mm-tall front-mid-engined GT with a V12 mounted low].

2.3 Tyre geometry [MEAS from ETRTO size designations]

| | Front 265/35 R21 | Rear 305/30 R21 |
|---|---|---|
| Section width | 265 | 305 |
| Sidewall height | 265 x 0.35 = 92.75 | 305 x 0.30 = 91.5 |
| Rim (bead seat) diameter | 533.4 (21.0") | 533.4 |
| Free outside diameter | 533.4 + 2 x 92.75 = 718.9 | 533.4 + 2 x 91.5 = 716.4 |
| Free radius | 359.4 | 358.2 |
| Static loaded radius | ~344 [EST M: 4.6 kN / ~300 N/mm vertical stiffness = 15 mm deflection] | ~344 [EST M: 4.4 kN / ~320 N/mm = 14 mm] |
| Rolling (dynamic) radius | ~354 [EST M: free radius minus ~1/3 of deflection] | ~353 |
| Circumference (free) | 2258.5 | 2250.6 |

2.4 Wheel-centre positions (vehicle frame) [MEAS from tracks/wheelbase + EST loaded radius]

| Wheel | x | y | z | Basis |
|---|---|---|---|---|
| Front left | 0 | -832.5 | 344 | track 1665/2 [OFF S6], z [EST M] |
| Front right | 0 | +832.5 | 344 | |
| Rear left | +2805 | -822.5 | 344 | track 1645/2 [OFF S6] |
| Rear right | +2805 | +822.5 | 344 | |

Hub (wheel-mounting) faces [MEAS: track/2 + ET]: front y = +/-(832.5 + 48) = +/-880.5; rear y = +/-(822.5 + 55) =
+/-877.5. The two agree within 3 mm, a useful consistency check on the ET values (section 9) and the tracks.
Tyre outer sidewall faces: front y = +/-(832.5 + 132.5) = +/-965 (body half-width 971 at the front arch);
rear y = +/-(822.5 + 152.5) = +/-975 (body half-width 984 at the rear haunch) [MEAS]; i.e. the tyres sit 6-9 mm inside
the body side in plan, as photos show.

======================================================================
## 3. Body structure
======================================================================

3.1 What it is [OFF S1, S5, S6; REV R4, R6] H unless noted
- "Extruded bonded aluminium body structure with composite panels" (official spec wording for both SL and 770).
- SL press kit: "built around a bonded aluminium underframe. An evolution of the all-new architecture pioneered by the
  DB11 ... bolstered by the use of carbon fibre body panels across the exterior body ... 72kg lighter than the DB11,
  with a dry kerb weight of 1693kg." [OFF S5]
- Architecture family: the DB11 (2016) platform. Aston called it "a new lighter, stronger, and more space efficient
  bonded aluminium structure" [OFF S7]. Some press still call it "VH" (Autozine: "new generation aluminum platform,
  though still called VH") [REV R6] M. Correction to the brief's pointer: Aston itself does not use the "VH" name for
  the DB11/DBS architecture in any source found; treat it as "second-generation bonded aluminium architecture (DB11
  family)", not the 2003-2016 VH platform.
- Construction method (DB11 family): bonded aluminium PRESSINGS, EXTRUSIONS and CASTINGS ("sets new standards for mass
  versus stiffness") [OFF quote via REV R4]; compared with the old VH it uses more pressings and fewer extrusions;
  stressed nodes are mostly castings and extrusions; joined by adhesive, rivets and welding [REV R6] M. Some deep
  pressed members are Hot-Form-Quench (HFQ) aluminium from Impression Technologies ("HFQ panels have been incorporated
  into the DB11's new aluminium bonded architecture") https://www.gov.uk/government/case-studies/new-aston-martin-db11-features-uk-firms-low-carbon-innovation [OFF-UK govt] M.
- Suspension mounting: front and rear suspension carried on welded aluminium subframes (DB11) [REV wheelsmag/whichcar
  via search, M]; the DB11 AMR got a new rear subframe/stiffer rear subframe bushes [REV R6]; the SL press says new
  "bush geometry" [OFF S5].

3.2 Stiffness
| Quantity | Value | Source / confidence |
|---|---|---|
| DB11 coupe torsional rigidity | 34 kN m/deg ("34kN/degree") | [REV R5] M |
| DB11 Volante | 22 kN m/deg | [REV R5] M |
| DB11 vs DB9 | "15 percent stiffer" (Autozine); body-in-white "39 per cent stiffer and 21kg lighter" (The Engineer, via search) | [REV R6] M / L |
| SL | not published; same structure + carbon panels | - |
| 770 vs SL | global torsional +3 %; local front-end lateral +25 % | [OFF S1,S2] H |
| 770 estimated torsional rigidity | ~35 kN m/deg | [EST L: 34 x 1.03, assuming SL = DB11 coupe] |

3.3 770-specific structural parts (what to model as distinct parts)
- Enhanced front cross member: the transverse member tying the left and right front suspension/subframe towers
  ahead of the engine. Official wording "enhanced front cross member stiffness" [OFF S3, S4]; evo: "beefed up front
  subframe" [REV R1]. Not shown in any public image found. Model as a cast/extruded aluminium beam across the front
  subframe at about x = -150...+100, y = +/-560, z = 180...260 [EST L], with a thicker wall/extra web than the SL.
- Thicker rear undertray ("rear sheer panel undertray" = a flat aluminium SHEAR PANEL bolted under the rear subframe/
  transaxle area that closes the box and stiffens it in plan) [OFF S3]. Model as a flat plate about x = +2350...+3150,
  y = +/-560, z ~ 150 [EST L], 3-4 mm thick (SL ~2-3 mm) [EST L].
- Note on "strut braces": no source mentions an under-bonnet strut brace change for the 770. The SL standard spec
  lists a "Black underbonnet cross brace" [OFF S6]; the 770 presumably keeps it [EST M] (no 770 source mentions
  it). No 770-specific strut-brace change is published: the pointer in the brief is NOT confirmed; the published
  770 stiffening is the front cross member and the rear undertray only.
- Solid-mounted steering column: the column bracket is fixed rigidly to the cross-car beam instead of via elastomer
  isolators (section 7).

3.4 Layout of the main members (for the X-ray and exploded views) [EST L-M unless tagged]
No official X-ray/cutaway of the DBS or the DB11 structure was found online (the DB11 V8 cutaway on media.astonmartin.com
has no archived image). The layout below is the generic DB11-family arrangement reconstructed from the official text
(pressings + extrusions + castings, bonded and riveted, front-mid engine behind the front axle, rear transaxle in a
torque tube), from the official dimensions, and from the body/side photos. Positions are box centres / extents in the
vehicle frame; treat them as modelling guides, not measurements.

| Member | Construction / material | Position (x; y; z) | Size / shape notes |
|---|---|---|---|
| Front bumper beam + 2 crash cans | extruded aluminium beam (gently curved in plan), 2 extruded crash boxes | beam x = -860...-820; y = +/-560; z = 330...430. Cans x = -820...-640 at y = +/-430 | beam ~100 x 60 section, cans ~90 x 120 hollow boxes; first crush zone |
| Front longitudinal rails (upper/lower) | extruded aluminium, bonded/riveted to cast nodes | lower rails x = -640...+700, y = +/-430, z = 280...420; upper (shotgun) rails over the wheel arch x = -500...+700, y = +/-720, z = 600...700 | rails carry the front subframe and engine mounts |
| Front suspension towers (damper towers) | aluminium castings (nodes) | x = -60...+120, y = +/-600...+/-760, z = 350...760 | carry upper-wishbone pivots and damper top mounts |
| Front subframe ("front cross member" in the 770 text) | welded aluminium (DB11 family, [REV M]); 770: "enhanced" (stiffer) | x = -250...+250, y = +/-600, z = 150...300 | ladder: 2 side members + front and rear cross tubes; carries lower wishbones, steering rack, ARB; bolted to rails at 4-6 points |
| Under-bonnet cross brace | aluminium tube/strut, black (SL std "Black underbonnet cross brace" [OFF S6]) | x ~ +80, y = +/-650, z ~ 760 (tower to tower over the engine) | tube Ø ~40 with flattened ends; remove in exploded view first |
| Bulkhead / dash cross member | pressed aluminium + cast nodes; cross-car beam behind the dash holds the steering column | bulkhead x ~ +950...+1050; cross-car beam x ~ +1150, z ~ 700...800, y = +/-700 | 770: the column bracket is fixed solid to this beam |
| A-pillar nodes and windscreen frame | castings + pressings (carbon windscreen surround is cosmetic trim on the 770 [OFF S2]) | A-pillar base x ~ +1000, y = +/-760 | |
| Sills (side rails) | large extruded aluminium multi-cell sections | x = +1000...+2350, y = +/-(780...900), z = 130...330 | main torsion members; the DB11 made sills lower/narrower than the DB9 for access [REV R4] |
| Floor and transmission tunnel | pressed aluminium sheets, bonded; tunnel houses the alloy torque tube and carbon prop shaft | floor z ~ 130...160; tunnel y = +/-160, z up to ~430, x = +900...+2400 | |
| Seat cross members | extrusions | x ~ +1500 and +1800, y = +/-760 | |
| B/C-pillar and roof rails | castings + extruded/pressed roof rails (DB11 [REV R6]); roof skin carbon on the SL/770 [OFF S6, S5] | roof rail z ~ 1200...1280 | |
| Rear suspension towers | aluminium castings | x = +2700...+2900, y = +/-560...+/-740, z = 350...760 | carry rear damper tops |
| Rear subframe | welded aluminium (DB11 family [REV M]); bushed to body (DB11 AMR got stiffer rear subframe bushes [REV R6]); SL new bush geometry [OFF S5] | x = +2450...+3150, y = +/-600, z = 150...350 | carries the multi-link and the transaxle rear mounts |
| Rear undertray / shear panel | flat aluminium sheet bolted under the rear subframe/rails; 770: "thicker" [OFF S1, S2, S3] | x = +2350...+3150, y = +/-560, z ~ 150 | 3-4 mm [EST L]; diffuser sits behind/below it |
| Rear rails, rear bumper beam, crash cans | extrusions | rails x = +3000...+3700 at y = +/-450; beam at x ~ +3700, z ~ 450 | |

Material shares by mass: NOT published for the DB11 family or the DBS. Estimate for the 770 body-in-white (excluding
closures and outer panels): aluminium extrusions ~40 %, aluminium pressings (incl. HFQ) ~35 %, aluminium castings
~20 %, steel (fasteners, a few high-strength brackets) ~5 % [EST L]. Outer panels: carbon fibre bonnet (clamshell),
front wings, roof and boot lid on the SL family ([OFF S5] "carbon fibre body panels across the exterior body"; dealer
copy names bonnet, roof, boot lid), aluminium doors (DB11 practice [REV R4]), plastic bumpers/sills (DB11 [REV R4];
770 adds a carbon fibre sill element [OFF S2], 2x2 twill per S1).

Exploded-view order suggested (outer to inner, +/-y and +z offsets): wheels and tyres -> brake calipers -> discs ->
uprights/hubs -> suspension links and coil-overs -> anti-roll bars -> steering rack and tie rods -> front and rear
subframes (drop -z) -> rear undertray (drop -z) -> under-bonnet brace (+z) -> bonded body (stays in place).

======================================================================
## 4. Front suspension
======================================================================

4.1 Facts
| Item | Value | Source |
|---|---|---|
| Type | independent double wishbone, coil springs, anti-roll bar, adaptive damping | [OFF S6] H; 770: "Front - Independent double wishbones" [OFF S1] H |
| Wishbones | forged (aluminium) | [OFF S5] "forged double wishbone design" H; aluminium [EST M: Aston forged wishbones are aluminium; steel forging would be pointlessly heavy] |
| Uprights (knuckles) | new knuckles and bearings with the DB11 retune; material not published, cast/forged aluminium [EST M] | [REV R6] |
| Carrier | front subframe, welded aluminium; 770 "enhanced front cross member" | [REV wheelsmag via search M]; [OFF S1] |
| Geometry vs DB11 | SL rides 5 mm lower than the DB11, "increased front and rear cambers and new bush geometry" | [OFF S5] H |
| Hardpoints, camber, caster, toe, KPI | not published | - |
| 770 changes | damper calibration/software only, plus the stiffer front cross member; springs carried over | [OFF S1, S2]; [REV R2] |

4.2 Modelling geometry (right side, mirror for left) [EST L: derived from wheel/tyre/brake package and typical GT
double-wishbone practice; consistent with the official ride height and wheel data, NOT published hardpoints]
| Point | x | y | z | Note |
|---|---|---|---|---|
| Wheel centre | 0 | 832.5 | 344 | [MEAS/EST, section 2.4] |
| Hub face | 0 | 880.5 | 344 | track/2 + ET48 |
| Lower ball joint (LBJ) | -10 | 775 | 150 | inside the rim barrel, below the disc |
| Upper ball joint (UBJ) | +35 | 705 | 560 | high upper arm inside the arch (tall knuckle) |
| Steering axis | LBJ->UBJ | | | KPI ~ 9.7 deg, caster ~ 6.3 deg, mechanical trail ~ 27 mm, ground offset ~ +32 mm (positive scrub) |
| Lower wishbone front pivot | -230 | 390 | 175 | on the front subframe (bushed) |
| Lower wishbone rear pivot | +220 | 410 | 170 | hydro/elastomer bush, larger |
| Upper wishbone front pivot | -150 | 480 | 520 | on the cast tower |
| Upper wishbone rear pivot | +170 | 490 | 525 | |
| Coil-over damper lower mount | +10 | 690 | 200 | on the lower wishbone, ~0.85 motion ratio (NOTE 2026-10-25: the listed points give a lever ratio of (690-400)/(775-400) = 0.77, x cos10 = 0.76; use ~0.77 for consistency) |
| Coil-over damper top mount | +40 | 610 | 740 | in the tower; damper axis inclined ~10 deg inboard |
| Tie-rod outer joint (steering arm) | -150 | 760 | 240 | FRONT steer (rack ahead of the axle) [EST L-M, see 7.2] |
| Tie-rod inner joint (rack end) | -160 | 370 | 230 | |
| Anti-roll bar | Ø ~28 steel tube, across the front subframe ahead of the axle at z ~ 240, drop links to the lower wishbones at y ~ 640 | | | |

Shapes: lower wishbone = forged aluminium "A" (wide, ~420 mm pivot spread, I-section arms ~45 x 25), upper
wishbone = shorter forged "A" (pivot spread ~320, arm length ~ 230), knuckle = tall cast/forged aluminium upright
(~420 mm from LBJ to UBJ: corrected from ~430 - the 4.2 points give sqrt(45^2+70^2+410^2) = 418) with the steering arm forward at hub height and the caliper lugs at the REAR
(3 o'clock seen from the left), hub-bearing unit pressed/bolted in the middle.
Static alignment for modelling [EST L]: camber -1.0 deg, toe 0 deg, caster 6.3 deg (no published values).

======================================================================
## 5. Rear suspension
======================================================================

5.1 Facts
| Item | Value | Source |
|---|---|---|
| Type | multi-link, coil springs, anti-roll bar, adaptive damping | [OFF S6] H; 770 "Rear - Multi-link" [OFF S1] H |
| Lineage | DB11 introduced Aston's first multi-link rear (previous VH cars used double wishbones); Motor Sport: "double wishbones per corner... those at the back have an additional link" | [REV R6]; [REV motorsportmagazine Aug 2016 https://www.motorsportmagazine.com/archive/article/august-2016/54/aston-martin-db11/] M |
| Link count | not published; "double wishbone plus an additional (toe) link" = 5-link equivalent (upper A-arm, lower front link, lower rear/spring link, toe link) | [REV, interpretation] M |
| Carrier | welded aluminium rear subframe, bushed to the body; carries the transaxle rear mounts | [REV M]; [EST M] |
| Driven | yes: halfshafts from the rear transaxle/mechanical LSD (ZF 8-speed rear-mounted) | [OFF S1] |
| 770 changes | damper calibration; thicker rear undertray stiffens the rear subframe zone | [OFF S1, S2] |

5.2 Modelling geometry (right side) [EST L, same basis as 4.2]
| Point | x | y | z |
|---|---|---|---|
| Wheel centre | 2805 | 822.5 | 344 |
| Hub face | 2805 | 877.5 | 344 |
| Upper A-arm outer joint | 2795 | 715 | 545 |
| Upper A-arm inner pivots (front / rear) | 2650 / 2930 | 430 / 440 | 560 / 555 |
| Lower front link: outer / inner | 2745, 770, 170 / 2650, 380, 190 | | |
| Lower rear (spring) link: outer / inner | 2870, 775, 165 / 2960, 400, 195 | | |
| Toe link (behind the axle): outer / inner | 2960, 760, 255 / 3010, 420, 260 | | |
| Coil-over: lower (on spring link) / top (tower) | 2860, 690, 200 / 2840, 610, 720 | | |
| Halfshaft: inner CV (diff output) / outer CV | 2805, 230, 340 / 2805, 760, 344 | | |
| Anti-roll bar | Ø ~22 steel, behind the transaxle at x ~ 3050, z ~ 300, drop links to the spring links | | |
Static alignment [EST L]: camber -1.5 deg, toe-in 0.15 deg per side.

======================================================================
## 6. Springs, dampers, anti-roll bars and drive modes
======================================================================

| Item | Value | Source |
|---|---|---|
| Damping system | Adaptive Damping System (ADS) with Skyhook technology | [OFF S1, S6] H |
| Damper make | Bilstein adaptive dampers on the DB11 ("A separate button also increases the firmness of the Bilstein adaptive dampers"); same architecture on SL/770, supplier not restated | [REV R4] M (carry-over [EST M]) |
| Damper type | monotube, continuously variable electronically controlled valve, one per corner, coil-over [EST M] | |
| 770 tune | "unique damper calibration and software tune", "focusing on control and composure without compromise to ride quality" | [OFF S1, S2] H |
| SL tune | "tuned to deliver a greater level of sensitivity to driver inputs as well as reducing the overall reaction time" | [OFF S5] |
| Modes | GT, Sport, Sport Plus (chassis mode chosen separately from powertrain mode on a steering-wheel button; DB11 practice [REV R4]) | [OFF S1] H |
| Springs | steel coil springs front and rear; 770 carries the SL springs over | [OFF S6]; [REV R2] |
| Spring / wheel rates | not published. EST: wheel rate ~30 N/mm F, ~33 N/mm R (ride frequency ~1.35 Hz F, ~1.45 Hz R on 419/392 kg sprung corner mass); spring ~42 N/mm F (motion ratio 0.85), ~51 N/mm R (0.80) [NOTE 2026-10-25: with the 0.77 front ratio implied by the 4.2 hardpoints the front spring would be ~30/0.77^2 = ~51 N/mm] | [EST L] |
| Anti-roll bars | front and rear, steel; diameters not published (EST ~28 F tubular, ~22 R) | [OFF S6] presence H; size [EST L] |
| Bushes | SL: "new bush geometry"; DB11 AMR: stiffer rear subframe bushes | [OFF S5]; [REV R6] |
| Engine mounts (affect steering) | SL: tighter longitudinal/lateral control | [OFF S5] |
| Travel | not published. EST bump ~55 mm, rebound ~65 mm at the wheel (front), similar rear | [EST L, typical for 90-120 mm ground clearance GTs] |
| Downforce (SL, at Vmax) | 60 kg front + 120 kg rear = 180 kg | [REV Autocar SL reveal https://www.autocar.co.uk/car-news/new-cars/2018-aston-martin-dbs-superleggera-revealed-ferrari-812-competitor] M; 770 diffuser "maintains aerodynamic balance" [OFF S2] |

======================================================================
## 7. Steering
======================================================================

7.1 Facts
| Item | Value | Source |
|---|---|---|
| Type | rack and pinion, electric power assisted (EPAS), speed-dependent | [OFF S6] "Electric power assisted steering rack with 13.09:1 steering ratio; Speed-dependent rack and pinion power-assisted steering"; 770 "Electrical power assistance" [OFF S1] H |
| First EPAS Aston | DB11 (2016) | [OFF S7] "the new electric power steering" H |
| Ratio | 13.09:1 | [OFF S1, S6] H |
| Turns lock-to-lock | 770: 2.27; SL: 2.4 | [OFF S1] / [OFF S6] M (conflict discussed in 7.3) |
| Turning circle | 770: 12 m; SL: 12.4 m | [OFF S1] / [OFF S6] M |
| Column | 770: "new solid mounted steering column" to sharpen response and feedback ("Rejecting isolation") | [OFF S1, S2, S4] H |
| Column adjust | electric reach and rake (DB11/DBS interior; see interior report) [EST M] | |
| EPAS software | SL: "greater level of surface feedback reaching the driver" | [OFF S5] |
| Supplier | not published (a dealer listing claims ZF for the DB11) | [REV L] |

7.2 Layout [EST L-M]
- Rack: transverse, low on the front subframe, AHEAD of the front axle line (front steer): x ~ -160, z ~ 230,
  rack housing length ~ 700 between inner joints (y = +/-370). Basis: the V12 sump occupies the space behind the
  axle; the front caliper sits at the REAR of the disc (measured, section 8.3), which leaves the front of the
  knuckle for the steering arm. Tie rods ~ 390 long.
- EPAS motor: on the rack (rack-mounted, parallel-axis or belt drive) [EST M: rack-mounted assistance is needed for a
  car of this weight and grip; column-assist would not suit "solid mounted column" feedback tuning].
- Column: from the pinion (x ~ -150, y ~ -330 LHD, z ~ 260) up through two universal joints and an intermediate
  shaft past the engine/exhaust to the column at the cross-car beam (x ~ +1150, y ~ -370, z ~ 750), steering wheel
  centre at about x ~ +1500, y ~ -370, z ~ 900 [EST L; driver position belongs to the interior report].
- RHD: pinion, intermediate shaft and column mirrored to y ~ +330/+370; rack housing mirrored (pinion on the right).

7.3 Lock angles [MEAS from ratio and turns; cross-checked with turning circle]
- 2.27 turns x 360 = 817 deg at the wheel / 13.09 = 62.4 deg total road-wheel travel = +/-31.2 deg mean.
- 2.4 turns -> 864 / 13.09 = 66.0 deg = +/-33.0 deg mean.
- From the turning circle (outer front tyre on the circle, wheelbase 2805, tracks 1665/1645, pure Ackermann):
  D = 12.0 m -> outer 28.6 deg, inner 38.8 deg, mean 33.7 deg (= 2.45 turns at 13.09);
  D = 12.4 m -> outer 27.5, inner 37.1, mean 32.3 deg (2.35 turns).
- So both official pairs are plausible within the ratio's variation and the kerb/wall definition; the 770 pair
  (2.27 turns AND a tighter 12 m) is mildly inconsistent. No source says the 770's rack or lock changed; the
  difference is most likely a different measurement convention in the 2023 sheet.
- CHOSEN for animation: steering-wheel lock +/-420 deg (2.33 turns), inner road wheel 37 deg, outer 28 deg,
  mean 32 deg [EST M]. Road-wheel angle = handwheel angle / 13.09 (linear model).

======================================================================
## 8. Brakes
======================================================================

8.1 Facts
| Item | Front | Rear | Source |
|---|---|---|---|
| System | Carbon Ceramic Brakes (CCB), standard | same | [OFF S1, S2] H |
| Discs | 410 x 38, ventilated carbon ceramic | 360 x 32, ventilated carbon ceramic | [OFF S1, S2, S6] H; "the DBS 770 Ultimate uses the same 410mm x 38mm front discs and 360mm x 32mm rear as fitted to the DBS" [OFF S2] |
| Calipers | 6-piston, fixed (opposed-piston monobloc type [EST M]) | 4-piston, fixed | [OFF S1, S5] H; SL coverage: discs shared with the (CCB) Vantage but "DBS-specific six and four-piston calipers", caliper and master cylinder "developed exclusively for the DBS Superleggera" [REV 6thgear 2018 confirms the 'developed exclusively' part; Vantage disc sharing not re-confirmed, L-M]; SL press kit: "six-piston and four pistons front and rear" [OFF S5] H |
| Disc maker | Brembo carbon ceramic ("The surface of the Brembo carbon ceramic discs have been engineered to eliminate the squeaks", SL coverage) | Brembo | [REV search-result text; not confirmed by Aston] L. CHECK 2026-10-25: the cited 6thgear page (https://www.6thgearautomotive.com/?p=46587, redirects to /2018/07/27/aston-martin-supecar-has-huge-carbon-ceramic-brakes/) does NOT mention Brembo or squeal; it only confirms 410/360 discs, 6-/4-piston calipers and that "The calipers and the master cylinder were developed exclusively for the DBS Superleggera". Brembo is unsourced - confidence lowered from M-L to L |
| Caliper script | "ASTON MARTIN" in white on the outboard face, reading along the caliper (vertical on the side view) | same | [MEAS: SL side photo, section 8.3] H |
| Std caliper finish 770 | Black painted ("Carbon Ceramic Braking (CCB) System with Black Painted Calipers") | | [OFF S1] H |
| Optional 770 caliper colours | Grey, Yellow, Red, Vivid Orange, Bronze; Q by Aston Martin: 4 further colours | | [OFF S1] H |
| SL caliper finishes (for contrast) | std "Dark Anodised"; options Black, Red, Grey, Yellow | | [OFF S6] |
| Master cylinder / booster | optimised for a firmer pedal with shorter travel (SL) | | [OFF S5] |
| Parking brake | Electric Park Brake | | [OFF S1] H |
| Max temperature | "up to 800 deg C" ("1472 deg F") | | [OFF S3, S4] |
| Brake-based functions | ABS, EBD, EBA, HBA, DSC, TC, PTC, Dynamic Torque Vectoring (by braking) | | [OFF S1] H |

8.2 Shapes and finishes [EST M unless tagged]
- Disc = two-piece: grey/black mottled carbon-ceramic friction ring (matt dark grey, slightly speckled; the official
  wheel photo shows a light grey surface with fine crazing [MEAS: model-page wheels.jpg]) riveted/pinned to a black
  anodised aluminium bell. Friction ring radial width ~ 80 F / ~ 70 R -> inner radius ~125 F / ~110 R.
- Drilling: cross-drilled holes ~Ø5 (black dots in photos), sparse, in short groups along curved lines; ~ 3 holes per
  group, ~ 24 groups per face [MEAS L: official 770 wheel photo and SL side photo, holes counted on partial arcs].
  Internal vanes: curved, ~ 36-40 per disc [EST L].
- 6-pot front caliper: overall length along the chord ~ 300, radial height ~ 110, axial width ~ 120; outboard face
  smooth with a raised rib and the "ASTON MARTIN" script; bridge over the disc at r ~ 215-235.
- 4-pot rear caliper: ~ 230 long, ~ 95 high, ~ 105 wide.
- EPB: a separate small electrically actuated parking caliper on the rear disc, at the rear of the disc (~ 3 o'clock
  seen from the left, about dx = +160, dz = +35 from the wheel centre) [MEAS L: a dark compact unit is visible at the
  trailing edge of the rear disc in the SL side photo;
  separate EPB calipers are normal with fixed 4-pot CCB calipers].

8.3 Caliper clock positions (MEASURED) [MEAS M]
Source image: Wikimedia Commons "2018 Aston Martin DBS Superleggera V12 Automatic 5.2 Side.jpg" (4059 x 1423, true
left side elevation, blue calipers make the caliper pixels separable). Wheel centres from the fitted lug-bolt
circles: front (806.5, 1040.3), rear (3204.1, 1007.3) px -> 2397.8 px = 2805 mm -> 1.1698 mm/px.
Angles measured clockwise from 12 o'clock with the rear of the car on the right (left-side view):
| | Centre angle | Visible span | Centre offset from wheel centre (x rearward, z up) | Radius of caliper pixels |
|---|---|---|---|---|
| Front caliper | 92 deg (exactly behind the axle, "3 o'clock" from the left) | 69...121 deg | dx = +175, dz = -7 mm | 140...221 mm (median 182) |
| Rear caliper | 284 deg (ahead of the axle, 14 deg above horizontal, "9 o'clock" from the left) | 255...309 deg | dx = -158, dz = +38 mm | 130...193 mm (median 169) |
Vehicle frame (both sides, same x/z): front caliper centre (x +175, z 337), rear caliper centre (x 2647, z 382).
Carry-over to the 770 is certain because the brake hardware is identical [OFF S2]. The calipers face each other
(front one trailing, rear one leading).

8.4 Axial positions [EST M from wheel offsets]
- Front: hub face y = +/-880.5; disc friction-ring mid-plane y ~ +/-832 (bell depth ~ 48); caliper spans
  y ~ 775...890; LBJ inboard of the disc at y ~ 775.
- Rear: hub face y = +/-877.5; disc mid-plane y ~ +/-835 (bell depth ~ 43); caliper spans y ~ 785...885.

======================================================================
## 9. Wheels
======================================================================

9.1 Facts
| Item | Value | Source |
|---|---|---|
| Size | 21 in front and rear | [OFF S1, S2] H |
| Rim widths | 9.5J front, 11.5J rear | [OFF S5] (SL, same tyres) H; [REV R7, R8] |
| Offset | ET48 front, ET55 rear | [REV R7, R8] M (two fitment databases agree - but they may share an upstream dataset, so they are not fully independent, and they disagree on PCD/bore/thread; no Aston source for ET found; they also give the SL 20" option 9Jx20 ET48 / 11Jx20 ET55) |
| Design | "new and unique 21" wheel style ... Taking inspiration from the formidable Aston Martin Valkyrie and Victor, this new 21" multi-spoke design"; model page: "inspired by the same lightweight honeycomb perfection as Aston Martin Valkyrie and Victor" | [OFF S2, S3] H |
| Finishes | Satin Silver (standard), Satin Black, Satin Black Diamond Turned (optional) | [OFF S1, S2] H |
| Q options | Q Black DT wheel + tinted lacquer (Red or Smoked; DT wheels only); Q Painted Lightweight Wheel (match to body or graphic colour) | [OFF S1] H |
| Construction | NOT stated for the 770 (the SL's wheels were "forged"). The "Q Painted Lightweight Wheel" option implies a lighter variant exists. | [OFF S1]; forged [EST M] |
| Fixing | 5 bolts; bolt circle measured 124.6 F / 128.7 R mm (mean 126.7) -> PCD 5x128 | [MEAS M, SL side photo]; [REV R7] 5x128, M14x1.5 bolts, 150 N m |
| Conflict: PCD | 5x128 / bore 75.1 (koleso.ee; wheel-sizes.com for DB11; spacer makers list "DB11, DB12 & DBX ... 5x128 PCD, 75.1mm") vs 5x114.3 / 68.1 (tirewheelguide) | 5x128 CHOSEN: matches the photo measurement (5x114.3 would give a 49-px bolt-circle radius, measured 53-55 px) and the DB11-family hub; 5x114.3 is the old VH (2008-2012 DBS) value [REV] |
| Centre bore | 75.1 | [REV R7] M |
| Bolt thread / torque | M14 x 1.5, 150 N m (one database lists M14 x 2.0) | [REV R7] M |
| Centre cap | black cap with the silver Aston Martin wings and a bright bezel ring, Ø ~ 92 over the bezel | [MEAS M: official brakes.jpg, bezel ring at r = 46 mm, section 9.2] |
| TPMS | yes (tyre pressure monitoring standard on SL) | [OFF S6] |

9.2 Spoke geometry (MEASURED from two official model-page photos) [MEAS M for topology and angles, M-L for radii]
Main image (full front-RIGHT wheel, near-frontal, rim lip fits a circle to 0.9 px rms -> almost no perspective):
https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/overlays/engineering-and-performance/brakes.jpg?mw=1920&rev=52e8dcbd59594062a5eddc27a40d634a&hash=D62A7AB1AEEDB8BE8AE842BB2CAF6BAA (980 x 1200).
Cross-checks: the design-tile wheel photo
https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/overlays/design/wheels.jpg?mw=1920&rev=d4441afef5184c3981cf8b4cce827115&hash=2D2C2D064A972CE6C5AE2807BF6C55B1
and the Satin Black DT wheel in Commons "2023 Aston Martin DBS770 Ultimate HCC25.jpg" (same topology).
Method: rim-lip outer edge fitted (centre 476.5, 707.9; r = 370.9 px). Scale ASSUMES the lit lip outer edge is at
r = 282 mm (21" bead seat 266.7 + J-flange 17.3 = 284, minus tyre overlap) -> 0.760 mm/px (+/-2 %). Polar unwraps at
0.25 deg steps counted the bright faces at each radius:
| Radius (mm) | Bright faces counted | Angles in the photo (deg from 12 o'clock) | Lit face width (mm) | Interpretation |
|---|---|---|---|---|
| 46 | continuous ring | - | - | bright bezel of the centre cap (cap Ø ~ 92-95) |
| 53-76 | 10 | 14.6, 49.2, 85.6, 122.4, 159.6, 196.5, 233.1, 269.2, 304.6, 339.6 (pitch 36) | 6-7 (lit ridge; visual ~10) | 10 PRIMARY spokes |
| 84-91 | 10 (broadening) | same | - | start of the Y split |
| 99 | 20 | pairs around each primary | - | Y arms |
| 106-110 | pairs merging | at primary +/- 18 | - | arms of neighbouring spokes meet |
| 114-137 | 10 | 33.9, 69.5, 105.1, 141.1, 177.1, 213.1, 249.4, 285.6, 321.9, 358.0 (pitch 36, offset ~19 from primaries) | 10-12 | 10 SECONDARY spokes on the half-pitch |
| 144-167 | 20 | pairs around each secondary | - | secondary Y split |
| 175-178 | 10 bars ~46 mm long | centred on the PRIMARY directions | radial lit width ~4 (visual ~8) | cross bars closing the middle cells |
| 190-274 | 20 | 7.5, 24.2, 43.2, 59.9, 78.8, 95.8 ... (alternating 17/19 deg: +/-9.5 about each secondary) | 3.7-4.1 (lit; visual ~7) | 20 RIM spokes, straight, almost radial |
| 272-282 | continuous | - | - | rim lip (inner edge ~272, outer ~282) |

Topology for code (k = 0..9, primary spoke k at angle 36k; all radii in mm):
| Element | Count | Angle | Radius span | Section (face width x depth) |
|---|---|---|---|---|
| Centre cap + bezel | 1 | - | 0-47 | black cap, silver wings badge, bright bezel ring |
| Primary spokes | 10 | 36k | 47-92 | ~10 x ~35, tapering |
| Primary Y arms | 20 | from 36k (r 92) to 36k +/- 18 (r 110) | 92-110 | ~8 x ~30 |
| Secondary spokes | 10 | 36k + 18 | 110-142 | ~11 x ~30 |
| Secondary Y arms -> rim spokes | 20 | from 36k + 18 (r 142) to 36k + 18 +/- 9.5 (r 190), then straight to the rim | 142-272 | ~7 x ~25 (deepening towards the rim barrel) |
| Cross bars | 10 | centred on 36k, joining the rim spokes at 36k - 8.5 and 36k + 8.5 | at r 176 | ~8 radial x ~20 deep |
| Inner cells (5-sided) | 10 | centred 36k + 18 | 47-110 | bounded by cap, 2 primary spokes, 2 arms |
| Middle cells (6-sided) | 10 | centred 36k | 92-172 | inside each primary Y: 2 arms, 2 secondary spokes' arms, 2 rim-spoke stubs, cross bar |
| Outer cells A (long) | 10 | centred 36k + 18 | 146-272 | between the two rim spokes of one secondary Y |
| Outer cells B (shorter) | 10 | centred 36k | 180-272 | above each cross bar |
| Lug bolts | 5 | under alternate inner cells (every 72 deg) | r 64 | PCD 128 |
Spoke faces are flat (machined bright on the Diamond Turned finish); the sides fall steeply into deep pockets, so
the cells read as a honeycomb of deep wells (depth ~ 25-40 [EST L]). The whole face is dished: centre/cap plane
~ 15-25 mm (front 9.5J) and ~ 25-35 mm (rear 11.5J) inboard of the rim lip [EST L].
Finish map: Satin Silver = whole face satin silver; Satin Black = whole wheel satin black; Satin Black Diamond Turned
= black wells and sides with the flat spoke faces and the rim lip face machined bright (HCC25 photo) [OFF S1, S2 +
MEAS]. Q options add tinted lacquer over DT (red or smoked) or body-colour paint [OFF S1].

9.3 Rim [EST M from ETRTO J-profile]
- Bead seat Ø 533.4; flange (J) height 17.3; flange outer Ø ~ 568; visible lip ~ 8 wide radially.
- Width between flanges 241.3 (9.5J) / 292.1 (11.5J); overall rim width ~ 265 / ~ 316.
- Barrel inner Ø ~ 500 at the brake side (clears the 410 disc + caliper: 410/2 + ~30 caliper bridge = 235 < 250).
- Rim centreline y = +/-832.5 F, +/-822.5 R; outer bead seat at y = +/-953 F, +/-968.5 R; inner at +/-712 F, +/-676.5 R.

9.4 SL wheels (for contrast; NOT on the 770): 21" forged Y-spoke (5 Y-spokes, i.e. 10 arms) standard, Lightweight
Twin Spoke forged option [OFF S5, S6].

======================================================================
## 10. Tyres
======================================================================

| Item | Front | Rear | Source |
|---|---|---|---|
| Make / pattern | Pirelli P Zero (current catalogue: P ZERO (PZ4)) | same | [OFF S1, S2; S8] H |
| Size | 265/35 ZR21 | 305/30 ZR21 | [OFF S1, S2] H |
| Load / speed index | (101Y) XL | (104Y) XL | [OFF S8] H |
| OE marking (moulded on the sidewall) | "A7A" (SL press 2018: "bespoke 'A7' Pirelli P-Zeros") | same | [OFF S8, S5] H; no other Aston uses these two sizes, so A7/A7A identifies the DBS |
| Construction | specific construction and compound for the DBS; noise-absorbing foam inside (PNCS) | same | [OFF S5]; [REV Autocar: "filled with PNCS noise-cancelling material"] |
| Sidewall graphics | raised "P ZERO" and "PIRELLI" logos, size "265/35 ZR21 (101Y)" seen on the 770 photos | "305/30 ZR21" | [MEAS: Commons HCC25 crop, SL side photo, official wheel photo "P ZERO" visible] H |
| Diameter / radii | see 2.3: free Ø 718.9, loaded radius ~344, rolling radius ~354 | free Ø 716.4, loaded ~344-350, rolling ~353 | [MEAS/EST] |
| Measured loaded radius | 342 mm (front) / 350 mm (rear) from the SL side photo (ground line to fitted wheel centre, +/-8) | | [MEAS M] |
| Cold pressures | 2.6 bar (38 psi) | 2.8 bar (41 psi) | [REV R7, R8] M |
| Winter | Pirelli Winter Sottozero Serie II 265/35R21 101W / 305/30R21 104W, A7A | | [OFF S8] |
| Tread | asymmetric P Zero pattern: 4 circumferential grooves (2 wide inner, narrow outer shoulder groove), solid outer shoulder blocks | | [EST M, P Zero PZ4 pattern] |

======================================================================
## 11. Hubs, bearings, electronic chassis systems, mass data
======================================================================

| Item | Value | Source |
|---|---|---|
| Hubs | flanged hub-bearing units (double-row angular-contact, sealed), 5 M14x1.5 studs-holes for bolts, pilot Ø 75.1 | [EST M]; bore [REV R7] |
| Front | non-driven, bolted to the knuckle, ABS tone ring/encoder | [EST M] |
| Rear | driven: splined hub, outer CV joint, halfshaft from the transaxle | [OFF S1 rear drive] [EST M] |
| Differential | mechanical limited-slip, at the rear (transaxle) | [OFF S1, S2] H |
| Stability systems | DSC, ABS, EBD, EBA, TC, HBA, PTC (Positive Torque Control), DTV (Dynamic Torque Vectoring by braking individual wheels) | [OFF S1] H; DTV description [OFF S5] |
| DSC modes | can be relaxed or switched off | [OFF S5] |
| TPMS | yes | [OFF S6] |
| Weight distribution | 51:49 (Coupe), 50:50 (Volante) | [OFF S1] H |
| Ride height | ground clearance 120 mm ex air dam, 90 mm at the air dam | [OFF S1] H |
| Unsprung mass | not published. EST per corner: front ~50 kg (wheel ~12.5, tyre ~12.5, CCB disc+bell ~7.5, 6-pot caliper+pads ~5, knuckle ~6, hub-bearing ~3, 1/2 links/damper/spring ~3.5); rear ~58 kg (wheel ~14, tyre ~14, disc ~6.5, caliper ~4, EPB ~1, knuckle ~6, hub ~3.5, 1/2 halfshaft ~4, 1/2 links ~5) | [EST L] |
| CCB benefit | "Lower unsprung mass versus a steel system" | [OFF S4] |

======================================================================
## 12. Animation data
======================================================================

| Quantity | Value | Basis |
|---|---|---|
| Rolling radius | 0.354 m front, 0.353 m rear (use 0.354 for both) | [EST M, 2.3] |
| Wheel speed | omega = v / 0.354: 10 km/h = 7.85 rad/s (75 rpm); 50 km/h = 39.2 rad/s (375 rpm); 100 km/h = 78.5 rad/s (749 rpm); 200 km/h = 157 rad/s (1499 rpm); 340 km/h (Vmax) = 267 rad/s (2548 rpm) | [MEAS arithmetic] |
| Wheel spin direction | forward travel (towards -x): the top of the wheel moves towards -x, i.e. angular velocity vector along -Y (negative rotation about +Y, right-hand rule) on both sides | frame convention |
| Steering | road-wheel angle = handwheel / 13.09; handwheel max +/-420 deg; inner 37 deg / outer 28 deg at full lock (Ackermann) | 7.3 |
| Steering pivot | steering axis through LBJ (-10, 775, 150) and UBJ (+35, 705, 560) right side | 4.2 [EST L] |
| Suspension travel | bump 55, rebound 65 (wheel centre), front and rear | [EST L] |
| Body motions | roll gradient ~ 1.5 deg/g; pitch ~ 1.0 deg under 1 g braking; squat ~ 0.5 deg under full throttle | [EST L, stiff GT on adaptive dampers] |
| Damper modes | GT / Sport / Sport Plus: scale damper rate (or animation bounce damping) ~ 1.0 / 1.3 / 1.6 | [EST L, qualitative] |
| Brake discs | rotate with the wheels; calipers fixed to the knuckles (front caliper steers with the wheel) | |
| Rear EPB | static | |
| Ride height | body static; wheel centres at z = 344 | 2.4 |

======================================================================
## Part list
======================================================================
Proposed registry entries for everything in this scope. "Visible" = visible on the assembled car without X-ray
(through the wheel spokes counts as visible). Positions in the frame of this report; L/R pairs share one entry.

| id | name | category | zone | visible | description | key facts |
|---|---|---|---|---|---|---|
| body-structure | Bonded aluminium body structure | structure | chassis | no | The glued-and-riveted aluminium tub of pressings, extrusions and castings that every other part bolts to; it carries all loads and crash energy. | DB11-family architecture; ~34-35 kN m/deg [REV/EST]; 770: +3 % torsional [OFF] |
| front-crash-structure | Front bumper beam and crash cans | structure | chassis | no | An extruded aluminium beam on two crush boxes that fold progressively in a frontal impact before the rails are loaded. | x -860...-640; y +/-430 cans [EST] |
| front-rails | Front longitudinal rails | structure | chassis | no | Extruded aluminium rails from the bulkhead to the nose that carry the front subframe, engine mounts and crash loads. | y +/-430 (lower), +/-720 (upper) [EST] |
| front-towers | Front suspension towers | structure | chassis | no | Cast aluminium nodes that take the damper top mounts and upper wishbone pivots. | x ~0...+120, z up to ~760 [EST] |
| front-subframe | Front subframe / front cross member (770 enhanced) | structure | chassis | no | A welded aluminium frame under the engine that carries the lower wishbones, rack and anti-roll bar; strengthened on the 770 for 25 % more front-end lateral stiffness. | "enhanced front cross member" [OFF]; "beefed up front subframe" [REV evo] |
| underbonnet-brace | Under-bonnet cross brace | structure | engine-bay | no (bonnet open: yes) | A black tube tying the two front suspension towers together over the engine so the towers cannot move apart under cornering load. | black finish [OFF SL spec] |
| sills | Sills (side rails) | structure | chassis | no | Large multi-cell aluminium extrusions along each side under the doors; the main members resisting twist and side impact. | x +1000...+2350, z 130...330 [EST] |
| floor-tunnel | Floor pan and transmission tunnel | structure | chassis | no | Bonded aluminium floor sheets and the central tunnel that houses the torque tube and carbon prop shaft. | tunnel y +/-160 [EST] |
| cross-car-beam | Cross-car beam (steering column support) | structure | interior | no | The beam behind the dashboard that holds the steering column; on the 770 the column is bolted to it solidly instead of through rubber isolators. | "new solid mounted steering column" [OFF] |
| rear-towers | Rear suspension towers | structure | chassis | no | Cast aluminium nodes over the rear wheels that take the rear damper top mounts. | x ~+2700...+2900 [EST] |
| rear-subframe | Rear subframe | structure | chassis | no | A welded aluminium frame, bushed to the body, carrying the multi-link suspension and the rear transaxle mounts. | DB11 AMR stiffer bushes [REV]; SL new bush geometry [OFF] |
| rear-undertray | Rear undertray (shear panel) | structure | underbody | yes (from below) | A flat aluminium panel bolted across the underside at the rear that closes the subframe box and stiffens it in plan; thicker on the 770. | "thicker rear sheer panel undertray" [OFF] |
| rear-crash-structure | Rear bumper beam and crash cans | structure | chassis | no | Extruded aluminium beam and crush boxes absorbing rear impacts. | x ~+3700 [EST] |
| subframe-mounts | Subframe mounts and bushes | structure | chassis | no | Bolted, partly rubber-bushed joints between the subframes and the body that filter noise while locating the suspension. | 4-6 per subframe [EST] |
| front-lower-wishbone | Front lower wishbone | suspension | chassis | partly (through spokes) | Forged aluminium A-arm that locates the bottom of the front upright and carries the coil-over load. | forged [OFF SL]; pivots x -230/+220 [EST] |
| front-upper-wishbone | Front upper wishbone | suspension | chassis | no | Shorter forged aluminium A-arm locating the top of the upright; its length and angle set camber change in roll. | UBJ z ~560 [EST] |
| front-upright | Front upright (knuckle) | suspension | chassis | partly | Aluminium upright carrying the hub bearing, caliper (at the rear of the disc) and steering arm; it pivots on the two ball joints when steered. | KPI ~9.7 deg, caster ~6.3 deg [EST] |
| front-hub | Front hub and bearing | suspension | chassis | partly | Sealed double-row bearing unit with a flanged hub onto which the disc bell and wheel are bolted. | 5 x M14x1.5 on 128 PCD, pilot 75.1 [REV/MEAS] |
| front-coilover | Front adaptive damper and coil spring | suspension | chassis | no | Bilstein-type adaptive damper inside a steel coil spring; the damper's valve is changed electronically many times a second (Skyhook control). | ADS, GT/Sport/Sport+ [OFF]; spring carried over from SL [REV] |
| front-arb | Front anti-roll bar and drop links | suspension | chassis | no | Steel torsion bar linking the left and right lower wishbones to reduce body roll. | present [OFF]; Ø ~28 [EST] |
| rear-upper-arm | Rear upper control arm | suspension | chassis | no | A-arm locating the top of the rear upright. | multi-link [OFF] |
| rear-lower-front-link | Rear lower front link | suspension | chassis | no | Lower lateral link ahead of the axle; with the other links it controls camber and toe as the wheel moves. | [EST] |
| rear-spring-link | Rear lower spring link | suspension | chassis | no | Lower link behind the axle that carries the rear coil-over and anti-roll bar drop link. | [EST] |
| rear-toe-link | Rear toe link | suspension | chassis | no | Short link behind the axle that fixes the rear wheel's steer angle, giving slight toe-in under load for stability. | Aston's first multi-link was the DB11 [REV] |
| rear-upright | Rear upright (hub carrier) | suspension | chassis | partly | Aluminium carrier holding the driven hub bearing, the 4-piston caliper ahead of the axle and the parking caliper. | caliper at 284 deg [MEAS] |
| rear-hub | Rear hub and bearing | suspension | chassis | partly | Driven flanged hub splined to the halfshaft's outer joint. | PCD 128 [MEAS/REV] |
| rear-coilover | Rear adaptive damper and coil spring | suspension | chassis | no | Adaptive damper and coil spring for each rear wheel, same control system as the front. | Skyhook ADS [OFF] |
| rear-arb | Rear anti-roll bar and drop links | suspension | chassis | no | Steel bar linking the rear spring links to limit roll and tune the balance. | present [OFF]; Ø ~22 [EST] |
| halfshafts | Rear halfshafts | suspension | underbody | no | Shafts with constant-velocity joints carrying drive from the rear transaxle's limited-slip differential to the rear hubs. | mech LSD [OFF] (shared with the powertrain report) |
| steering-rack | Steering rack with EPAS motor | steering | chassis | no | Rack-and-pinion gear on the front subframe, with an electric motor adding assistance that falls as speed rises. | 13.09:1, 2.27 turns (770) [OFF]; ahead of axle [EST] |
| tie-rods | Tie rods | steering | chassis | no | Rods from the rack ends to the steering arms that turn the front wheels. | ~390 long [EST] |
| steering-shaft | Steering intermediate shaft | steering | engine-bay | no | Shaft with two universal joints linking the column to the rack pinion past the engine. | LHD left / RHD right |
| steering-column | Steering column (solid-mounted) | steering | interior | no | The column under the dash carrying the steering wheel; the 770 mounts it rigidly to sharpen feedback. | "Rejecting isolation" [OFF] |
| front-disc | Front carbon-ceramic brake disc | brakes | chassis | yes | Ventilated, cross-drilled carbon-ceramic ring on an aluminium bell; turns kinetic energy into heat and stays stable up to ~800 deg C. | 410 x 38 [OFF]; Brembo [REV] |
| rear-disc | Rear carbon-ceramic brake disc | brakes | chassis | yes | Smaller ventilated carbon-ceramic disc for each rear wheel. | 360 x 32 [OFF] |
| front-caliper | Front 6-piston caliper | brakes | chassis | yes | Fixed caliper with three pistons each side squeezing the pads onto the disc; sits behind the axle. | 6-pot [OFF]; black std, 5 option colours [OFF]; clock 92 deg [MEAS] |
| rear-caliper | Rear 4-piston caliper | brakes | chassis | yes | Fixed 4-piston caliper ahead of the rear axle. | 4-pot [OFF]; clock 284 deg [MEAS] |
| brake-pads | Brake pads | brakes | chassis | no | Friction pads matched to the ceramic discs, two per caliper. | [EST] |
| epb-caliper | Electric parking brake caliper | brakes | chassis | partly | Small motor-driven caliper on each rear disc that holds the car when parked. | EPB [OFF]; separate unit [MEAS L] |
| brake-hydraulics | Brake master cylinder, booster, lines and DSC/ABS unit | brakes | engine-bay | no | Pedal-driven master cylinder and booster (tuned for a short, firm pedal) and the electronic valve block that runs ABS, stability control and torque vectoring. | [OFF SL] firmer pedal; DSC/ABS/EBD/TC/DTV [OFF] |
| wheel-speed-sensors | Wheel speed sensors | electronics | chassis | no | One sensor per hub reading a magnetic encoder ring; feeds ABS, DSC, TC and the damper control. | [EST] |
| front-wheel | Front 21" wheel | wheels | exterior | yes | 21 x 9.5J honeycomb "multi-spoke" wheel: 10 spokes from the hub branching into a 20-spoke web at the rim. | ET48 [REV]; Satin Silver std [OFF] |
| rear-wheel | Rear 21" wheel | wheels | exterior | yes | Wider 21 x 11.5J version of the same design for the driven rear axle. | ET55 [REV] |
| centre-caps | Wheel centre caps | wheels | exterior | yes | Black caps with the Aston Martin wings covering the hub. | Ø ~92 over the bezel [MEAS M] |
| wheel-bolts | Wheel bolts | wheels | exterior | partly | Five bolts per wheel clamping the wheel to the hub. | M14x1.5, 150 N m [REV] |
| front-tyre | Front tyre | tyres | exterior | yes | Pirelli P Zero 265/35 ZR21 (101Y) XL made for the DBS (A7A marking), with sound-absorbing foam inside. | free Ø 718.9 [MEAS] |
| rear-tyre | Rear tyre | tyres | exterior | yes | Pirelli P Zero 305/30 ZR21 (104Y) XL, A7A, wider to put the V12's 900 N m down. | free Ø 716.4 [MEAS] |
| tpms-valves | Tyre valves with pressure sensors | wheels | exterior | partly | Valve stems carrying the tyre-pressure sensors. | TPMS std [OFF SL] |

======================================================================
## Reference images
======================================================================

| # | URL | Shows | View | Resolution | Measurement use |
|---|---|---|---|---|---|
| I1 | https://upload.wikimedia.org/wikipedia/commons/8/8d/2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Side.jpg (Commons file page: https://commons.wikimedia.org/wiki/File:2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Side.jpg) | DBS SUPERLEGGERA (not 770), grey, blue calipers, 21" Y-spoke wheels | true left side elevation | 4059 x 1423 | BEST for measurement: wheelbase scale 1.170 mm/px; caliper clock positions, bolt circle, loaded radius (section 8.3). Wheels and calipers are SL colours, brake hardware identical to the 770 |
| I2 | https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/overlays/design/wheels.jpg?mw=1920&rev=d4441afef5184c3981cf8b4cce827115&hash=2D2C2D064A972CE6C5AE2807BF6C55B1 | OFFICIAL 770 wheel close-up (silver face, teal-lit), CCB disc with drilled holes, P ZERO sidewall | near-frontal wheel, upper half + centre | 980 x 1200 | spoke topology and relative radii (section 9.2) |
| I3 | https://upload.wikimedia.org/wikipedia/commons/f/f0/2023_Aston_Martin_DBS770_Ultimate_HCC25.jpg | 770 Coupe, silver, Satin Black Diamond Turned wheels, red caliper glimpse, tyre size legible | 3/4 front-left | 5457 x 2862 | wheel finish and topology; not for dimensions |
| I4 | https://upload.wikimedia.org/wikipedia/commons/8/85/2023_Aston_Martin_DBS_770_Ultimate_HCC24.jpg | 770 VOLANTE, satin grey, Satin Black wheels | 3/4 front-right | 7034 x 3894 | finish reference only |
| I5 | https://upload.wikimedia.org/wikipedia/commons/5/54/2023_Aston_Martin_DBS_770_Ultimate_Coupe.jpg | 770 Coupe, silver with red stripe, black wheels | high 3/4 front-left | 4302 x 3227 | front track/stance impression |
| I6 | https://upload.wikimedia.org/wikipedia/commons/9/97/Aston_Martin_DBS_770_Ultimate.jpg | 770 Coupe, white, carbon roof | high front (near plan) | 3500 x 2333 | front stance, tyre width vs body |
| I7 | https://upload.wikimedia.org/wikipedia/commons/0/0e/2023_Aston_Martin_DBS_Superleggera_770_Ultimate_Auto_1.jpg | 770 (title) | not inspected | 13506 x 10128 | unknown, very high resolution |
| I8 | Official press gallery (27 images, 1500 px, e.g. https://media.astonmartin.com/wp-content/uploads/2023/01/1f02ecce2a1246f6d8473bfab1b30b5a-1500x1000.jpg and https://media.astonmartin.com/wp-content/uploads/2023/01/01247cbcedfbb3699aa9169f322deba6-1500x1000.jpg; list on the archived release, source S2) | official 770 Coupe and Volante studio/road photos | various | 1500 x 1000 (originals larger via download?picid=83762...83847) | media.astonmartin.com refused connections during this session; not inspected (re-checked 2026-10-25: still connection refused) |
| I11 | https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/overlays/engineering-and-performance/dynamics-01.jpg?mw=1920&rev=5ae161d9677543e5a2cbdaa78daf8b3c&hash=1054B6657179BE394A3F7735F4ADEFF1 | official 770 Coupe head-on, front splitter, wheels/tyres at the edges | front elevation (slight perspective) | 980 x 1200 | track/stance impression; front view of tyre stance |
| I9 | https://www.carscoops.com/2023/01/aston-martin-dbs-770-ultimate-debuts-with-an-760-hp-v12-and-gorgeous-21-inch-wheels/ | press photos re-hosted (27) | various | ~1600-2000 | backup copy of the official gallery |
| I10 | https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/overlays/engineering-and-performance/brakes.jpg?mw=1920&rev=52e8dcbd59594062a5eddc27a40d634a&hash=D62A7AB1AEEDB8BE8AE842BB2CAF6BAA (archived tile page: https://web.archive.org/web/2024/https://www.astonmartin.com/en/models/dbs-770-ultimate/models-overlay-page---engineering-tile-5?m=1) | OFFICIAL 770 front-right wheel, complete, silver face, drilled CCB disc visible through the cells, black caliper behind the hub at the rear of the disc, P ZERO sidewall | near-frontal wheel (rim circle rms 0.9 px) | 980 x 1200 | BEST for wheel design: spoke counts, angles and radii (section 9.2) |

======================================================================
## Gaps and estimates
======================================================================

Not found (and why it matters):
1. Suspension hardpoints, alignment settings, spring rates, anti-roll bar sizes, damper strokes and wheel travel:
   never published for the DB11/DBS family; no workshop manual or parts diagram for the 2018+ DBS was reachable
   (Eurospares redirects; Aston parts portals need login). Sections 4.2, 5.2, 6 and 12 give ENGINEERING ESTIMATES
   (L) that are self-consistent with the official wheel/track/ride-height data. Replace if a parts diagram is found.
2. Rear multi-link count: only "multi-link" (official) and "double wishbones plus an additional link" (Motor Sport,
   DB11). The 5-element layout (upper A-arm, 2 lower links, toe link) is an interpretation (M-L).
3. Steering rack position (ahead of/behind the axle) and EPAS supplier: estimated (front steer, rack-mounted motor).
4. 770 front cross member and rear undertray: shape, thickness and material change are not published; only the
   effect (+25 % local front-end lateral stiffness, +3 % torsional). Shapes in 3.3/3.4 are estimates.
5. Absolute torsional stiffness of the SL/770: not published; DB11 coupe 34 kN m/deg (PistonHeads) used as the base.
6. Body material shares by mass: not published (estimate given in 3.4).
7. Wheel construction (forged vs cast/flow-formed) and wheel mass for the 770: not stated; "Q Painted Lightweight
   Wheel" exists. Spoke radii scaled from an image with an assumed 282-mm lit rim-lip edge (corrected from "262-mm rim junction" to match section 9.2) (L).
8. PCD conflict 5x128 vs 5x114.3: resolved in favour of 5x128 by photo measurement (126.7 mm measured) and the
   DB11-family fitment data; bolt thread M14x1.5 vs M14x2.0 unresolved (M14x1.5 chosen, matches koleso.ee).
9. Lock-to-lock 2.27 (770 sheet) vs 2.4 (SL page) and turning circle 12 vs 12.4 m: both official; animation uses
   a compromise (7.3).
10. CG height, unsprung masses, roll/pitch gradients, tyre loaded/rolling radii: estimated (2.2, 2.3, 11, 12). The
    side-photo check (loaded radius 342 F / 350 R mm) supports the 344 mm estimate.
11. Disc drilling pattern counts and internal vane counts: rough (L).
12. EPB: official "Electric Park Brake"; the separate rear parking caliper is inferred from one photo (L).
13. No 770 owner's guide/handbook was found online (it would give tyre pressures, bolt torque and jacking points);
    pressures and torque come from fitment databases (M).
14. Measured road-test data (Car and Driver etc.) were not retrieved: the shared web-search budget for this run was
    exhausted before those searches, so kerb weight as tested, braking distances and skidpad figures are missing.
15. Press images on media.astonmartin.com could not be inspected (server refused connections); an official 770
    side-elevation with calipers would let the 8.3 measurement be repeated on the 770 itself.

Estimates used, with basis: loaded radius 344 (tyre vertical stiffness ~300-320 N/mm, confirmed by photo);
rolling radius 354 (free radius minus 1/3 deflection); lock angles (ratio x turns and Ackermann from the turning
circle); hardpoints (package constraints: 21" rim barrel Ø ~500, 410 disc, ET48/ET55, ground clearance 120);
spring rates (ride frequency 1.35/1.45 Hz); torsional stiffness 35 kN m/deg (34 x 1.03).

======================================================================
## Verification (2026-10-25)
======================================================================

Independent check of the key claims. Note: web.archive.org and media.astonmartin.com refused connections on the check date,
so S2/S3/S5/S6/S7 archive links could not be reopened; live official mirrors were used instead where they exist.
The shared web-search budget was used up during this check, so no further sources could be found by search; only
direct URLs were fetched.

| Claim | Verdict | Evidence URL |
|---|---|---|
| 770 production: 499 = 300 Coupes + 199 Volantes; production Q1 2023, deliveries Q3 2023 | confirmed | https://www.astonmartin.com/en-us/our-world/news/2023/1/18/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martin-s-super-gt-flagship ; https://www.supercars.net/blog/the-aston-martin-dbs-770-ultimate |
| Announcement date 18 Jan 2023 (not 2022) | confirmed (press release dated 18 Jan 2023) | https://www.astonmartin.com/en-us/our-world/news/2023/1/18/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martin-s-super-gt-flagship |
| Front-end lateral stiffness +25 % via enhanced front cross member and thicker rear undertray | confirmed | S1 PDF (re-read) ; https://www.astonmartin.com/en-us/models/brochures/dbs-770-ultimate-brochure |
| Global torsional stiffness +3 % | confirmed | https://www.astonmartin.com/en-us/our-world/news/2023/1/18/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martin-s-super-gt-flagship |
| 770 steering 13.09:1, 2.27 turns, solid-mounted column, electrical assistance | confirmed (S1; column also in press release and brochure) | S1 PDF ; https://www.astonmartin.com/en-us/models/brochures/dbs-770-ultimate-brochure |
| SL 2.4 turns lock to lock, 12.4 m turning circle (770 sheet 12 m) | confirmed | https://www.astonmartin.com/en/our-world/news/2018/6/26/introducing-the-new-dbs-superleggera-two-illustrious-names-one-magnificent-super-gt |
| Suspension layout (forged double wishbones F, multi-link R, coils, ARBs F/R, ADS Skyhook, GT/Sport/Sport Plus) | confirmed | same SL press kit mirror ; S1 PDF |
| 770 discs same as SL: 410x38 F, 360x32 R CCB | confirmed | https://www.astonmartin.com/en-us/our-world/news/2023/1/18/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martin-s-super-gt-flagship |
| 6-piston front, 4-piston rear calipers | confirmed | S1 PDF ; SL press kit mirror ; https://www.6thgearautomotive.com/?p=46587 |
| 770 caliper colours: Black painted std; Grey, Yellow, Red, Vivid Orange, Bronze; Q 4 more | confirmed | S1 PDF |
| SL caliper colours: Dark Anodised std; Black, Red, Grey, Yellow | confirmed | SL press kit mirror |
| Tyres Pirelli P Zero 265/35 R21 F, 305/30 R21 R | confirmed | 770 press release mirror ; https://www.evo.co.uk/aston-martin/dbs/770-ultimate |
| Pirelli P ZERO (PZ4) 265/35ZR21 XL (101Y), 305/30ZR21 XL (104Y), ASTON MARTIN A7A | confirmed | https://www.pirelli.com/tyres/en-gb/car/catalogue/size/265_35-r21/aston-martin ; https://www.pirelli.com/tyres/en-gb/car/catalogue/size/305_30-r21/aston-martin |
| Rim widths 9.5J F / 11.5J R (SL, 'A7' tyres) | confirmed (SL; carry-over to 770 still EST) | SL press kit mirror |
| Wheel offsets ET48 F / ET55 R | confirmed by two third-party databases only (not OEM; possibly common upstream) - kept M | https://koleso.ee/en/valuveljed/aston-martin/dbs-superleggera/77/am7-2018-2023/126 ; https://tirewheelguide.com/sizes/aston-martin/dbs-superleggera/2022/ |
| PCD 5x128, bore 75.1, M14x1.5, 150 N m | unverifiable (databases conflict: koleso.ee 5x128/75.1/M14x1.5/150 N m vs tirewheelguide 5x114.3/68.1/M14x2.0; no OEM source reachable). Photo-measurement arithmetic re-checked: 114.3 mm -> 48.9 px, 128 mm -> 54.7 px at 1.1698 mm/px, measured 53-55 px, so 5x128 remains the better-supported choice (M) | koleso.ee and tirewheelguide URLs above |
| 770 wheel finishes Satin Silver std, Satin Black, Satin Black DT; Valkyrie/Victor-inspired multi-spoke | confirmed | 770 press release mirror ; S1 PDF |
| 770 wheel spoke topology (10 primary -> 20 rim spokes, cross bars) | confirmed visually at topology level (image re-downloaded, 980 x 1200; ~10 inner cells and ~20 rim spokes visible); radii not re-measured | https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/overlays/engineering-and-performance/brakes.jpg?mw=1920&rev=52e8dcbd59594062a5eddc27a40d634a&hash=D62A7AB1AEEDB8BE8AE842BB2CAF6BAA |
| Caliper clock positions 92 deg / 284 deg (SL photo) | unverifiable (image exists, 4059 x 1423 per Commons; not re-measured); offsets arithmetic consistent (atan(38/158) = 13.5 deg above horizontal) | https://commons.wikimedia.org/wiki/File:2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Side.jpg |
| Tracks 1665 F / 1645 R (SL) | confirmed for SL; 770 carry-over remains EST | SL press kit mirror |
| 770 dimensions L 4715, W 2145, H 1285, WB 2805, overhangs 915/995, GC 120/90 | confirmed (S1 does not say whether 2145 includes mirrors) | S1 PDF |
| 770 EU kerb 1845 Coupe / 1945 Volante; 51:49 / 50:50 | confirmed | S1 PDF ; https://www.evo.co.uk/aston-martin/dbs/770-ultimate |
| SL EU kerb 1845 kg; 1799 kg lightweight wet kerb | unverifiable (S6 archive unreachable; SL press kit gives dry 1693 only) | SL press kit mirror |
| SL rides 5 mm lower than DB11, increased cambers, new bush geometry | confirmed | SL press kit mirror |
| DB11 torsional rigidity 34 coupe / 22 Volante "kN/degree" | confirmed (as reported by PistonHeads; units as printed there) | https://www.pistonheads.com/news/driven/aston-martin-db11-volante-driven/37564 |
| DB11 Bilstein adaptive dampers | confirmed (DB11 only) | https://www.autocar.co.uk/car-news/motor-shows-geneva-motor-show/aston-martin-db11-video-analysis-full-tech-details-prices-and |
| 770 springs carried over, dampers retuned, beefed-up crossmember, stronger undertray | confirmed | https://www.motoringresearch.com/car-reviews/aston-martin-dbs-770-ultimate-review/ |
| Extruded bonded aluminium structure + composite panels; SL 72 kg lighter than DB11, dry 1693 kg | confirmed | SL press kit mirror ; S1 PDF |
| EPB; DSC, ABS, EBD, EBA, TC, HBA, PTC, DTV | confirmed | S1 PDF ; SL press kit mirror |
| Hub-face y = +/-880.5 F, +/-877.5 R | confirmed arithmetic (1665/2+48, 1645/2+55); inherits M from ET | derived |
| SL downforce 60 F + 120 R = 180 kg; PNCS foam tyres | confirmed | https://www.autocar.co.uk/car-news/new-cars/2018-aston-martin-dbs-superleggera-revealed-ferrari-812-competitor |
| Brembo disc maker | unverifiable - the cited 6thgear page does not mention Brembo; lowered to L | https://www.6thgearautomotive.com/?p=46587 |
| DB11 multi-link = wishbones + additional link; 15 % stiffer than DB9; HFQ panels | confirmed | https://www.motorsportmagazine.com/archive/article/august-2016/54/aston-martin-db11/ ; https://autozine.org/Archive/Aston/old/DB11.html ; https://www.gov.uk/government/case-studies/new-aston-martin-db11-features-uk-firms-low-carbon-innovation |
| 770 sill: "2x2 twill carbon sill element" | corrected (press release says "A new carbon fibre sill element"; 2x2 twill comes from the S1 Lower Body Package) | 770 press release mirror ; S1 PDF |
| Knuckle LBJ-UBJ length ~430 | corrected to ~420 (418 from the listed hardpoints) | derived |
| Gaps 7 "assumed 262-mm rim junction" | corrected to 282 mm (internal inconsistency with 9.2) | derived |
| Front damper motion ratio 0.85 vs listed hardpoints | flagged: hardpoints give ~0.77 (spring ~51 N/mm instead of 42); left as EST with note | derived |

Arithmetic re-checked and correct: overhang sum 915+2805+995 = 4715; axle loads 941/904 kg and 4.62/4.43 kN; CG x = 1374;
tyre diameters 718.9/716.4 and circumferences 2258.5/2250.6; lock angles (2.27 turns -> +/-31.2 deg, 2.4 -> +/-33.0 deg;
Ackermann outer/inner 28.6/38.8 deg at 12.0 m and 27.5/37.1 deg at 12.4 m, using the radius to the outer tyre edge);
KPI 9.7 deg, caster 6.3 deg, trail 27 mm, scrub +32 mm from the 4.2 points; tie rod ~390; wheel speeds (340 km/h ->
267 rad/s, 2548 rpm); ride frequencies 1.35/1.46 Hz; rim bead-seat positions; image scale 282/370.9 = 0.760 mm/px.
Links spot-checked (2026-10-25): S1 PDF 200; S2 live mirror 200; S4 200; S5 live mirror 200; S8 x2 200; R1-R9 all 200;
gov.uk, Motor Sport, Autocar SL, 6thgear 200 (6thgear does not support the Brembo quote); I2, I10, I11 200 (official
images); I1, I3, I4, I5, I6, I7 Commons file pages exist with the stated resolutions (direct upload.wikimedia.org
requests were rate-limited, HTTP 429, not dead); web.archive.org links (S2, S3, S5, S6, S7) not reachable from the
check environment (connection refused), not judged dead; S3 live tiles 404 and the live 770 model URL now serves
Vanquish content; I8 media.astonmartin.com connection refused.

Summary: the report's 770-specific claims hold up well against the official spec sheet (S1, re-read in full), the live
copy of the 18 Jan 2023 press release and the US brochure page: production split and timing, +25 % front-end lateral
and +3 % torsional stiffness, the solid-mounted column, 13.09:1 / 2.27 turns, the unchanged 410x38 / 360x32 CCB with
6-/4-piston calipers, caliper and wheel finishes, tyres, dimensions and masses are all confirmed. The SL comparison
values (2.4 turns, 12.4 m, tracks 1665/1645, 9.5J/11.5J rims, 'A7' tyres, 4712/2146/1280, caliper colours) are
confirmed from a live official copy of the 2018 SL press kit, which also replaces the unreachable archived S5/S6 links.
Corrections were small: the Brembo disc attribution is not supported by its cited page (lowered to L), the sill wording
was over-specified, the knuckle length, a stale 262-mm figure in Gaps and the front motion ratio were internally
inconsistent, the "+3 mm from the splitter" reason is an inference, and the two fitment databases are not proven
independent. Still unverifiable: the SL EU kerb weight 1845 / 1799 kg (S6 only), the 770 model-page tile wording
(S3), and the wheel fixing data (PCD 5x128 / bore 75.1 / M14x1.5 / 150 N m), where third-party sources conflict and no
OEM document could be reached; 5x128 remains the better-supported choice on the photo measurement.
