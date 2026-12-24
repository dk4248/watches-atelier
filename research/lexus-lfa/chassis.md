# LEXUS LFA (LFA10, 2010-2012): STRUCTURE, SUSPENSION, STEERING, BRAKES, WHEELS AND TYRES — RESEARCH BRIEF FOR A TO-SCALE REPLICA

Conventions: mm, kg, degrees. Vehicle frame (OEM body grid): origin on the ground plane, on the car centre
plane, directly below the FRONT axle centreline; +X rearward (rear axle at x = +2605, nose at x = -940),
+Y to the driver's right, +Z up. Heights at kerb weight / standard ride height.
Tags: [OFF] manufacturer (Toyota/Lexus release, spec table, official site, official configurator file),
[REV] journalist/trade press/auction catalogue/owner forum/fitment database, [MEAS] measured or derived (the
arithmetic is shown), [EST] engineering estimate (basis stated). Confidence H/M/L.
Target: the standard LFA coupe (type CBA-LFA10). Nurburgring Package differences are kept in section 13.
NOT used: the LF-A concepts (2005/2007/2008), the LF-A Roadster/Spyder prototypes, the LFA race cars, and the
battery-electric "Lexus LFA Concept" of late 2025 (see 1.3).
Left-hand-drive car described; nothing in this chassis scope changes for RHD except the steering rack pinion
side and the column (mirror in Y), see 7.4.

## Sources (primary first)
Official
- [OFF] TOYOTA "Press Information 2009 LEXUS LFA" (Toyota Motor Corporation, A3 InDesign press book, 19-20 Oct
  2009), section "Handling", pp. 31-48 (9 sheets): suspension geometry, forged knuckles/carriers/arms, KYB-
  type dampers, SPRING RATES, BBS WHEEL WEIGHTS, tyres, 3-mode VDIM, steering column/rack mounting, CFRP
  process map, body-shell mass chart, specific strength/stiffness, hollow Al suspension members, under
  braces, performance rod / delta brace, 4 powertrain mounts, aero Cd/Cl. Published on Toyota's
  "新型車インフォメーション" page (http://www2.toyota.co.jp/jp/tech/new_cars/lexus/lfa/index.html); archived PDF:
  https://web.archive.org/web/20100705010039/http://www2.toyota.co.jp:80/jp/tech/new_cars/lexus/lfa/pdf/p31_p48.pdf
  (read in memory with pdftotext/pdftocairo; the other chapters of the book are not archived). THE most
  authoritative source for this report; cited below as [OFF TPI-Handling p.NN].
- [OFF] media.lexus.co.uk, "Lexus LFA" launch release + technical specification table (21 Oct 2009, page
  updated 2021): https://media.lexus.co.uk/lexus-lfa/
- [OFF] Same release text, complete (incl. SAFETY section on crash boxes and doors), reproduced by Lexus
  Enthusiast: https://lexusenthusiast.com/2009/10/21/full-lexus-lfa-press-release/
- [OFF] Toyota global newsroom (EN), "Lexus Debuts LFA", 21 Oct 2009 (spec table + vehicle outline):
  https://global.toyota/en/detail/308263
- [OFF] Toyota global newsroom (JP), "LEXUS、LFAを発表", 21 Oct 2009 (longer text: prepreg/RTM/C-SMC, ECB,
  mass placement): https://global.toyota/jp/detail/1304060
- [OFF] lexus.jp LFA 主要諸元表 (spec table, archived 2016; ground clearance, turning radius):
  https://web.archive.org/web/20160222172750/http://lexus.jp:80/models/lfa/spec/
- [OFF] lexus-lfa.com configurator data file config.xml (archived 29 Apr 2011; option lists incl. 6 caliper
  tints, 3 wheel tints): https://web.archive.org/web/20110429194207/http://www.lexus-lfa.com:80/configurator/xml/config.xml
- [OFF] pressroom.lexus.com, "Lexus Introduces 2012 LFA Nurburgring Package", 10 May 2010 (PDF render):
  https://pressroom.lexus.com/?generate_pdf=54719
- [OFF] global.toyota, "Lexus Conducts Final-phase Test of 'LFA Nurburgring Package'", 7 Sep 2011:
  https://global.toyota/detail/497922
- [OFF] media.lexus.co.uk, "Nurburgring by name and by nature" (Sep 2011):
  https://media.lexus.co.uk/nurburgring-by-name-and-by-nature/
- [OFF] Lexus Espana press note "El Lexus LFA vuela", 7 Sep 2011 (RE070 standard on the N-package):
  https://prensa.lexusauto.es/wp-content/uploads/2011/09/El%20Lexus%20LFA%20vuela.pdf
Trade press / supplier / reviews
- [REV] Edmunds Inside Line, Dan Edmunds, "2012 Lexus LFA Suspension Walkaround" (Apr 2011; first-hand,
  car on a lift, 20 captioned photos) — THE key source for links, joints, springs, brakes, wheel bolts:
  https://www.edmunds.com/car-reviews/track-tests/2012-lexus-lfa-suspension-walkaround.html (live page 403s;
  archived: https://web.archive.org/web/20110518092812/http://blogs.insideline.com/straightline/2011/04/2012-lexus-lfa-suspension-walkaround.html)
- [REV] Inside Line, "IL Track Tested: 2012 Lexus LFA vs 2011 Porsche 911 GT2 RS" (13 Apr 2011; measured
  weight and F/R split, tyre model): https://web.archive.org/web/20110415002719/http://blogs.insideline.com:80/straightline/2011/04/il-track-tested-2012-lexus-lfa-vs-2011-porsche-911-gt2-rs.html
- [REV] Inside Line, J. Kavanagh, "2012 Lexus LFA: Engine Walkaround" (18 Apr 2011; tunnel stacking):
  https://web.archive.org/web/20110424153336/http://blogs.insideline.com:80/straightline/2011/04/2012-lexus-lfa-engine-walkaround.html
- [REV] Car and Driver, "World exclusive: 2012 Lexus LFA tested" (2010, prototype; measured weight/split,
  electric parking brake): https://web.archive.org/web/2010/http://www.caranddriver.com/reviews/car/10q1/world_exclusive!_2012_lexus_lfa_tested-short_take_road_test
- [REV] The Truth About Cars ch.3 (structure is a "rigid center cell with attached front and rear
  subframes"; non-structural panels; Al inserts): https://www.thetruthaboutcars.com/2012/07/the-making-of-the-lexus-lfa-supercar-an-inside-report-chapter-3-call-me-names/
- [REV] MONOist (ITmedia), KYB Gifu-North plant report, 5 Jan 2018 (LFA damper construction):
  https://monoist.itmedia.co.jp/mn/spv/1801/05/news015_3.html
- [REV] MONOist, Tokyo Motor Show 2009 suppliers report (Toyota Industries CFRP parts: crash box, roof side
  rail, one-piece floor): https://monoist.itmedia.co.jp/mn/articles/1001/01/news008_2.html
- [REV] WardsAuto, "Lexus Carbon-Fiber Use Leads to Less-Expensive Application" (N. Kawamura, JEC talk):
  https://www.wardsauto.com/news/archive-wards-lexus-carbon-fiber-use-leads-to-less-expensive-application/775373/
- [REV] The Truth About Cars, "The Making of the Lexus LFA" ch.1-5 (July 2012), e.g. ch.2 clean room:
  https://www.thetruthaboutcars.com/2012/07/the-making-of-the-lexus-lfa-supercar-an-inside-report-chapter-2-in-the-clean-room/
- [REV] GIGAZINE, LFA Works diorama, Tokyo Motor Show 2011: https://gigazine.net/gsc_news/en/20111201-lexus-factory-tms2011
- [REV] Car and Driver spec/equipment page, 2012 LFA: https://www.caranddriver.com/lexus/lfa/specs
- [REV] carview! (Yoshida Takumi) LFA circuit drive, 2010: https://carview.yahoo.co.jp/article/detail/06e5ab83f1ccd1675bf8729095b1ec31beb3ae5c/?page=4
- [REV] motor1.com DE, "Lexus LFA im Test: Die einsame Spitze" (data box):
  https://de.motor1.com/reviews/160682/lexus-lfa-im-test-japans-supersportler-die-einsame-spitze/
- [REV] European Rubber Journal, "Bridgestones picked for OE on Lexus LFA", 10 Jan 2011:
  https://www.european-rubber-journal.com/article/2077711/bridgestones-picked-for-oe-on-lexus-lfa
- [REV] Lexus Enthusiast, LFA US pricing/options appendix (Mar 2010):
  https://lexusenthusiast.com/2010/03/03/lexus-lfa-official-us-pricing-details/
- [REV] RM Sotheby's lots: 2012 LFA #069 https://rmsothebys.com/auctions/fl13/lots/r319-2012-lexus-lfa/ ;
  N-package serial 371 (VIN JTHHX8BH6C1000369) https://rmsothebys.com/auctions/lv23/lots/r0018-2012-lexus-lfa-nurburgring-package
  (corrected from "#369": the lot text says "serial number 371"; 369 is the VIN serial) ;
  N-package #336 https://rmsothebys.com/auctions/mi24/lots/r0097-2012-lexus-lfa-nurburgring-package
- [REV] Supercar Nostalgia LFA appraisal: https://supercarnostalgia.com/blog/lexus-lfa
- [REV] koleso.ee fitment database (PCD, nut thread, offsets): https://koleso.ee/en/valuveljed/lexus/lfa/2843/a10-2010-2012/5693

======================================================================
## 1. Identity and scope
======================================================================
1.1 The car
| Item | Value | Tag |
|---|---|---|
| Name / type | Lexus LFA, two-seat coupe, front-mid engine, rear transaxle, RWD | [OFF] H |
| JP type designation | CBA-LFA10 (chassis code LFA10) | [REV] H (221616.com catalogue https://221616.com/catalog/lexus/lfa/201012_201212/10071060/; koleso.ee "4.8i (CBA-LFA10)") |
| US VIN pattern | JTHHX8BH#C1000### (e.g. JTHHX8BH6C1000369, JTHHX8BH9C1000334) | [REV] H (RM Sotheby's lots above) |
| Production | 15 Dec 2010 - 14 (or 17) Dec 2012; 500 cars; planned period "December 2010 to December 2012" | [OFF] H for the period and count (global.toyota 308263). Exact end day CONFLICTS: RM Sotheby's fl13 lot and the Wikipedia body text say production ended 14 Dec 2012 with car No. 500; the Wikipedia lead says 17 Dec 2012. End day [REV] L (verification 2026-10-25) |
| Plant | LFA Works ("LFA Kobo") inside Motomachi plant, Toyota City, Aichi; ~170 staff; autoclave limits output to ~1 body/day | [OFF] Motomachi (media.lexus.co.uk); [REV] TTAC ch.1 for 170 staff |
| Nurburgring Package | announced 10 May 2010 as 50 of the 500 (US release); 7:14.64 Nordschleife lap 31 Aug 2011 (date confirmed, global.toyota 497922); built 2012. Auction catalogues say 64 were finally built (25 to the USA) | [OFF] 50; [REV] 64 (RM Sotheby's) — see 13 |

1.2 Sister-model contamination to avoid
- LF-A concepts used different wheelbases (2,581 mm 2005; 2,598 mm 2007) and turbine-style wheels: never use.
  (2005 = 101.6 in per Automobile via Wikipedia, checked; the 2007 figure is unverified, Wikipedia only says
  "nearly same wheelbase" - irrelevant as long as it is not used.)
- LFA race cars (N24h 2008-2014) used a roll cage, slick/race tyres and different brakes: never use.

1.3 The 2025 "Lexus LFA Concept" is NOT this car
Revealed 4 Dec 2025 (US release "LFA Concept debuts as all-electric sports car"; world premiere stream 5 Dec
2025 JST, https://pressroom.lexus.com/event/lexus-lfa-concept/) (shown first as the "Lexus Sport Concept" at
Monterey, Aug 2025, per Car and Driver): a battery-electric sports
car whose aluminium structure is adapted from the Toyota GR GT. Car and Driver: "the new LFA will rely on
electricity for propulsion. Its lightweight aluminum frame ... adapted from the GR GT"
(https://www.caranddriver.com/lexus/lfa). Lexus Enthusiast: "The Sport Concept is now the all-electric LFA
Concept" (4 Dec 2025). Anything mentioning an aluminium frame, BEV, GR GT or 2025-2029 belongs to it.

======================================================================
## 2. Master dimensions and wheel-centre positions
======================================================================
2.1 Official dimensions
| Quantity | Value | Tag / source |
|---|---|---|
| Length / width / height | 4,505 / 1,895 / 1,220 | [OFF] H global.toyota 308263, media.lexus.co.uk, lexus.jp |
| Wheelbase | 2,605 | [OFF] H |
| Track front / rear | 1,580 / 1,570 | [OFF] H |
| Overhang front / rear | 940 / 960 (940 + 2,605 + 960 = 4,505, consistent) | [OFF] H media.lexus.co.uk |
| Minimum ground clearance | 115 | [OFF] H lexus.jp 主要諸元表 (European values, "社内測定値"). C&D 4.5 in = 114 [REV]; AU listings 110 [REV] rejected |
| Minimum turning radius | 6.1 m | [OFF] H lexus.jp. C&D "19.69 ft" = 6.00 m is evidently a radius too [REV]; CarsGuide 12.2 m circle (= 6.1 m radius) [REV] |
| Kerb weight | 1,480 (lightest EU-spec car); UK range 1,480-1,580; GVW 1,700/1,750 | [OFF] H. US C&D base curb 3,483 lb = 1,580 [REV] |
| Weight distribution (official) | 48 : 52 front : rear ("target front-to-rear weight distribution of 48:52") | [OFF] H global.toyota; UK release |
| Weight distribution (measured) | Edmunds, production car, 3,546 lb = 1,608 kg as tested: 50.1 % front. C&D, prototype, 3,583 lb = 1,625 kg: 49.8 / 50.2 | Edmunds [REV] H (re-checked in the archived spec box). C&D 49.8/50.2 split: [REV] L - UNVERIFIED: the cited archived C&D page gives only "Curb weight: 3583 lb", no F/R split (verification 2026-10-25); possibly in the print test sheet. Conflict with the official target; see 12 |
| Approach / departure angle | 7.2 / 11.6 deg (data box) | [REV] M motor1 DE (checked: "Böschungswinkel vorn 7,2 / hinten 11,6", ground clearance 115) |
| Drag coefficient | 0.31 (active rear wing retracted); CL -0.16 with the wing deployed | [OFF] H TPI-Handling p.47-48 ("アクティブリヤウイング格納時に CD 値 0.31、作動時に CL 値 -0.16") |

2.2 Tyre and wheel geometry (derived)
| Quantity | Front | Rear | Arithmetic / tag |
|---|---|---|---|
| Tyre (OE) | 265/35ZR20 95Y | 305/30ZR20 99Y | [OFF] H |
| Rim | 20 x 9.5J | 20 x 11.5J | [OFF] H media.lexus.co.uk |
| Rim offset (inset) | 45 | 45 | [OFF] H TPI-Handling p.36 ("インセット 45"); koleso.ee ET45 agrees; wheel-sizes.com "38-40" rejected |
| Wheel mass | 12.7 kg | 14.6 kg | [OFF] H TPI-Handling p.36 |
| Section width | 265 | 305 | nominal |
| Sidewall height | 92.75 | 91.5 | 0.35x265; 0.30x305 [MEAS] |
| Unloaded outer diameter | 693.5 | 691.0 | 508 + 2 x sidewall [MEAS] H |
| Unloaded radius | 346.8 | 345.5 | [MEAS] H |
| Static loaded radius | ~335 | ~334 | unloaded minus ~11-12 mm deflection at ~3.5/3.8 kN corner load, vertical rate ~300-330 N/mm [EST] M |
| Rolling (dynamic) radius | ~340 | 340 +/- 2 | from official max speed per gear at 9,000 rpm: 1st 52 mph, 5th 172 mph with total ratios 1.259 x gear x 3.417 (e.g. 5th: 1.259 x 0.970 x 3.417 = 4.173 -> 9000/4.173/60 = 35.95 rev/s; 76.89 m/s / (2 pi x 35.95) = 0.3405 m). 6th: 3.420 -> 202 mph at 8,700 rpm also gives r = 0.339 [MEAS] H. Re-computed 2026-10-25: 1st-5th give 0.343 / 0.339 / 0.341 / 0.342 / 0.340 m (all at 9,000 rpm; ratios confirmed on lexus.jp 主要諸元表). The 6th-gear check is NOT independent: 202 mph is the drag-limited top speed (C&D) and 8,700 rpm is assumed; at 9,000 rpm it would give 0.328. Use 1st-5th only -> 0.341 +/- 0.002 |
| Rim bead-seat width | 241.3 | 292.1 | J x 25.4 |
| Load capacity | 690 kg (95) | 775 kg (99) | ETRTO |

2.3 Wheel-centre and hub positions (vehicle frame, kerb, straight ahead)
| Point | x | y (L / R) | z | Tag |
|---|---|---|---|---|
| Front wheel centre | 0 | -790 / +790 | 335 | y = track/2 [MEAS H]; z = loaded radius [EST M] |
| Rear wheel centre | 2,605 | -785 / +785 | 334 | [MEAS H] / [EST M] |
| Front hub mounting face | 0 | +/-835 | 335 | rim centre plane + inset 45 [MEAS H from OFF inset] |
| Rear hub mounting face | 2,605 | +/-830 | 334 | [MEAS H] |
| Front tyre outer sidewall (max) | 0 | +/-923 | 335 | 790 + 265/2 [MEAS M] |
| Rear tyre outer sidewall (max) | 2,605 | +/-938 | 334 | 785 + 305/2; body half-width 947.5 -> rear tyre ~10 mm inside the body side [MEAS M] |
| Front tyre top | 0 | +/-790 | ~682 | 335 + 346.8 (unloaded top) [MEAS M] |
| Rear tyre top | 2,605 | +/-785 | ~680 | [MEAS M] |
Static camber/toe are not published; model the wheels vertical (or -1.5 deg F / -1.5 deg R camber [EST L]
if a stance is wanted; typical for this class).

======================================================================
## 3. Body structure (CFRP cabin, aluminium subframes, crash structures)
======================================================================
3.1 Official top-level facts
| Fact | Value | Tag |
|---|---|---|
| Material split of body-in-white (by mass) | CFRP 65 %, aluminium alloy 35 % | [OFF] H UK release ("CFRP accounts for 65 per cent of the body-in-white, with aluminium alloy used for the remaining 35 per cent"); Wards: "35% is aluminum castings and extrusions and 65% is CF" [REV] |
| Weight saving | ~100 kg vs an equivalent aluminium body/cabin | [OFF] H (UK: body; global.toyota: "cabin is 100kg lighter than a comparable aluminum cabin") |
| Strength claim | CFRP "four times the strength of aluminium" | [OFF] (marketing) |
| CFRP processes by part role | high-strength prepreg, productive RTM, shape-flexible C-SMC, chosen by load and complexity of each part | [OFF] H global.toyota JP (プリプレグ / RTM / C-SMC) |
| Joining | "unique CFRP-to-metal joining, ... completely developed by Lexus" | [OFF] H global.toyota EN |
| In-house | CFRP structure built in-house; new carbon-fibre looms and a laser system to monitor material integrity | [OFF] H UK release |
| Resin | "the same advanced resin technology favoured by ... aerospace programmes" | [OFF] |
| Official name of the structure | "CFRP キャビン・アルミフレーム" = CFRP cabin + aluminium frame | [OFF] H TPI-Handling p.31, p.41 |
| Body-shell mass | ~280 kg: read from Toyota's in-house "body shell mass vs HL+LW+WH" chart (LFA marker at x = 16.32 m2, which matches 4.505x1.22 + 4.505x1.895 + 1.895x1.22 = 16.35 m2, and y = 279 kg on the 200-400 kg axis). Rival cars on the same chart: A 382 kg (16.24 m2), D 274 kg (16.46 m2), F 361 kg (17.30 m2) | [MEAS] M from the vector data of [OFF] TPI-Handling p.42 ("ボディシェル質量比較（社内測定値）"). Re-measured 2026-10-25 on a 576-dpi render: LFA dot at 16.31 m2 / 280 kg, A 383, D 274, F 361 kg - confirmed. Note the chart legend: red = CFRP body (LFA, D, F), green = STEEL body (A); the "~100 kg lighter" claim is against an aluminium body and is not read from this chart |
| Specific strength / specific stiffness of the shell materials | prepreg (epoxy) 300 MPa / 35 GPa; RTM (epoxy) 234 / 31; C-SMC (vinyl ester) 107 / 19; aluminium alloy 85 / 26; high-tensile steel 57 / 26 (per unit density, in-house) | [OFF] H TPI-Handling p.43 |
| Process legend in the official cut-away | CFRP: prepreg, RTM, C-SMC; plus G-SMC (glass) panels and aluminium alloy parts | [OFF] H TPI-Handling p.41 |
| Torsional stiffness | NO number published; Toyota only says the under braces give "extremely high torsional and bending stiffness" | [OFF] TPI-Handling p.45; number = gap |
| History | aluminium prototypes 2003-2005; CFRP adopted 2005-2006 | [REV] carview (2005), Wards (2006) |

3.2 Part-by-part construction (what each member is made of)
| Member | Process / material | Source / tag |
|---|---|---|
| Dash panel (front bulkhead / firewall) | Prepreg, 13 plies, sandwich around a urethane (PU) foam core with threaded aluminium inserts for bolts; autoclave-cured (day shift) | [REV] H TTAC ch.2; Wards ("firewall is a sandwich around a moldable polyurethane foam"); GIGAZINE ("dashboard and side members" by prepreg autoclave) |
| Side members (sills/rockers, the main longitudinal cabin beams) | Prepreg, autoclave-cured (night shift); rocker skins in a thermoplastic epoxy-based resin; inside, a corrugated CF structure encapsulated in rigid PU foam for side impact | [REV] H TTAC, Wards, GIGAZINE; "carbon fibre side members" [OFF] UK release |
| Floor and centre tunnel | One-piece floor, 1-shot RTM at 180 deg C (dry fabric + injected resin, pressed) | [REV] H Wards; GIGAZINE (floor panel integrally RTM-moulded); Toyota Industries "一体フロア" [REV] MONOist 2010 |
| Tunnel detail | carries the torque tube and two exhaust pipes stacked vertically ("two-storey" torque tube + exhaust) to keep it narrow: propshaft/torque tube on TOP (raised by the 1.259 reduction gear at the back of the engine), exhaust pipes tucked directly BENEATH it; double wall around the exhaust pipes, heavily insulated | [OFF] H global.toyota (stacked); [REV] H Inside Line engine walkaround (order); Wards (double wall) |
| Architecture (Lexus's own description) | "a rigid center cell with attached front and rear subframes"; exterior panels are removable, non-load-bearing skins; Tanahashi: "definitely not a monocoque", a "body-kokkaku" (body frame structure) | [REV] H TTAC ch.3 (quoting the chief engineer) |
| Fasteners in CFRP | through-bolts pass through aluminium inserts in the foam-cored CFRP; light parts (harnesses) clip to fasteners bonded onto the CFRP | [REV] H TTAC ch.3 |
| Rear spring seats | the aluminium upper spring perches of the rear suspension are BONDED to the CFRP frame (adhesive visible) | [REV] H Edmunds walkaround |
| Undertray | full carbon-fibre belly pan held by many Torx fasteners; brittle carbon sill extensions all round; reinforced jacking points | [REV] H Edmunds walkaround |
| Roof side rails / A-pillars | Hollow, seamless braided CFRP tube from a circular (3-D) loom; 12 layers; one braid is "part A-pillar, part roof support" | [REV] H TTAC caption; GIGAZINE ("hollow roof side rail"); Wards ("hollow A-pillar is woven by a 3-dimensional machine to achieve different profiles"); Toyota Industries supplied the technology [REV] MONOist 2010. Only two such looms existed [REV] Jalopnik/TTAC |
| Rear parcel shelf, some roof pieces | C-SMC (carbon sheet moulding compound, compression moulded) | [REV] H Wards; C-SMC named in [OFF] global.toyota JP |
| Front crash box | CFRP, 3-D woven (fibres also through the thickness: "3D-CFRP", 1.5x the energy absorption in the thickness direction vs normal CFRP) | [OFF] H UK release ("That at the front is made of CFRP"); [REV] MONOist 2010 (Toyota Industries 3D-CFRP); Wards ("front-end crash-absorbing structure behind the bumper is 3D woven") |
| Rear crash box | Extruded aluminium | [OFF] H UK release |
| Front subframe ("front suspension member") | HOLLOW-structure aluminium suspension member ("アルミ中空構造サスペンションメンバー"), designed to limit front-tyre contact-point displacement and toe change in cornering; the steering gearbox is rigidly bolted to it at 4 points. Wards adds: cast aluminium, attached to an extruded aluminium crash-absorption member. Carries engine mounts, front suspension, steering | [OFF] H TPI-Handling p.43, p.40; [REV] H Wards (Kawamura); carview |
| Rear subframe ("rear suspension member") | HOLLOW-structure aluminium member; limits rear-tyre contact-point displacement and toe change; bolted to the CFRP frame ("massive rear aluminum subframe" [REV]); carries transaxle mounts and all rear links; chosen also to ease crash repair | [OFF] H TPI-Handling p.44; [REV] H Edmunds, Wards |
| CFRP joints ("metal-touch structure") | bolted joints to CFRP never clamp the CFRP itself and never tap threads into it: aluminium inserts moulded into the CFRP carry the clamp load metal-to-metal (shown at the side-member attachments) | [OFF] H TPI-Handling p.44 |
| Under braces | braces under the body, placed by a new CAE method + Nurburgring testing, for torsional/bending stiffness | [OFF] H TPI-Handling p.45 |
| Performance rod + delta brace (front) | join the upper/lower/left/right front members to stiffen the front body frame; performance rod in CFRP, delta brace an aluminium extrusion | [OFF] H TPI-Handling p.46 |
| Powertrain mounts | 4 in total: 2 at the engine, 2 at the transaxle; rates and front/rear balance tuned from the N24h race car | [OFF] H TPI-Handling p.45 |
| Doors | Aluminium inner panel + G-SMC (glass-fibre SMC) outer skin | [OFF] H UK release (SAFETY) |
| Prepreg fabric | Toyota-developed non-crimp fabric (two stitched layers at set angles) rather than woven cloth | [REV] H Wards, TTAC |
| Material supplier | Toho Tenax (Teijin group) supplied most CFRP materials | [REV] M innovationintextiles / reinforcedplastics (Dec 2009) |
| Fibre layout | cross-ply where crash energy must be absorbed; unidirectional around the front for steering precision | [REV] M bestcarweb (https://bestcarweb.jp/news/entame/1379800?prd=2) |
| Steering column mount | "large-diameter column shaft is mounted directly on the central chassis structure" | [OFF] H UK release |
| Build time | body 4 days ("body-in-black"); autoclave 150 deg C | [REV] M TTAC intro |
| Official process map (exploded view, colour-coded) | colours read from the figure by legend matching: the large one-piece FLOOR and a large curved upper panel (roof-type) are RTM (red); cabin frame members (side members / dash / pillar area) are PREPREG (orange); a small upper-rear piece is C-SMC (green); a pair of large outer panels at the side (door/side skins) is G-SMC (blue); legend colours P (226,163,57), RTM (228,29,37), Al (132,125,178), C-SMC (55,126,62), G-SMC (47,73,154) | [MEAS] L from [OFF] TPI-Handling p.41 (part identification in the exploded view is my reading of shapes, not labelled) |
| CFRP cabin / aluminium frame figure | CFRP (dark grey) forms the centre cell; aluminium (light grey) forms the front and rear frames bolted to it | [OFF] H TPI-Handling p.41 |

3.3 Layout of the structure in the vehicle frame (for X-ray / exploded view). All positions [EST L-M]
derived from the master dimensions, the front-mid engine (engine "behind the front axle", heavy items
"within the wheelbase"), the fuel tank and transaxle "in front of the rear axle", and radiators "behind
the rear axle" [OFF global.toyota]. Treat as a plausible skeleton, not survey data.
| Zone | x from - to | y | z from - to | Notes |
|---|---|---|---|---|
| Front bumper beam + CFRP crash boxes | -900 to -620 | +/-450 (boxes at y ~ +/-420) | 250-450 | two square-section tubes ~120 x 100, 280 long [EST] |
| Front hollow-aluminium subframe | -620 to +650 | +/-520 (outer rails), crossmembers full width | 120-560 | carries the upper arm and two lower arms per side at x ~ -300..+180, the rack (4 bolts) at x ~ -150, the 2 engine mounts at x ~ +100..+350 [EST] |
| Performance rod (CFRP) + delta brace (extruded Al) | -350 to +200 | across the bay, y +/-500 | 450-650 (rod), 120-200 (brace) [EST] | tie the strut-tower tops / lower members together [OFF existence, EST geometry] |
| Under braces | +200 to +2,000 | diagonal/X-pattern under the floor | 110-130 | beneath the flat CFRP belly pan [OFF existence, EST geometry] |
| Engine bay (V10, dry sump, set low) | -100 to +700 | +/-380 | 140-700 | crank centreline z ~ 300 [EST] |
| Dash panel (CFRP bulkhead) | +700 to +900 (sloping, lower edge forward) | +/-700 | 150-850 | footwell boxes for pedals; windscreen base at z ~ 900 [EST] |
| A-pillar / roof side rail (braided tubes) | +850 (base) to +2,050 (rear) | +/-620 (base) to +/-560 (roof) | 900 to 1,215 | hollow, ~70 x 50 oval section tapering [EST] |
| Sills (side members) | +850 to +2,000 | +/-700 to +/-920 (wide) | 140 to 480 | "high sills" [REV Autocar]; section ~220 wide x 340 tall [EST] |
| Floor (RTM) | +700 to +2,050 | +/-700 | 130-160 | flat underbody below it [OFF flat underbody] |
| Centre tunnel | +700 to +2,100 | +/-140 | 130-450 | torque tube (Ø ~90, axis z ~330) on top, 2 exhaust pipes (Ø ~60 each, side by side, z ~190) beneath [OFF stacking; REV order; EST sizes] |
| Seat area / H-point | ~+1,450 | +/-330 | ~300 | "driver's seat near the centre of gravity, between the axles" [OFF] |
| Rear bulkhead + parcel shelf (C-SMC) | +1,950 to +2,150 | +/-650 | 150-950 | behind it fuel tank (73 L) ahead of rear axle [OFF] |
| Rear aluminium subframe | +2,000 to +3,250 | +/-480 | 120-600 | transaxle centred ~x 2,450-2,700; radiators and fans x ~ 2,900-3,250 behind the axle [OFF positions, EST numbers] |
| Rear extruded-Al crash boxes + beam | +3,250 to +3,500 | +/-420 | 300-480 | [EST] |
Exploded-view suggestion: CFRP tub (floor+tunnel, two sills, dash panel, rear bulkhead) as one bonded unit;
braided A-pillar/roof-rail loops lifted vertically; roof/parcel-shelf C-SMC panels lifted further; front
and rear aluminium subframes slid out along +/-X; crash boxes further out; doors (Al inner + G-SMC skin)
swung out along +/-Y. Colours for X-ray: CFRP dark grey/black weave; RTM floor visibly smoother; aluminium
castings matt silver; extrusions satin silver.

======================================================================
## 4. Front suspension
======================================================================
Official name "double wishbone"; Toyota's own press book and first-hand inspection both show the LOWER
wishbone split into two independent arms ("Lower No.1 arm" and "Lower No.2 arm"), i.e. an upper A-arm +
two lower arms. Toyota's stated reasons: the split lower arms move the virtual kingpin axis so that its
offset from the tyre centre line is small; arm mounting spans are wide, arms are long and laid out as
straight as possible to raise stiffness and limit alignment change on undulating roads such as the
Nordschleife [OFF H TPI-Handling p.33-34].
| Item | Value | Tag |
|---|---|---|
| Type (official) | Double wishbone, with anti-roll bar | [OFF] H media.lexus.co.uk spec table; global.toyota |
| Official part names | アッパーアーム (upper arm), ロア NO.1 アーム, ロア NO.2 アーム (lower No.1 / No.2 arms), ナックル (knuckle) | [OFF] H TPI-Handling p.35 (photo labels) |
| Knuckle | FORGED aluminium ("アルミ鍛造製ナックル") | [OFF] H TPI-Handling p.35 |
| Upper arm | one A-shaped wishbone locating the upper ball joint; inner pivots are "pillow ball" (spherical) joints, not rubber bushes | [REV] H Edmunds walkaround |
| Lower arm | NO lower wishbone: "two forged aluminum links, each with their own ball joint" (dual pivot -> virtual steering axis outboard, better scrub radius); the two links bolt into the knuckle "one from below and one from above" | [REV] H Edmunds |
| Forward lower link | partially sheathed in a protective rubber facing (stone guard) | [REV] H Edmunds |
| Rear lower link | carries a press-fit pillow ball for the anti-roll-bar drop link | [REV] H Edmunds |
| Arm material | FORGED aluminium ("アルミ鍛造製...サスペンションアーム": cuts unsprung mass, raises stiffness) | [OFF] H TPI-Handling p.35; [REV] H Edmunds ("two forged aluminum links") |
| Spring/damper | coil-over: KYB aluminium-bodied monotube damper with THREADED spring perches (ride height / corner-weight adjustment) and a remote reservoir; damper upper mount is a pillow ball; lower mount appears to be a large rubber bush | [REV] H Edmunds (+ reader observation on the lower bush, M) |
| Anti-roll bar | hollow; the bar "loops over the top to meet the stubby drop link" which bolts to the rear lower link | [REV] H C&D (hollow), Edmunds (routing) |
| Steering tie rods | act at the FRONT of the knuckle (front-steer rack) | [REV] H Edmunds |
| Subframe | "Nice-looking aluminum front subframe" (cast Al per Wards) | [REV] H |
| Brake cooling | one of the front grille openings ducts air to the brakes; the damper reservoirs sit in that airflow | [REV] H Edmunds |
| Knuckle shape | forged aluminium [OFF]; carries 2 caliper bosses on the trailing side (caliper behind the axle), the steering arm forward (tie rod at the front of the knuckle), and two lower ball-joint bores (one stud from below, one from above) | [OFF] material; [REV] Edmunds layout; geometry [EST] |
| Hardpoints, alignment, travel | not published (spring rate: see section 6) | gap |

Modelling geometry [EST L-M: sized to the wheel, packaged around the low V10; topology from Edmunds]
(left side shown; right side y -> -y):
| Point | x | y | z |
|---|---|---|---|
| Upper A-arm front pivot (pillow ball) | -150 | -480 | 540 |
| Upper A-arm rear pivot (pillow ball) | +170 | -480 | 545 |
| Upper ball joint | +10 | -700 | 560 |
| Forward lower link: inner pivot | -290 | -390 | 175 |
| Forward lower link: outer ball joint | -30 | -735 | 150 |
| Rear lower link: inner pivot | +130 | -360 | 175 |
| Rear lower link: outer ball joint | +35 | -740 | 150 |
| Virtual lower pivot (intersection of the two link lines, plan view) | ~+5 | ~-790 | 150 |
| Tie-rod outer joint (front of knuckle) | -140 | -715 | 235 |
| Rack inner joints | -150 | +/-330 | 230 |
| Damper lower mount (rubber bush, on the rear lower link) | +60 | -625 | 205 |
| Damper upper mount (pillow ball, subframe tower) | +80 | -585 | 650 |
| ARB drop-link lower (pillow ball in rear lower link) | +90 | -560 | 195 |
| ARB drop-link upper / bar end | +90 | -560 | 275 |
Shapes [EST]: upper A-arm ~330 mm wide at the pivots, legs ~35 x 22 forged I-section; lower links ~370 mm
long, ~40 x 28 oval section, ball-joint housings Ø ~55; coil spring OD ~90, wire ~12, ~7 coils, free
length ~200 on a threaded aluminium perch ~95 Ø; damper body Ø ~50 x ~300 (anodised natural aluminium),
rod Ø ~20 black DLC; remote reservoir Ø ~40 x ~110 joined by a short braided hose; anti-roll bar hollow
Ø ~25.

======================================================================
## 5. Rear suspension
======================================================================
| Item | Value | Tag |
|---|---|---|
| Type (official) | Multilink, with anti-roll bar | [OFF] H |
| Official layout | upper AND lower arms each split into 2 independent arms (small virtual-kingpin offset, as at the front), plus a toe control arm; wide mounting spans, arms straight and horizontal, long arms | [OFF] H TPI-Handling p.34 |
| Official part names | アッパー NO.1 / NO.2 アーム, ロア NO.1 / NO.2 アーム, トーコントロールアーム (toe control arm), キャリア (carrier = hub carrier) | [OFF] H TPI-Handling p.35 |
| Carrier and arms | FORGED aluminium | [OFF] H TPI-Handling p.35 |
| Upper links | "A pair of upper links emulates an upper wishbone" | [REV] H Edmunds |
| Lower links | "Two lower links ... hold the lower end of the knuckle"; one of them "bulges wide in the middle to carry the coil spring" | [REV] H Edmunds |
| Toe link | one toe link operating "from behind" (aft of the axle line) | [REV] H Edmunds |
| Link count | 5 (2 upper + 2 lower + 1 toe control) | [OFF] H TPI-Handling p.35 labels; [REV] H Edmunds |
| Spring | SEPARATE from the damper: coil spring sits on the bulged lower link; its aluminium upper perch is adjustable (like the front) and is BONDED to the CFRP frame | [REV] H Edmunds |
| Damper | KYB remote-reservoir aluminium monotube, "steeply reclined to fit in the tightly packaged space" | [REV] H Edmunds |
| Anti-roll bar | hollow, behind the spring (end link visible behind the spring) | [REV] H C&D (hollow); Edmunds comment (position) |
| Subframe | "All of the suspension links mount to one massive rear aluminum subframe", bolted to the carbon frame; it also carries the 6-speed transaxle (Aisin) with exhaust heat shields | [REV] H Edmunds |
| Arms material | forged aluminium (see "Carrier and arms") | [OFF] H |
| Drive shafts | CV-jointed half-shafts from the transaxle LSD | [OFF] LSD |
Modelling geometry [EST L] (left side):
| Point | x | y | z |
|---|---|---|---|
| Upper link 1 (front): inner / outer | 2,500 / 2,580 | -470 / -690 | 520 / 535 |
| Upper link 2 (rear): inner / outer | 2,720 / 2,635 | -470 / -690 | 520 / 535 |
| Lower front link: inner / outer | 2,450 / 2,560 | -340 / -740 | 180 / 150 |
| Lower spring link (rear): inner / outer | 2,700 / 2,645 | -330 / -745 | 170 / 150 |
| Spring seat on lower link (bulge) | 2,670 | -560 | 205 |
| Spring upper perch (bonded to CFRP) | 2,670 | -560 | 470 |
| Toe link (behind axle): inner / outer | 2,870 / 2,800 | -360 / -720 | 260 / 250 |
| Damper lower eye / top mount (steeply reclined) | 2,640 / 2,420 | -660 / -540 | 215 / 470 |
| ARB drop link (behind the spring) | 2,760 | -600 | 200-300 |
Shapes [EST]: links ~25-35 mm forged/extruded aluminium with spherical/rubber ends; the spring link is a
flat banana with a ~120 mm wide oval pad in the middle; spring OD ~100, wire ~13, free length ~280.

======================================================================
## 6. Dampers, springs, anti-roll bars (common data)
======================================================================
| Item | Value | Tag |
|---|---|---|
| Maker | KYB (Kayaba); Lexus/KYB parts | [REV] H MONOist 2018 (「レクサスのスーパーカー「LFA」のダンパーはKYBが手掛けた」); Edmunds ("KYB aluminum bodied monotube shocks") |
| Type | LFA-specific "reservoir-tank separate type aluminium monotube shock absorber" (リザーバータンク別体式アルミ製単筒式), stable damping at all speeds, straight or cornering | [OFF] H TPI-Handling p.35; KYB [REV] MONOist; C&D, Edmunds |
| Internal layout | main cylinder (Nikasil-plated bore) -> BASE VALVE -> separate reservoir cylinder containing a METAL BELLOWS (instead of a free piston), for low sliding/friction resistance | [OFF] H TPI-Handling p.35 (cut-away "フロントアブソーバー断面") |
| Gas chamber | no free piston: a formed thin stainless-steel bellows ("蛇腹") separates gas and oil, to avoid free-piston friction | [REV] H MONOist |
| Body (shell case) | aluminium; inner wall Nikasil-plated to cut friction | [REV] H MONOist |
| Piston rod | DLC (diamond-like carbon) coated | [REV] H MONOist |
| Spring perches | threaded (front coil-over) and adjustable bonded perch (rear): ride height and corner weights adjustable | [REV] H Edmunds |
| Heritage | "the same as those Lexus used for its LFA race car in the Nurburgring 24-hour race" | [OFF] UK release |
| Adaptive damping | none: "no fancy shock-absorber trickery" (C&D); no adjustable/adaptive damping mentioned by Lexus | [REV] H C&D 2010 |
| Joints | pillow balls at the front upper-arm inner pivots, front damper top and ARB link; rubber at the front damper lower mount (observed) | [REV] H/M Edmunds |
| Springs | steel coil springs; FRONT spring has an integer number of turns ("巻き数を整数倍") so the spring's end forces do not push the damper sideways (less side load, smoother damper) | [OFF] H TPI-Handling p.35 |
| Spring rates | FRONT 80 N/mm (8.2 kgf/mm); REAR 106 N/mm (10.8 kgf/mm) | [OFF] H TPI-Handling p.35 |
| Damping curves, travel, ARB rates | not published | gap |
| Wheel rates [EST L] | front 80 x 0.85^2 = ~58 N/mm; rear 106 x (0.6-0.7)^2 = ~38-52 N/mm (the rear spring sits mid-span on a lower arm, so its motion ratio is the least certain number). Sprung corner masses ~311 kg F / ~336 kg R (1,480 kg, 48:52, unsprung ~44/49 kg - corrected from "~42/48", see 12) -> ride frequencies ~2.2 Hz front, ~1.7-2.0 Hz rear (unchanged by the correction) | [EST] from [OFF] rates + [EST] ratios |
| Anti-roll bars | hollow, front and rear | [REV] H C&D |
Visual: damper body anodised/natural aluminium (silver), Nikasil not visible; reservoir with a corrugated
bellows inside (not visible); spring colour not published ([EST] black or dark grey powder coat, L).

======================================================================
## 7. Steering
======================================================================
| Item | Value | Tag |
|---|---|---|
| Type | rack and pinion, "constant-rate" | [OFF] H UK release |
| Assistance | column-assist electric power steering (motor on the column; "does not sap engine performance") | [OFF] H |
| Overall ratio | 14.3 : 1 | [OFF] H media.lexus.co.uk; C&D 14.3 [REV] |
| Turns lock to lock | 2.35 (= 846 deg; +/-423 deg at the wheel) | [OFF] H |
| Column | large-diameter shaft mounted directly on the central CFRP structure; tilt + telescopic (reach and rake) | [OFF] H; [REV] C&D "Tilt & telescopic" |
| Steering wheel | carbon-fibre, flat-bottomed, leather grip; starter button and info selector on it; paddles fixed to the column | [OFF] UK; carview (column-fixed paddles) — interior report covers detail |
| Minimum turning radius | 6.1 m (outer front tyre) | [OFF] H lexus.jp |
7.1 Road-wheel lock angles [MEAS M]
- Outer wheel: asin(L/R) = asin(2.605/6.1) = 25.3 deg.
- Inner wheel (Ackermann, turn centre on the rear-axle line): rear-axle-line distance to outer front wheel
  = sqrt(6.1^2 - 2.605^2) = 5.516 m; inner front wheel 5.516 - 1.580 = 3.936 m -> atan(2.605/3.936) = 33.5 deg.
- Check: mean 29.4 deg vs 423 deg / 14.3 = 29.6 deg from the official ratio and turns: consistent.
- Animation: road-wheel angle = steering-wheel angle / 14.3 (linear), clamp inner 33.5 / outer 25.3.
7.2 Rack position: FRONT-STEER — "the LFA's steering tie rods ... act at the front of the knuckle" [REV H
Edmunds walkaround], i.e. rack ahead of the front axle line, below the V10's front. Rack centre x ~ -150,
z ~ 230, ~660 mm between inner ball joints, tie rods ~300 long [EST M].
7.2a Steering character: "Electric-assist speed-proportional rack-and-pinion" [REV Edmunds track test] —
the assist (not the ratio) varies with speed; the ratio itself is constant ("constant-rate" [OFF]).
7.2b Official mounting details [OFF H TPI-Handling p.39-40]:
- Column support split into a part that takes the large EPS-motor torque reaction and a part that takes
  vibration; the reaction part is carried by a high-rigidity ALUMINIUM-ALLOY steering support bracket bolted
  to the (very strong) CFRP dash panel; braces are set in the column's vibration direction ("cowl-to-brace").
- Steering gearbox housing: 4-point rigid mount to the suspension member (front subframe).
- Intermediate-shaft universal-joint crossing angle narrowed to 10 deg for precise small-angle response.
- Column main shaft / steering-wheel joint enlarged in diameter (torsional stiffness); new powder grease in
  the column motor drive to cut rotational friction.
- Steering wheel: Ø360 mm, carbon, bottom cut flat by 28 mm (D-shape), with its centre of mass placed at its
  rotation centre (low inertia, natural feel).
7.3 EPS supplier: not published (JTEKT is Toyota's usual column-EPS supplier [EST L]).
7.4 RHD: mirror the column and pinion in Y; the rack, tie rods and ratio are unchanged [EST H].

======================================================================
## 8. Brakes
======================================================================
8.1 Official data
| Item | Front | Rear | Tag |
|---|---|---|---|
| Disc material | Carbon Ceramic Material (CCM) | CCM | [OFF] H |
| Disc size (dia x thickness) | 390 x 34 | 360 x 28 | [OFF] H |
| Disc type | ventilated, cross-drilled | ventilated, cross-drilled | [OFF] H media.lexus.co.uk spec ("cross-drilled ventilated discs") |
| Disc construction | 2-piece (CCM ring + bell) | 2-piece | [REV] H C&D ("2-piece carbon ceramic material (CCM) disc brakes") |
| Caliper | 6-piston aluminium (opposed, 3 per side), fixed/monobloc, open-window (pads removable after taking out one bridge bolt), pad-wear sensor | 4-piston (2 per side) fixed | [OFF] H piston counts + aluminium; [REV] H Edmunds: "Even though they say Lexus on them, these are Brembo-made 6-piston brake calipers and two-piece carbon-ceramic rotors"; "Brembo 4-piston fixed calipers ... at the rear axle" |
| Caliper lettering | "LEXUS" (not Brembo) on the caliper body | | [REV] H Edmunds |
| Piston sizes | differential bores: smaller pistons at the leading edge, larger toward the trailing edge | | [REV] M Edmunds article comments |
| Rear parking brake | a SEPARATE smaller caliper on each rear disc ("we can see two brake calipers. The smaller one is the parking brake"); electrically applied (switch "down by your right shin") | | [REV] H Edmunds walkaround; C&D 2010 ("electric parking brake") |
| Pads | "high-friction micron pads, manufactured exclusively for use with CCM brakes" | same | [OFF] H |
| System | ECB (Electronically Controlled Brake): electric pump generates brake pressure independent of engine vacuum ("brake-by-wire") | | [OFF] H global.toyota JP (ECB, 電動ポンプ); [REV] Classic Driver "brake-by-wire" |
| Pedal box | forged-aluminium floor-hinged (organ-type) brake and throttle pedals in a stiff aluminium pedal box | | [OFF] UK release; [REV] carview |
8.2 Caliper colours (standard car)
Six choices: Black, Red (no-cost), Yellow, Blue, Silver, Gold (US$1,000) [REV] H Lexus Enthusiast US
appendix; confirmed as six caliper tints in the official configurator file [OFF] H: 0x000000 (black),
0xEE0C0C (red), 0x56DDFF (light blue), 0xFFD900 (yellow), 0xFFBB56 (gold), 0xFFFFFF (silver/white).
(The hexes are overlay tints for renders, not paint codes.) C&D lists "Black brake calipers" as the base
US equipment [REV]. Autocar's "five shades" (UK configurator story) conflicts; six kept (two independent
sources incl. the official file).
Suggested modelling colours [EST M]: black gloss #111111; red #C8102E; yellow #F2C200; blue #2E7FC0;
silver #B8BBBE (satin); gold #C9A646.
8.3 Geometry for modelling [EST M unless noted]
| Item | Front | Rear |
|---|---|---|
| Disc OD / thickness | 390 / 34 [OFF] | 360 / 28 [OFF] |
| Friction-ring radial width | ~62 (ID ~266) | ~55 (ID ~250) |
| Vent vanes | ~36-48 curved/pillar, between two 9-10 mm friction plates | same style, plates ~8 mm |
| Cross-drilling | ~3 staggered rows, ~36-48 holes per face, Ø ~6-8 (pattern not published) | same |
| Bell (hat) | anodised aluminium (black or natural), 5 clearance holes for the wheel bolts on PCD 114.3 + centring bore; hat height ~45 | ~45 |
| Disc mid-plane y | ~+/-790 (near the rim centre plane) | ~+/-785 |
| Caliper length (chord) x height x width | ~300 x 120 x 150 | ~260 x 110 x 130 |
| Caliper outer radius from hub axis | <= ~230 (20-inch barrel clears it) | <= ~225 |
| Piston Ø | ~30/34/38 per side [EST, typical Brembo 6-pot CCM] | ~34/38 [EST] |
| Caliper clock position | TRAILING side (behind the axle, x > 0): leading-edge (small) pistons are at the BOTTOM of the front calipers -> the disc enters the caliper from below -> caliper centred ~3 o'clock seen from the left side of the car (~9 o'clock seen from the right), body spanning ~2 to ~4 o'clock | LEADING side (ahead of the axle, x < 2,605): leading-edge pistons at the TOP of the rear calipers -> caliper centred ~9 o'clock seen from the left side; the small parking caliper sits elsewhere on the same disc ([EST L] trailing side, ~4-5 o'clock seen from the left) |
| Clock-position basis | [MEAS M] from the Edmunds comment "The leading edge pistons (bottom on the LFA's front calipers, top on the rear calipers) are smaller", combined with forward wheel rotation (seen from the left side the wheel turns counter-clockwise, so material moves upward at 3 o'clock and downward at 9 o'clock) | |
| Disc colour | CCM grey-black, matt, friction faces lighter grey; drill holes dark | same |
8.4 Parking brake: electric parking brake; no hand lever ("There's no conventional handbrake or gearlever"
[REV] Autocar https://www.autocar.co.uk/car-review/lexus/lf-a/first-drives/lexus-lfa-nurburgring-package;
"The switch for the very important electric parking brake is down by your right shin" [REV] C&D 2010, LHD
prototype). At each rear wheel a separate small parking caliper acts on the CCM disc [REV H Edmunds]. Its
actuator (motor-on-caliper vs cable from a central motor) is not documented: [EST L] model a compact
single-piston floating caliper ~110 x 60 x 70 with a cable/actuator boss. For RHD the switch moves to the
left of the driver's shin [EST].

======================================================================
## 9. Wheels
======================================================================
| Item | Value | Tag |
|---|---|---|
| Maker / process | BBS ("ＢＢＳ製"), LFA-exclusive 20-inch forged aluminium, one-piece | [OFF] H TPI-Handling p.36; UK release; one-piece [EST H] (official face/back photos show no split rim or rim bolts) |
| Size | 20 x 9.5J front, 20 x 11.5J rear | [OFF] H TPI-Handling p.36; media.lexus.co.uk |
| Offset (inset) | 45 mm front AND rear ("インセット 45") | [OFF] H TPI-Handling p.36 (databases agree: koleso.ee ET45) |
| Wheel mass | FRONT 12.7 kg (28.0 lb); REAR 14.6 kg (32.2 lb) | [OFF] H TPI-Handling p.36 |
| PCD | 114.3 mm, 5 holes | [OFF] H TPI-Handling p.36 |
| Fixing | 5 WHEEL BOLTS (no studs: "an utter lack of wheel studs. Yes, the Lexus LFA uses wheel bolts like the Germans"), PCD 114.3, centre bore 60.1 | [REV] H Edmunds walkaround (bolts); [REV] M koleso.ee / wheel-sizes.com (PCD, bore). The databases' "lug nuts M12 x 1.5, 110 N.m" conflicts on fastener type: bolts kept (first-hand photo); thread/torque unconfirmed. Edmunds (author reply in the comments): "The lug bolts heads are unique and require a special tool" - a 1/2-in-drive special socket is supplied in the tool pouch, i.e. key-pattern (locking-type) heads on all bolts [REV M]; the official face photo (TPI p.36) shows 5 round chrome bolt heads |
| Spoke design | 10 spokes arranged as FIVE TWIN-SPOKE PAIRS at 72 deg pitch (measured on the official face-on BBS wheel photo, TPI-Handling p.36: the angular profile is dominated by the 10th harmonic in the spoke zone and by the 5th near the hub; the 12 o'clock pair is mirror-symmetric about the vertical). Reviews: "10-spoke" (Club Lexus), "クリーンな10本スポーク" (cobby.jp) | [MEAS] M; [REV] M |
| Finishes (US order guide) | Painted (silver) no cost; "IS F finish (Dark Graphite)" no cost; Polished $2,500 | [REV] H Lexus Enthusiast appendix; three wheel tints in the official configurator [OFF] H; Autocar "three tones" [REV] |
| Standard US finish | "Silver 20" X 9.5" front & 20" X 11.5" rear forged aluminum wheels" | [REV] H C&D |
| Auction examples | "BBS Forged Graphite wheels", "forged, polished BBS wheels" | [REV] |
| Centre cap | black round cap with the chrome Lexus "L" ellipse emblem, flush in the hub pad | [OFF] M - visible on the official face-on wheel photo, TPI-Handling p.36 (corrected 2026-10-25 from "not documented") |
| TPMS | tire pressure warning system fitted (valve sensor) | [REV] H C&D |
9.1 Spoke geometry measured on the official face photo [MEAS M] (TPI-Handling p.36, rendered at 300 dpi in
memory; wheel silhouette Ø 149.0 pt horizontally / 150.5 pt vertically, centre (723.0, 669.3) pt; scale
taken as rim-flange OD 543 mm (508 + 2 x 17.5 J-flange) / 149 pt = 3.64 mm/pt, +/-7 % if the silhouette is
not the flange). Angles clockwise from 12 o'clock seen from outside the wheel; r from the wheel axis.
| Feature | Value (pt -> mm) |
|---|---|
| Pair centrelines | 0, 72, 144, 216, 288 deg (spoke pair centred on 12 o'clock as photographed) |
| Spoke centreline offset from its pair centreline (each spoke, +/-) | r 30 pt: 12.1 pt = 44 mm; r 40 pt: 13.4 pt = 49 mm; r 45 pt: 13.9 pt = 51 mm; r 55-60 pt: 14.5-15.1 pt = 53-55 mm -> the two spokes of a pair are almost parallel, opening ~11 deg toward the rim |
| Angular position of each spoke | r 146 mm: pair centre +/-19.5 deg; r 200 mm: +/-15.3 deg (so mid-radius spacing looks nearly even: 39 deg within a pair, 33 deg between pairs) |
| Spoke face width | ~9 pt = ~32 mm at r ~165 mm; ~13 pt = ~47 mm near the hub (r ~110 mm, merges into the hub pad); ~10 pt = ~36 mm where it meets the rim |
| Window inside a pair | from r ~92 mm (25 pt) to r ~225 mm (62 pt), ~69 mm wide between spoke edges at r 165 mm |
| Window between pairs | from r ~130 mm (35.5 pt) to r ~226 mm (62 pt) |
| Rim face (outer lip + visible barrel step) | r ~226-271 mm (62-74.5 pt) |
| Hub pad | solid disc r < ~92-130 mm with 5 bolt holes on PCD 114.3 (r 57.15 mm); bolt angular phase: one bolt at 12 o'clock on the 12 o'clock pair centreline, i.e. bolts at 0/72/144/216/288 deg, each at the root of a spoke pair [MEAS M] (re-rendered TPI p.36 at 288 dpi, 2026-10-25; corrected from "NOT resolved [EST L]"). Valve hole near the rim at ~4-5 o'clock between pairs |
| Centre cap | ~Ø 60-65 mm [MEAS L] |
| Face depth | not measurable from a face-on photo. Geometry fixes the hub face: front hub face is 241.3/2 - 45 = 75.7 mm inboard of the outer bead seat, rear 292.1/2 - 45 = 101.1 mm, so the rear face is ~25 mm deeper (more concave) than the front [MEAS H from official rim width/inset]; spoke faces run from the lip down to the hub pad [EST M] |
Finishes: Painted silver (standard), "IS F finish" dark graphite, Polished ($2,500) — see table above.

======================================================================
## 10. Tyres
======================================================================
| Item | Value | Tag |
|---|---|---|
| Standard OE | Bridgestone Potenza S001 (LFA-specific build), front 265/35ZR20 (95Y), rear 305/30ZR20 (99Y) | [REV] H European Rubber Journal 10 Jan 2011 ("begun supplying its high performance Potenza S001 tyres to production lines for the Lexus LFA"; JP, NA, EU); sizes [OFF] H |
| Asymmetric | "asymmetric Bridgestone tyres" (asymmetric tread) | [OFF] H UK release; "左右非対称トレッドパターン", "新しいトレッドパターン" [OFF] TPI-Handling p.37 |
| Construction aim | section height and rim size chosen and carcass tuned so that LATERAL stiffness exceeds VERTICAL stiffness (normally the reverse); grip in wet and dry; developed at the Nurburgring | [OFF] H TPI-Handling p.37 |
| Bespoke | "Selbst die Reifen werden von Bridgestone extra fur den LFA produziert" | [REV] motor1 DE; Autocar "bespoke Bridgestone tyres" |
| N-package OE | Bridgestone Potenza RE070 ("estos neumaticos son equipamiento standard en esta version del LFA") | [OFF] H Lexus Espana 2011; global.toyota 497922 ("The standard tires for the vehicle, Bridgestone Potenza RE070") |
| Cold pressure | 2.3 bar front (230 kPa) per fitment database; 33 psi F/R per tirepressure.com | [REV] L (owner's manual not found) |
| Sidewall markings to model | "BRIDGESTONE" and "POTENZA" (large, raised), "S001" (or "RE070" on N-package), size "265/35ZR20 95Y" / "305/30ZR20 99Y", DOT code (US); no OE star/N-marks known | [EST M] typical Bridgestone layout |
| Tread | S001: asymmetric, 4 circumferential grooves, solid outer shoulder; RE070: asymmetric, 3 wide grooves, large solid shoulders | [EST M] from Bridgestone catalogue knowledge; verify |
Not to use: the 2007 Detroit LF-A concept's "concept Potenza" 265/35R20 / 305/30R20 (sister-model; concept).

======================================================================
## 11. Hubs, bearings, electronics
======================================================================
| Item | Value | Tag |
|---|---|---|
| VDIM | Vehicle Dynamics Integrated Management: co-ordinates ABS, VSC (stability) and TRC (traction) using brake operation, yaw and roll rates, individual wheel speeds, longitudinal/lateral/vertical acceleration; "Sport mode" tuned specially for the LFA | [OFF] H UK release; global.toyota JP (スポーツモード付VDIM) |
| VDIM modes | 3 modes: NORMAL, WET, SPORT ("3モード VDIM") | [OFF] H TPI-Handling p.38; C&D "3-mode" [REV] |
| VDIM extra sensors | dedicated vertical-acceleration and roll-rate sensors; an attitude-angle observer estimates road bank angle (from ~2 deg circuit corners to ~20 deg banking like the Karussell) so VDIM does not intervene unnecessarily on banked turns | [OFF] H TPI-Handling p.38 |
| Drive modes affecting brake/engine logic | Auto, Sport, Normal, Wet (dial on dashboard) | [OFF] H |
| ECB | electric pump brake actuation | [OFF] H |
| Wheel-speed sensors | 4 (ABS) | [OFF] implied by "individual wheel speeds" |
| Hub bearings | not published; [EST] sealed double-row angular-contact hub unit whose flange is threaded for the 5 wheel bolts (no studs [REV H]) | gap |
| Rear hubs | driven (CV-jointed half-shafts from the rear transaxle) | [OFF] layout |

======================================================================
## 12. Mass, weight distribution, ride height
======================================================================
| Quantity | Value | Tag |
|---|---|---|
| Kerb weight | 1,480 (lightest EU spec; JP 1,480) | [OFF] H |
| Distribution (official) | 48 : 52 -> axle loads at 1,480 kg: front 710, rear 770; per wheel 355 / 385 | [OFF] H ratio ("target"); [MEAS] arithmetic |
| Distribution (scales) | Edmunds production car 1,608 kg as tested, 50.1 % front (806 / 802 kg); C&D prototype 1,625 kg, 49.8 / 50.2 (809 / 816 kg) | Edmunds [REV] H (checked); C&D split [REV] L - not found on the cited archived C&D page, which gives only the 3,583 lb curb weight (2026-10-25) |
| Choice | Use 48 : 52 for the spec card (official, and the figure Lexus designed to); note that two independent weighings of real cars with fluids show ~50 : 50. Reason for the gap not stated anywhere ([EST] official figure likely refers to the 1,480 kg minimum-spec car without full fuel; fuel (73 L, ~53 kg) sits ahead of the rear axle) | — |
| Ground clearance | 115 | [OFF] H |
| Unsprung mass | not published as a total; [EST M] front ~44 kg/corner (corrected from ~42: Edmunds weighed a front wheel+tyre assembly at 58 lb = 26.3 kg [REV M, author comment on the suspension walkaround], so the 265/35ZR20 tyre is ~13.6 kg, not ~12) = wheel 12.7 [OFF] + tyre ~13.6 + CCM disc+bell ~6 + caliper ~4.5 + forged knuckle/hub/bearing ~5 + half of arms/damper/spring ~2; rear ~49 kg/corner = wheel 14.6 [OFF] + tyre ~13.5 + disc ~5 + caliper + parking caliper ~5 + forged carrier/hub ~6 + half arms/half-shaft ~5 | [EST] with [OFF] wheel masses |
| CG height | not published; [EST L] ~450 (low: dry sump, CFRP) |
| Mass placement (official) | engine and transmission within the wheelbase; oil/water pumps behind the engine; transmission and fuel tank ahead of the rear axle; radiator and electric fans behind the rear axle | [OFF] H global.toyota |

======================================================================
## 13. Nurburgring Package differences (separate car variant; do not merge into the base model)
======================================================================
| Item | Nurburgring Package | Tag |
|---|---|---|
| Units | 50 of the 500 (announced); auction catalogues: 64 built, 25 for the USA | [OFF] 50 (US release 10 May 2010; UK 2011); [REV] M 64 (RM Sotheby's; Supercar Nostalgia: 32 LHD + 32 RHD) |
| Suspension | "sport-tuned suspension" / "suspension designed for circuit racing" / "track-tuned suspension"; Tanahashi: "The suspension has a different adjustment" | [OFF] H; [REV] TTAC ch.5 |
| Ride height | 10 mm lower than standard (RM: "reduced by 0.4 inches") -> ground clearance ~105, wheel centres unchanged, body 10 mm lower | [REV] M (downgraded from H 2026-10-25: confirmed in RM Sotheby's lv23/mi24 and Supercar Nostalgia "Ride height was dropped by 10mm", but NOT in any Lexus/Toyota release checked - the US 10 May 2010 release, global.toyota 497922 and the UK Sep 2011 release do not mention ride height; the Japanese-press quote was not re-located) |
| Wheels | "exclusive black mesh-type wheels"; "custom wheels for improved maneuverability and stability"; BBS-sourced, magnesium (auction catalogue); "専用20インチマルチスポーク" forged magnesium, ~JPY 190,000 each (JP wheel guide, L) | [OFF] H black mesh-type; [REV] M BBS magnesium (RM Sotheby's #336: "replaced with those of magnesium sourced from BBS"); [REV] L cobby.jp |
| Wheel finish / design | black (matt/graphite); mesh (cross-spoke) design; size assumed unchanged 20 x 9.5J / 11.5J | [OFF] black mesh; size [EST M] |
| Tyres | Bridgestone Potenza RE070 ("dedicated high-grip tires"), sizes assumed as standard 265/35ZR20 / 305/30ZR20 | [OFF] H model; sizes [EST M] |
| Brakes | no change announced | [OFF] (absence) |
| Aero (for other reports) | larger CFRP front spoiler, fixed rear wing [OFF]; front canards ("winglets") | spoiler + wing [OFF] H (US 2010 and UK 2011 releases); canards are NOT named in those releases - [REV/photo] M only. Note "Winglets $200" also appears as an option on the STANDARD car's US price list (Lexus Enthusiast), so canards are not N-package-exclusive evidence |
| Power | 562 bhp / 420 kW (571 PS) | [OFF] |
| Colours | Whitest White, Orange (9K5), Black, Matte Black; interior black/red/violet | [OFF] US release; 9K5 [REV] |

======================================================================
## 14. Animation data
======================================================================
| Quantity | Value | Basis |
|---|---|---|
| Wheel spin | omega = v / 0.340 rad/s (both axles; front unloaded-driven radius ~0.341) | [MEAS H] 2.2 |
| Steering | road-wheel angle = SW angle / 14.3; SW range +/-423 deg (2.35 turns); inner 33.5 / outer 25.3 deg at full lock | [OFF] + [MEAS M] |
| Suspension travel | not published; use bump +55 / rebound -55 at the wheel centre (front), +60/-60 rear | [EST L] (supercar coil-over class) |
| Body roll / pitch | ~1.2 deg/g roll; ~0.8 deg/g pitch | [EST L] |
| Damper motion ratio | front ~0.85 (coil-over on the rear lower link, inboard of the ball joint); rear damper ~0.75 and rear spring ~0.6 (spring mid-span on the lower link, damper steeply reclined) | [EST L] from the Edmunds topology |
| Rear spring | animate separately from the rear damper (different pick-up points) | [REV H] topology |
| Ride-height mode | none (no lift system published) | [OFF] absence |
| Brake glow | CCM rotors do not visibly glow below ~700 deg C; skip | [EST] |

======================================================================
## Part list
======================================================================
| id | name | category | zone | visible assembled | description | key facts |
|---|---|---|---|---|---|---|
| cfrp-cabin-tub | CFRP cabin (centre cell) | structure | chassis | partly (sills, tunnel in interior) | The bonded carbon-fibre passenger cell ("CFRP cabin") that carries all loads between the aluminium front and rear frames. | 65 % of BIW mass CFRP; ~100 kg lighter than an Al body; body shell ~280 kg [OFF / MEAS] |
| cfrp-floor-tunnel | One-piece RTM floor and centre tunnel | structure | chassis | no (carpeted) | Floor pan and tunnel moulded in one shot so the cell's base is a single stiff part. | 1-shot RTM at 180 C; tunnel stacks the torque tube above 2 exhaust pipes, double-walled [REV/OFF] |
| cfrp-side-member | Side member (sill), L/R | structure | chassis | yes (door opening) | Main longitudinal beam each side, giving bending stiffness and side-impact strength. | prepreg, autoclave; corrugated CF + PU-foam core inside [REV] |
| cfrp-dash-panel | Dash panel (front bulkhead) | structure | chassis | no | Bulkhead between engine bay and cabin; anchors the steering column and pedal box. | 13-ply prepreg around PU-foam core with Al inserts [REV] |
| cfrp-braided-a-pillar-roof-rail | Braided A-pillar / roof side rail, L/R | structure | chassis | yes (painted, inside pillar trim) | Seamless hollow carbon tube woven on a circular loom to run from the A-pillar into the roof rail without joints. | 12 braided layers; 3-D loom by Toyota Industries; one of two such looms [REV] |
| cfrp-rear-bulkhead-parcel-shelf | Rear bulkhead and parcel shelf | structure | chassis | partly | Closes the cell behind the seats and separates it from the fuel tank and transaxle. | C-SMC (parcel shelf, some roof pieces) [REV] |
| front-crash-box | Front crash box, L/R | crash structure | chassis | no | Crushes progressively in a frontal impact to protect the cell. | CFRP, 3-D woven, 1.5x through-thickness energy absorption [OFF/REV] |
| rear-crash-box | Rear crash box, L/R | crash structure | chassis | no | Absorbs rear-impact energy ahead of the subframe. | extruded aluminium [OFF] |
| front-subframe | Front suspension member (subframe) | structure | engine-bay | partly (from below) | Hollow-section aluminium frame bolted to the cell; carries the engine mounts, front arms and the rack (4 rigid bolts). | hollow Al [OFF]; cast + extruded crash member [REV] |
| rear-subframe | Rear suspension member (subframe) | structure | underbody | partly | Massive hollow-section aluminium frame carrying the transaxle mounts and all rear links; replaceable for crash repair. | hollow Al [OFF]; bolted to CFRP [REV] |
| performance-rod | Performance rod (front) | structure | engine-bay | yes (bonnet open) | CFRP rod tying the front body frame members together for crisp steering response. | CFRP [OFF] |
| delta-brace | Delta brace (front) | structure | underbody | no | Triangular aluminium-extrusion brace joining the lower front members. | extruded Al [OFF] |
| under-brace | Under braces (set) | structure | underbody | no | Braces under the floor placed by CAE to raise torsional and bending stiffness. | [OFF]; layout [EST] |
| powertrain-mount | Powertrain mounts (2 engine + 2 transaxle) | chassis | engine-bay | no | Four mounts that hold the engine-torque-tube-transaxle unit to the frames; tuned from the race car. | 4 mounts [OFF] |
| cfrp-metal-insert | Aluminium inserts in CFRP joints | structure | chassis | no | Metal sleeves moulded into the CFRP so bolted joints clamp metal to metal ("metal-touch"). | [OFF] |
| door-structure | Door (Al inner, G-SMC skin), L/R | body/structure | exterior | yes | Door with an aluminium inner frame for side-impact strength and a glass-fibre SMC outer skin. | [OFF] |
| front-lower-arm-no1 | Front lower No.1 arm, L/R | suspension | chassis | partly (through wheel) | One of two separate forged lower arms replacing a lower wishbone; with No.2 it forms a virtual kingpin close to the tyre centre. | forged Al [OFF]; assumed to be the forward arm with the rubber stone-guard sleeve [REV H; No.1/No.2 mapping EST] |
| front-lower-arm-no2 | Front lower No.2 arm, L/R | suspension | chassis | partly | Second forged lower arm; carries the anti-roll-bar drop link on a pillow ball. | forged Al [OFF]; pillow ball [REV H] |
| front-upper-arm | Front upper arm (A-arm), L/R | suspension | chassis | no | Forged A-shaped upper arm on pillow-ball pivots controlling camber. | forged Al [OFF]; pillow balls [REV H] |
| front-knuckle | Front knuckle, L/R | suspension | chassis | partly | Forged aluminium upright carrying the hub bearing, the trailing-side caliper and the forward steering arm. | forged Al [OFF] |
| rear-upper-arm-no1 | Rear upper No.1 arm, L/R | suspension | chassis | no | One of two forged upper arms that together act as an upper wishbone. | forged Al [OFF] |
| rear-upper-arm-no2 | Rear upper No.2 arm, L/R | suspension | chassis | no | Second forged upper arm. | forged Al [OFF] |
| rear-lower-arm-no1 | Rear lower No.1 arm, L/R | suspension | chassis | no | Forged lower arm locating the bottom of the carrier. | forged Al [OFF] |
| rear-lower-arm-no2 | Rear lower No.2 (spring) arm, L/R | suspension | chassis | partly | Forged lower arm that bulges mid-span to seat the separate rear coil spring. | forged Al [OFF]; spring seat [REV H] |
| rear-toe-control-arm | Rear toe control arm, L/R | suspension | chassis | no | Arm behind the axle that fixes rear toe. | [OFF] name; position behind axle [REV H] |
| rear-carrier | Rear carrier (hub carrier), L/R | suspension | chassis | partly | Forged aluminium carrier holding the driven hub bearing, the 4-pot caliper and the parking caliper. | forged Al [OFF] |
| kyb-damper | KYB remote-reservoir aluminium monotube damper (x4) | suspension | chassis | partly | LFA-specific damper: main tube, base valve and a separate reservoir with a metal bellows. | Nikasil bore, DLC rod, metal bellows [OFF/REV H] |
| front-coil-spring | Front coil spring on threaded perch, L/R | suspension | chassis | partly | Coil-over spring around the front damper; integer number of turns to avoid side-loading the damper. | 80 N/mm [OFF] |
| rear-coil-spring | Rear coil spring (separate), L/R | suspension | chassis | no | Spring between the lower No.2 arm and an adjustable aluminium perch bonded to the CFRP frame. | 106 N/mm [OFF]; bonded perch [REV H] |
| front-anti-roll-bar | Front anti-roll bar + drop links | suspension | chassis | no | Hollow torsion bar reducing body roll. | hollow [REV] |
| rear-anti-roll-bar | Rear anti-roll bar + drop links | suspension | chassis | no | Hollow torsion bar balancing roll stiffness. | hollow [REV] |
| steering-rack | Rack and pinion with tie rods | steering | chassis | no | Front-steer rack, housing bolted rigidly at 4 points to the front suspension member; constant ratio. | 14.3:1, 2.35 turns [OFF]; 4-point mount [OFF] |
| steering-intermediate-shaft | Steering intermediate shaft + U-joints | steering | engine-bay | no | Links column to pinion with a narrow 10 deg joint crossing angle. | 10 deg [OFF] |
| eps-column | Column-assist EPS steering column | steering | interior | partly | Electric motor on the column adds assistance; tilt and telescopic. | [OFF/REV] |
| steering-support-bracket | Steering support bracket + braces | steering | interior | no | High-rigidity aluminium bracket that carries the EPS motor's reaction into the CFRP dash panel. | Al alloy [OFF] |
| front-ccm-disc | Front CCM brake disc, 2-piece, L/R | brakes | chassis | yes (through spokes) | Carbon-ceramic ventilated, cross-drilled disc: light and fade-free. | 390 x 34 [OFF] |
| rear-ccm-disc | Rear CCM brake disc, 2-piece, L/R | brakes | chassis | yes | As front, smaller. | 360 x 28 [OFF] |
| front-caliper | Front 6-piston fixed caliper, L/R | brakes | chassis | yes | Brembo-made opposed-piston aluminium caliper with "LEXUS" script, trailing side of the disc. | 6 pistons [OFF]; Brembo, LEXUS lettering [REV H]; 6 colours [OFF/REV] |
| rear-caliper | Rear 4-piston fixed caliper, L/R | brakes | chassis | yes | Brembo fixed caliper on the leading side of the rear disc. | 4 pistons [OFF]; Brembo [REV H] |
| brake-pads | CCM brake pads (set) | brakes | chassis | no | High-friction pads made for CCM discs. | [OFF] |
| ecb-actuator | ECB brake actuator / pump unit | brakes | engine-bay | no | Electrically generates brake pressure (brake-by-wire), with ABS/VSC modulation. | [OFF] |
| parking-caliper | Rear parking-brake caliper, L/R | brakes | chassis | partly (through spokes) | Small separate caliper on each rear CCM disc that holds the parked car; applied electrically. | switch by the driver's right shin (LHD) [REV H] |
| wheel-front | Front wheel, BBS forged 20 x 9.5J inset 45, L/R | wheels | exterior | yes | LFA-exclusive one-piece forged aluminium wheel with five twin-spoke pairs. | 12.7 kg [OFF]; 10 spokes in 5 pairs [MEAS M]; silver / dark graphite / polished |
| wheel-rear | Rear wheel, BBS forged 20 x 11.5J inset 45, L/R | wheels | exterior | yes | Wider rear version, face ~25 mm deeper. | 14.6 kg [OFF] |
| wheel-centre-cap | Wheel centre cap (x4) | wheels | exterior | yes | Covers the hub bore and carries the badge. | design not documented |
| wheel-bolt | Wheel bolt (x20) | wheels | exterior | yes | Bolts screw into the hub (no studs) to clamp the wheel. | 5 per wheel on PCD 114.3 [REV H/M]; thread not confirmed |
| tyre-front | Front tyre Bridgestone Potenza S001 265/35ZR20 95Y, L/R | tyres | exterior | yes | Asymmetric UHP tyre built for the LFA. | OD 693.5 [MEAS] |
| tyre-rear | Rear tyre Bridgestone Potenza S001 305/30ZR20 99Y, L/R | tyres | exterior | yes | Wider driven tyre. | OD 691.0 [MEAS] |
| tpms-sensor | TPMS valve sensor (x4) | wheels | exterior | valve only | Warns of low pressure. | [REV] |
| front-hub-bearing | Front hub bearing unit, L/R | chassis | chassis | no | Wheel bearing unit with a threaded 5-hole flange for wheel bolts (no studs). | [EST]; bolts [REV H] |
| rear-hub-bearing | Rear driven hub bearing unit, L/R | chassis | chassis | no | Driven wheel bearing splined to the half-shaft. | [EST] |
| nurburgring-mesh-wheel | Nurburgring Package mesh wheel (variant) | wheels | exterior | yes | Black BBS mesh-type wheel fitted only to N-package cars. | magnesium [REV M] |
| nurburgring-re070-tyre | Nurburgring Package Bridgestone Potenza RE070 (variant) | tyres | exterior | yes | Higher-grip road tyre standard on the N-package. | [OFF] |

======================================================================
## Reference images
======================================================================
| URL | Shows | View | Resolution | Measurement use |
|---|---|---|---|---|
| https://web.archive.org/web/20100705010039/http://www2.toyota.co.jp:80/jp/tech/new_cars/lexus/lfa/pdf/p31_p48.pdf — sheet 3 (pp.35-36) | OFFICIAL photos of the forged front arms + knuckle and rear arms + carrier (labelled), front damper cut-away, BBS wheel face and back (front-on, isolated) | component photos; wheel exactly face-on | vector PDF with embedded photos (A3) | BEST for spoke layout (used in 9.1) and arm shapes |
| same PDF — sheet 2 (pp.33-34) | official front and rear suspension geometry, top view and rear view (line drawings) | plan + rear elevation | vector | arm layout/topology; not dimensioned |
| same PDF — sheet 6 (pp.41-42) | official CFRP/Al/G-SMC process map on the body cut-away + body-shell mass chart | 3/4 cut-away | vector | which part is which process |
| same PDF — sheet 5 (pp.39-40) | steering column support bracket, braces, rack 4-point mount, 10 deg joint, D-shaped wheel | diagrams | vector | steering packaging |
| same PDF — sheet 8 (pp.45-46) | under braces, 2+2 powertrain mounts, performance rod (CFRP) and delta brace (Al) | diagrams | vector | structure X-ray |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6835-scaled.jpg | studio, dark car, front wheel near face-on | 3/4 front-side | 2560 x 2048 | wheel at ~(1101,1230) px, r_tyre ~195 px; shape reference only (my harmonic spoke count on it was inconclusive; use the official face photo instead) |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6834-scaled.jpg | studio, dark car | 3/4 side | 2560 x 2048 | wheel at ~(995,1209) px; shape only |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2015/05/Lexus-LFA-TPC-2015-007-scaled.jpg | wheel/brake close-up | close 3/4 | 2560 x 1703 | spoke and caliper detail, not to scale |
| https://media.lexus.co.uk/images/lfa-servicing-tmg-cologne-2014/ (LFA-servicing-1 ... 68) | cars on lifts at TMG Cologne: wheels off, underbody, suspension, brakes | various | up to 2560 px | best public views of suspension, CCM discs, calipers, subframes |
| https://media.lexus.co.uk/images/lfa-exterior/ (T_6821...T_6843, T_8984...T_8990) | official exterior set | various | 2560 px | overall proportions |
| https://pressroom.lexus.com/album/2012-lexus-lfa/ | official US album (60+ images incl. Nurburgring Edition 001-003) | various | high | N-package mesh wheels (images 47-49) |
| https://www.motorauthority.com/image/100337722_lexus-lfa-carbon-fiber-loom | circular loom braiding the A-pillar | detail | web | braid form only (returns HTTP 403 to scripted fetch on 2026-10-25; may be bot-blocking rather than dead - check in a browser) |
| https://gigazine.net/gsc_news/en/20111201-lexus-factory-tms2011 | official LFA Works diorama: braiding, RTM floor, prepreg autoclave | diorama | web | construction sequence |
| https://monoist.itmedia.co.jp/mn/spv/1801/05/news015_3.html | KYB LFA damper on display (photo caption) | detail | web | damper shape |
| https://web.archive.org/web/2016/http://static.ed.edmunds-media.com/unversioned/img/track-tests/2012-lexus-lfa/2012_LFA_1600_suswalk_fr_det_larm_dualp_a-thumb-717x478-84316.jpg | front: the two separate lower links bolted into the knuckle (Edmunds walkaround) | underside | 717 x 478 | topology only |
| .../2012_LFA_1600_suswalk_fr_det_stab_shock_a-thumb-717x477-84318.jpg and ..._fr_det_stab_shock_fr_a-thumb-717x477-84328.jpg (same base URL) | front coil-over with threaded perch, remote reservoir, ARB drop link | detail | 717 x 477 | shapes |
| .../2012_LFA_1600_suswalk_fr_det_brk_1-thumb-717x478-84330.jpg, ..._fr_det_brk_2-thumb-717x478-84332.jpg | front LEXUS-script Brembo 6-pot caliper, 2-piece CCM disc, bridge bolt, wear sensor | detail | 717 x 478 | caliper/disc form |
| .../2012_LFA_1600_suswalk_rr_oa-thumb-717x478-84337.jpg, ..._rr_det_upper_link_2-...-84344.jpg, ..._rr_det_lower_link-...-84346.jpg, ..._rr_det_toe_lower_link-...-84348.jpg, ..._rr_det_spring-...-84350.jpg | rear: upper link pair, lower links, toe link, separate spring and bonded perch | underside | 717 x 478 | topology |
| .../2012_LFA_1600_suswalk_rr_det_sframe_1-...-84356.jpg, ..._rr_det_sframe_2-...-84362.jpg | rear aluminium subframe bolted to the CFRP frame, transaxle, belly pan | underside | 717 x 478 | subframe form |
| .../2012_LFA_1600_suswalk_rr_det_brake-thumb-717x478-84367.jpg | rear Brembo 4-pot caliper + small parking caliper | detail | 717 x 478 | caliper positions |
| https://monoist.itmedia.co.jp/mn/articles/1001/01/news008_2.html | Toyota Industries LFA CFRP parts (crash box, roof side rail, floor) — photo 13 | detail | web | part shapes |

======================================================================
## Gaps and estimates
======================================================================
Found late and now used (official Toyota press book, Handling chapter): spring rates 80/106 N/mm, wheel
masses 12.7/14.6 kg, inset 45 F/R, PCD 114.3, forged Al knuckles/carriers/arms, 5-arm rear and split-lower
front, damper internals, 3-mode VDIM, rack 4-point mount, 10 deg joint angle, Ø360 wheel, hollow Al
suspension members, metal-touch joints, performance rod/delta brace, 4 powertrain mounts, body-shell
~280 kg (chart reading).
Not found (searched official, press, JP and EN sources; the shared web-search budget ran out mid-task, after
which only direct fetches of known URLs were used):
- Torsional stiffness number, tub/subframe masses, hardpoint coordinates, alignment settings, damping,
  suspension travel, ARB diameters, unsprung mass total, CG height: not published. Values given are [EST].
- The other chapters of the Toyota press book (Response = brakes/ECB?, packaging, spec sheet) are not
  archived; they may hold brake and packaging numbers.
- Rear multilink: topology now known from Edmunds (2 upper + 2 lower + toe link, separate spring on a
  lower link); hardpoint coordinates remain [EST].
- Front: upper A-arm + two separate forged lower links (Edmunds); whether the damper's lower end mounts on
  the rear lower link or on the knuckle is not stated [EST rear lower link].
- EPS supplier: not published. (Rack position is now confirmed front-steer by Edmunds.)
- Brake: CCM disc maker (Brembo/SGL?), drilling pattern, vane count and piston sizes not found. Brembo
  make, LEXUS script and caliper clock positions come from the first-hand Edmunds walkaround (text +
  comments), not from Lexus text; Lexus itself only says "six-piston aluminium callipers".
- Parking brake: separate small rear caliper and electric switch confirmed; actuator type and caliper size
  not documented.
- Wheel: spoke layout measured from the official face photo (5 twin-spoke pairs) but the absolute scale
  assumes the photo silhouette is the 543 mm rim flange (+/-7 %); face depth/concavity, bolt angular phase,
  centre-cap design and finish colours (beyond the names) are not documented. Wheel bolt thread/torque not
  confirmed (databases claim M12 x 1.5 nuts, 110 N.m, which conflicts with the bolts seen by Edmunds).
- Tyre cold pressures: database values only.
- N-package: exact damper/spring changes, mesh-wheel spoke count and form, whether magnesium (auction
  claim) and the RE070 sizes: not officially documented.
- Weight distribution: official 48:52 vs two independent scale readings ~50:50 (unexplained; see 12). Only
  the Edmunds 50.1 % reading was re-located in a source on 2026-10-25; the C&D 49.8/50.2 is unsourced.
- Estimates used throughout: all hardpoint coordinates (sections 4-5), structure zone coordinates (3.3),
  brake disc/caliper detail dimensions (8.3), loaded radius, unsprung masses, motion ratios, ride
  frequencies, travel, CG height. Each is tagged [EST] with its basis.

======================================================================
## Verification (2026-10-25)
======================================================================
Independent fact-check of the key claims. Method: re-read the primary Toyota press book (the only primary
source for many items) and cross-checked against independent official pages (lexus.jp 主要諸元表, media.lexus.co.uk,
global.toyota EN/JP, pressroom.lexus.com) and first-hand press data. Arithmetic re-computed. The web-search
quota ran out partway through, so the remaining checks used direct fetches of known URLs only.

| Claim | Verdict | Evidence URL |
|---|---|---|
| Wheelbase 2,605; track 1,580 / 1,570 (EU spec) | confirmed | https://global.toyota/en/detail/308263 ; https://web.archive.org/web/20160222172750/http://lexus.jp:80/models/lfa/spec/ ; C&D specs 62.2/61.8 in https://www.caranddriver.com/lexus/lfa/specs |
| Overhang 940 / 960 (sum = 4,505) | confirmed | https://media.lexus.co.uk/lexus-lfa/ |
| Ground clearance 115 mm; min. turning radius 6.1 m | confirmed | lexus.jp spec (archived, above); https://221616.com/catalog/lexus/lfa/201012_201212/10071060/ ; motor1 DE 115 mm |
| BIW CFRP 65 % / Al 35 %; ~100 kg lighter than Al body | confirmed | https://media.lexus.co.uk/lexus-lfa/ ; global.toyota 308263 ("100kg lighter than a comparable aluminum cabin"); TPI p.41 ("約100kg") |
| Body-shell mass ~280 kg (chart reading) | confirmed (MEAS M); note A car is a steel body | https://web.archive.org/web/20100705010039/http://www2.toyota.co.jp:80/jp/tech/new_cars/lexus/lfa/pdf/p31_p48.pdf (p.42, re-rendered) |
| Front upper + lower No.1/No.2; rear upper No.1/No.2, lower No.1/No.2, toe control arm | confirmed | TPI p.33-35 (above); Edmunds walkaround https://web.archive.org/web/20110518092812/http://blogs.insideline.com/straightline/2011/04/2012-lexus-lfa-suspension-walkaround.html |
| Forged Al knuckles, carriers, arms | confirmed | TPI p.35; Edmunds ("two forged aluminum links") |
| Spring rates 80 / 106 N/mm | confirmed (single primary source) | TPI p.35 |
| KYB monotube, separate reservoir, metal bellows, Nikasil bore, DLC rod, base valve | confirmed | TPI p.35; https://monoist.itmedia.co.jp/mn/spv/1801/05/news015_3.html |
| Rear spring separate, bonded adjustable Al perch; front threaded coil-over | confirmed | Edmunds walkaround (above) |
| Steering 14.3:1, 2.35 turns; column-assist EPS, constant-rate R&P | confirmed | https://media.lexus.co.uk/lexus-lfa/ ; https://www.caranddriver.com/lexus/lfa/specs ; https://lexusenthusiast.com/2009/10/21/full-lexus-lfa-press-release/ |
| Front-steer; gearbox 4-point rigid mount; 10 deg crossing angle; Ø360 / 28 mm cut | confirmed | TPI p.39-40; Edmunds ("tie rods ... act at the front of the knuckle") |
| Lock angles 25.3 / 33.5 deg (mean 29.4 vs 29.6) | confirmed (arithmetic) | derived from lexus.jp spec |
| CCM cross-drilled ventilated discs 390x34 / 360x28; 6-pot / 4-pot | confirmed | https://media.lexus.co.uk/lexus-lfa/ ; Edmunds track test (15.4 / 14.2 in) |
| Brembo-made, "Lexus" lettering; separate rear parking caliper | confirmed | Edmunds walkaround; RM Sotheby's fl13 ("Brembo-sourced aluminum brake calipers") |
| Electric parking brake, switch by right shin (LHD) | confirmed | https://web.archive.org/web/2010/http://www.caranddriver.com/reviews/car/10q1/world_exclusive!_2012_lexus_lfa_tested-short_take_road_test |
| Six caliper colours; Black/Red no cost, Yellow/Blue/Silver/Gold US$1,000 | confirmed | https://lexusenthusiast.com/2010/03/03/lexus-lfa-official-us-pricing-details/ ; https://web.archive.org/web/20110429194207/http://www.lexus-lfa.com:80/configurator/xml/config.xml (6 caliper tints) |
| BBS forged 20x9.5J / 20x11.5J, inset 45, PCD 114.3, 12.7 / 14.6 kg | confirmed | TPI p.36; media.lexus.co.uk (sizes, BBS); koleso.ee (ET45, 5x114.3) |
| 10 spokes as 5 twin pairs at 72 deg | confirmed (visual re-check of TPI p.36) | TPI p.36 |
| Wheel bolts, not studs | confirmed | Edmunds walkaround (+ author comment on special-socket bolt heads) |
| OE tyres Potenza S001 265/35ZR20 95Y / 305/30ZR20 99Y | confirmed | https://www.european-rubber-journal.com/article/2077711/bridgestones-picked-for-oe-on-lexus-lfa ; Edmunds track test; TPI p.37 (sizes) |
| N-package standard tyre Potenza RE070 | confirmed | https://global.toyota/en/detail/497922 ; https://prensa.lexusauto.es/wp-content/uploads/2011/09/El%20Lexus%20LFA%20vuela.pdf |
| N-package black mesh-type wheels; BBS magnesium; ride height -10 mm | partly confirmed: "black mesh-type wheels" [OFF]; magnesium and -10 mm only in auction/enthusiast sources, NOT in the cited pressroom PDF -> ride height downgraded to [REV] M | https://pressroom.lexus.com/?generate_pdf=54719 ; https://rmsothebys.com/auctions/mi24/lots/r0097-2012-lexus-lfa-nurburgring-package ; https://supercarnostalgia.com/blog/lexus-lfa |
| Official 48:52; Edmunds 50.1 % front at 3,546 lb | confirmed | global.toyota 308263; TPI p.31; https://web.archive.org/web/20110415002719/http://blogs.insideline.com:80/straightline/2011/04/il-track-tested-2012-lexus-lfa-vs-2011-porsche-911-gt2-rs.html |
| C&D prototype 49.8 / 50.2 at 3,583 lb | unverifiable (curb weight confirmed; split not on the cited page) | C&D archived page (above) |
| Rolling radius ~340 mm from per-gear speeds | confirmed for 1st-5th (0.339-0.343 m); 6th-gear "check" corrected as non-independent | media.lexus.co.uk (gear speeds); lexus.jp (ratios) |
| VDIM 3 modes NORMAL/WET/SPORT; vertical-accel/roll-rate sensors; bank-angle observer | confirmed | TPI p.38; C&D specs ("3-mode VDIM system") |
| Front crash box CFRP; rear extruded Al; doors Al inner + G-SMC skin | confirmed | https://lexusenthusiast.com/2009/10/21/full-lexus-lfa-press-release/ ; https://media.lexus.co.uk/lexus-lfa/ |
| One-shot RTM at 180 deg C; torque tube on top, exhaust directly beneath | confirmed | https://www.wardsauto.com/news/archive-wards-lexus-carbon-fiber-use-leads-to-less-expensive-application/775373/ ; https://web.archive.org/web/20110424153336/http://blogs.insideline.com:80/straightline/2011/04/2012-lexus-lfa-engine-walkaround.html ; global.toyota 308263 ("vertically stacked") |
| Hollow Al suspension members; CFRP performance rod + extruded-Al delta brace; under braces; 2+2 powertrain mounts | confirmed | TPI p.43-46 |
| 2025 "Lexus LFA Concept" = BEV on GR GT-derived Al structure | confirmed; reveal date added (4 Dec 2025 US / 5 Dec JST) | https://www.caranddriver.com/lexus/lfa ; https://pressroom.lexus.com/event/lexus-lfa-concept/ |
| Production end day "17 Dec 2012" | corrected to "14 (or 17) Dec 2012, conflicting" | https://rmsothebys.com/auctions/fl13/lots/r319-2012-lexus-lfa/ ; Wikipedia (internally inconsistent) |
| RM lv23 N-package "#369" | corrected to serial 371 (VIN ...369) | https://rmsothebys.com/auctions/lv23/lots/r0018-2012-lexus-lfa-nurburgring-package |
| Wheel centre cap "not documented"; bolt phase "not resolved" | corrected: black cap with chrome L shown, and bolt at 12 o'clock on the pair centreline, both on the official photo | TPI p.36 |
| Front unsprung ~42 kg (tyre ~12 kg) | corrected to ~44 kg (Edmunds weighed a front wheel+tyre at 58 lb = 26.3 kg) | Edmunds walkaround comments |

Link spot-check (24 URLs, 2026-10-25): HTTP 200 for global.toyota/jp/detail/1304060, the Lexus Espana PDF,
TTAC ch.2 and ch.3, MONOist 2010 and 2018, GIGAZINE, carview, motor1 DE, Supercar Nostalgia, koleso.ee,
221616.com, the three media.lexus.co.uk JPGs, the lfa-servicing and lfa-exterior galleries, the pressroom
2012-lfa album, the Edmunds archived thumbnails (5 checked), Autocar, bestcarweb, RM Sotheby's (3 lots), the
archived press-book PDF, lexus.jp spec, config.xml, the Inside Line archives and the archived C&D 2010 page.
Live edmunds.com walkaround: 403 (as the file already says; archive works). motorauthority.com image page:
403 to scripted fetch (marked). No dead links found.

Summary: none of the 30 key claims was refuted. Every Toyota press-book figure (spring rates, wheel masses,
inset/PCD, arm layout, damper internals, steering-mount details, VDIM, structure items) reads exactly as
reported. The official dimensions match on three independent official pages, and the derived arithmetic (lock
angles, tyre diameters, hub-face positions, axle loads, gear-speed rolling radius) re-computes correctly. The
corrections are small:
- the production end day (sources conflict);
- an auction lot's serial number;
- the C&D 49.8/50.2 weight split, which cannot be found in the cited page and is downgraded to L;
- the N-package -10 mm ride height and magnesium wheels, which come only from auction/enthusiast sources and
  not from the cited Lexus release (downgraded to M);
- the 6th-gear rolling-radius "check", which is circular;
- front unsprung mass (Edmunds' 26.3 kg front wheel+tyre weighing);
- wheel centre-cap and bolt-phase details, which are actually visible on the official photo;
- the body-shell chart legend (comparison car A is steel);
- N-package canards, which are not named in the official releases.
No content from the LF-A concepts, the Roadster or the 2025 BEV LFA Concept was found mixed into the
standard-car data.
