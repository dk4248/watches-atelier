LEXUS LFA (LFA10, 2010-2012): POWERTRAIN BRIEF FOR A TO-SCALE MODEL
(engine 1LR-GUE, induction and sound system, fuel, ignition, exhaust, cooling, lubrication, accessory drive,
clutch, front counter gear, torque tube and propshaft, ASG transaxle, Torsen LSD, driveshafts)

STATUS: complete (all sections written and checked, 25 Oct 2026).

Conventions: millimetres, kg, degrees, rpm. Vehicle frame (OEM body grid): origin on the ground plane, on the
car's centre plane, directly below the FRONT axle centreline. +X REARWARD (rear axle at x = +2605, nose at
x = -940, tail at x = +3565), +Y to the driver's RIGHT, +Z UP. Heights at kerb weight / standard ride height.
The left-hand-drive car is described; the powertrain is identical for RHD (only the pedal box/steering side
changes, and on RHD the brake/clutch-actuator hydraulics on the bulkhead mirror; not researched in detail).
Engine-local terms: "front of engine" = -X end (accessory belt); "right bank" = +Y bank, "left bank" = -Y bank.
Tags: [OFF] manufacturer (press kit, spec table, official history, Yamaha papers), [REV] journalist, encyclopedia,
auction, parts reseller or forum, [MEAS] measured from an image or derived (arithmetic shown), [EST] engineering
estimate (basis stated). Confidence H/M/L. Short source keys (e.g. LUS-KIT) are defined in the Sources list.

======================================================================
## Sources (primary first; keys used in the text)
======================================================================
| Key | Source | URL |
|---|---|---|
| LUS-KIT | [OFF] Lexus USA press kit "LFA" (text dated Oct 2009, PDF re-issued 10 Nov 2011), chapters Engine, Gearbox, Sound, Dynamics, Safety, Manufacturing | https://s3.amazonaws.com/toyota-cms-media/toyota-pdfs/LFA_Release_10_11_2011.pdf (linked from https://pressroom.lexus.com/lfa-new-flagship-for-lexus-performance-models/) [LINK CHECK 2026-10-25: the PDF now returns HTTP 403 (S3 AccessDenied) and has no Wayback snapshot - treat as DEAD; the pressroom page still links to it. Most LUS-KIT facts were re-confirmed from LINT-TF/LINT-TF2, TMC09 and LUK09; those that rest on LUS-KIT alone are listed as unverifiable in the Verification section] |
| LUK09 | [OFF] Lexus UK media, "Lexus LFA - Ultra-exclusive supercar announced for production", 21 Oct 2009, with TECHNICAL SPECIFICATIONS table (gear ratios, electrics) | https://media.lexus.co.uk/lexus-lfa/ (text read via https://media.lexus.co.uk/wp-json/wp/v2/posts?slug=lexus-lfa) |
| TMC09 | [OFF] Toyota global newsroom, "Lexus Debuts LFA", 21 Oct 2009 (EN) | https://global.toyota/en/detail/308263 |
| TMC09J | [OFF] same release in Japanese, "LEXUS、LFAを発表" | https://global.toyota/jp/detail/1304060 |
| T75-DT | [OFF] Toyota 75-year history, Technical development / Drivetrain, item 1-13 "LFA drivetrain unit" + 3 figures (layout, front transmission oil circuit, mount layout) | https://www.toyota.co.jp/jpn/company/history/75years/data/automotive_business/products_technology/technology_development/drive_train/details_window.html#supplement113 |
| T75-EN | [OFF] Toyota 75-year history, Engines, "V型10気筒ガソリンエンジン" + cross-section figure with labelled Toyota-first technologies | https://www.toyota.co.jp/jpn/company/history/75years/data/automotive_business/products_technology/technology_development/engines/details_window.html#supplement36 |
| YMTR | [OFF] Yamaha Motor Technical Review No.47, "レクサスLFAスーパースポーツエンジン 1LR-GUE こだわり生産" (Special manufacturing system for the 1LR-GUE), K. Suzuki et al. (pp. 98-108) | https://global.yamaha-motor.com/jp/design_technology/technical/publish/pdf/browse/47gr05.pdf |
| YM-SHOW | [OFF] Yamaha Motor "Communication Plaza" collection page, 2011 Lexus LFA (1LR-GUE) | https://global.yamaha-motor.com/showroom/cp/collection/am_lfa/ (JP: https://global.yamaha-motor.com/jp/showroom/cp/collection/am_lfa/) |
| YC09 | [OFF] Yamaha Corporation news release, acoustic design of the LFA engine sound, 21 Oct 2009 | https://archive.yamaha.com/en/news_release/2009/20091021.html |
| LUK-SND | [OFF] Lexus UK media, "Sounds Spectacular", 11 Dec 2009 | https://media.lexus.co.uk/sounds-spectacular/ |
| LUK-GR12 | [OFF] Lexus UK media, "GAZOO Racing Lexus LFA", 20 Jun 2012 (repeats the road-car spec table) | https://media.lexus.co.uk/gazoo-racing-lexus-lfa/ |
| LPR-NBR | [OFF] Lexus USA pressroom, "Lexus Introduces 2012 LFA Nürburgring Package", 10 May 2010 | https://pressroom.lexus.com/lexus-introduces-2012-lfa-nurburgring-package/ |
| LUK-NBR10 | [OFF] Lexus UK, "Lexus Unleashes The Ultimate LFA", 29 Mar 2010 | https://media.lexus.co.uk/lexus-unleashes-the-ultimate-lfa/ |
| LUK-NBR11b | [OFF] Lexus UK, "Nürburgring by Name and by Nature", 7 Sep 2011 | https://media.lexus.co.uk/nurburgring-by-name-and-by-nature/ |
| LPR-CONC | [OFF] Lexus USA pressroom, "Lexus LFA Concept debuts as all-electric sports car", 4/5 Dec 2025 (NOT the target car) | https://pressroom.lexus.com/lexus-lfa-concept-debuts-as-all-electric-sports-car/ |
| SAE11 | [OFF] SAE 2011-01-1427, T. Kobayashi, M. Morise, T. Kano, M. Imafuku, M. Yamada (Toyota), "New Drivetrain for Toyota's Flagship Lexus LFA Sports Car" (abstract only read) | https://saemobilus.sae.org/papers/new-drivetrain-toyotas-flagship-lexus-lfa-sports-car-2011-01-1427 |
| MF-26 | [REV] Motor-Fan (JP), "トヨタ／レクサス V型10気筒自然吸気【1LR-GUE】", 17 Feb 2026 (spec table + text on dry sump, valves, throttles) | https://motor-fan.jp/article/1395343/ |
| MF-21 | [REV] Motor-Fan (JP), "レクサスLFAのV10エンジンはいかにして生み出されたか" (Feb 2010 interview with the engine team, pub. 16 Jul 2021), pages 1-6 | https://motor-fan.jp/article/781174/ (pages /2/ ... /6/) |
| CW09a | [REV] Car Watch (JP), Tokyo Motor Show 2009 report incl. powertrain cut model and bare V10 photos | https://car.watch.impress.co.jp/docs/event_repo/2009tokyo/323349.html |
| CW09b | [REV] Car Watch (JP), LFA press launch, 21 Oct 2009 (single-plate dry clutch, push-button reverse) | https://car.watch.impress.co.jp/docs/news/323207.html ; https://car.watch.impress.co.jp/docs/news/324913.html |
| CD10 | [REV] Car and Driver, "Tested: 2012 Lexus LFA", Mar 2010 (auto-upshift at ~9,200 rpm, test data) | https://www.caranddriver.com/reviews/a15127600/2012-lexus-lfa-instrumented-test/ |
| CD09 | [REV] Car and Driver, "2012 Lexus LFA" first drive, Oct 2009 (Torsen LSD in transaxle, KYB dampers) | https://www.caranddriver.com/reviews/a16580655/2012-lexus-lfa-review/ |
| GULLIVER | [REV] Gulliver (221616.com) Japanese catalogue, CBA-LFA10 (homologated JP data: 480 N·m/7,000 rpm, 73 L) | https://221616.com/catalog/lexus/lfa/201012_201212/10071060/ |
| LPN | [REV] LexusPartsNow (Lexus OEM parts reseller), 2012 LFA part listings (names, LH/RH, item weights) | e.g. https://www.lexuspartsnow.com/oem-2012-lexus-lfa-radiator.html (other slugs listed where used) |
| WIKI-EN / WIKI-JA | [REV] Wikipedia "Lexus LFA", "Toyota LR engine", ja "レクサス・LFA" (used for leads; each claim re-checked or flagged) | https://en.wikipedia.org/wiki/Lexus_LFA ; https://en.wikipedia.org/wiki/Toyota_LR_engine ; https://ja.wikipedia.org/wiki/レクサス・LFA |
| COMMONS | [REV] Wikimedia Commons photos: Aisin drivetrain display TMS 2009 ("Lexus LFA 031.JPG"); bare LFA, TMS 2011 ("Lexus LFA engine bay, without bodywork.jpg") | https://commons.wikimedia.org/wiki/File:Lexus_LFA_031.JPG ; https://commons.wikimedia.org/wiki/File:Lexus_LFA_engine_bay,_without_bodywork.jpg |
| LINT-TF | [OFF] lexus-int.com "LFA Technology Features" (engine, sound, ASG, balance, chassis), archived 2013 (480 N·m at 7,000 rpm; twin sub-mufflers; surge-tank ribs; rev-matching; Japan model 180 km/h limit) | http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-01.html |
| LINT-TF2 | [OFF] lexus-int.com "LFA Technology Features: Aerodynamic Design / Heat Management / Craftsmanship", archived 2013 (twin rear radiators, low-mounted centrifugal water pump, aluminium coolant plumbing, V-bank oil cooler, full-length heat tunnel) | http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-02.html |
| LUS-SPEC | [OFF] lexus.com (USA) LFA Specifications, archived 1 Apr 2013 (engine type line, dual VVT-i, Torsen, magnesium paddles; contains some evident typos, see text) | http://web.archive.org/web/20130401040705/http://www.lexus.com:80/models/LFA/specs/ |
| LUK-SERV | [OFF] Lexus UK media gallery "LFA Servicing - TMG Cologne" (2014): engine bay and underbody photos | https://media.lexus.co.uk/images/lfa-servicing-tmg-cologne-2014/ |

Sister-model / name contamination warnings (checked):
- LF-A concepts (2005, 2007, 2008 Roadster) had twin rear radiators, different engines/transmissions in
  development; nothing in this file is taken from them unless a production source repeats it.
- The 2025 "Lexus LFA Concept" is a battery-electric sports-car concept shown at Woven City on 5 Dec 2025,
  developed alongside the GR GT / GR GT3, "all-aluminum body frame" [OFF LPR-CONC]. It has no V10, no ASG; any
  2025-2026 article about "LFA" + "electric" is NOT about this car.
- "Code X" Nürburgring race car (2014) used a 5.3 L bored-out 1LR [REV MF-26]; GAZOO race cars ran 120 L
  tanks and 34.2 mm restrictors [REV WIKI-EN]: none of this applies to the road car.
- The engine code appears as "1LR-GSE" in the Lexus UK spec table (LUK09, LUK-GR12); this is a typo: every
  Toyota/Yamaha source and the parts catalogue (LPN "1LRGUE") say 1LR-GUE.

======================================================================
## 0. Identity and scope (powertrain view)
======================================================================
| Item | Value | Tag / source | Conf. |
|---|---|---|---|
| Model / chassis code | Lexus LFA, type LFA10 (Japan type-approval code CBA-LFA10; US VIN pattern JTHHX8BH...; parts catalogue sub-model "LFA10L-FCRAFA") | [OFF/REV] GULLIVER; LPN; identity.md | H |
| Production | 500 cars, hand-built at the "LFA Works" (LFA工房) in Toyota's Motomachi plant, Toyota City; max 20 cars/month; Dec 2010 - Dec 2012 | [OFF] LUS-KIT ("Lexus LFA Works at the Motomachi plant", "no more than 20 a month"); TMC09 | H |
| Engine builder | 1LR-GUE co-developed with and manufactured by Yamaha Motor (AM division), cell production, 1 engine/day, ~500 engines in ~2 years; each engine assembled start-to-finish by one "expert" in 3 days; an aluminium name plate carries the assembler's name. Location (added 2026-10-25): Lexus International says "a metallic label bearing his signature will be attached to the left cylinder head of each engine" [OFF LINT-TF2] - see the conflict note in 6.1 item 4 | [OFF] YMTR; YM-SHOW; LINT-TF2; LUS-KIT ("each V10 engine will be hand-built by a single engineer and bear his signature") | H |
| Transmission builder | Aisin AI (now Aisin): 6-speed ASG, Toyota type RB60M, Aisin internal name SA6; front counter gear assy listed as "FA1" on a Commons caption | [REV] WIKI-JA (cites Nikkei Tech-On 2009); COMMONS caption | M (RB60M/SA6), L (FA1) |
| ASG control concept | sequential shift system adapted by Kongsberg Devotek (Norway) from the Toyota MR2/MR-S SMT | [REV] WIKI-EN citing dn.no 2012 | L-M |
| Layout | front-mid engine (behind the front axle centreline for most of its mass), rear-wheel drive, rear transaxle, engine and transaxle joined by a rigid torque tube | [OFF] LUS-KIT, T75-DT, SAE11 | H |
| Weight distribution | 48:52 front:rear (target/claimed) | [OFF] TMC09, LUS-KIT | H |

======================================================================
## 1. Architecture and positions in the vehicle frame
======================================================================
1.1 Chain of components (front to rear) [OFF T75-DT, SAE11, LUS-KIT; WIKI-JA for the propshaft-in-tube wording]
  crank -> flywheel -> dry single-plate clutch -> FRONT COUNTER GEAR (front transmission, reduction 1.259,
  raises the drive line above the crank so the engine can sit low and the exhaust can pass under the tube)
  -> propeller shaft running INSIDE the torque tube -> rear MANUAL TRANSAXLE (6-speed ASG gear set +
  final drive 3.417 + Torsen LSD) -> left and right rear drive shafts -> rear wheels.
  The two exhaust pipes run directly BELOW the torque tube in the centre tunnel ("2-storey" stack), which
  narrows the tunnel and let the seats move inboard (seat centres 720 mm apart [REV WIKI-JA]).

1.2 Measured side-elevation layout [MEAS L, see method]
Method: Toyota's official side-view drivetrain photo (T75-DT image supplement_img62.jpg, 455x131 px) is an
orthographic side view. Scale and longitudinal anchor: differential centre placed on the rear axle line
(x = 2605) and overall length engine-front to transaxle-rear taken as 2,880 mm from a perspective photo of the
2009 Tokyo show "wire-frame" display (CW09a tms143.jpg, wheelbase 588 px -> 4.43 mm/px at the wheel plane).
Result: 6.69 mm per original px. Cross-check: torque-tube OD = 15.5 px = 104 mm; differential side cover
35 px = 234 mm; engine overall height (sump to surge-tank top) 102 px = 680 mm: all plausible. Uncertainty
about +/-100 mm in x, +/-40 mm in z.
| Item | x (mm) | z (mm) | Notes |
|---|---|---|---|
| Front of engine (crank pulley face / accessory drive) | -125 | ~340 (crank axis) | engine front is ~0.1 m AHEAD of the front axle; tms143 photo gives -230 (perspective), so -125...-230 |
| Cylinders 1/2 (front pair) bore axes | ~ +30 | | [EST] front cover + bank offset ~150 mm behind the pulley face |
| Cylinders 9/10 (rear pair) | ~ +430 | | [EST] 4 x ~100 mm bore pitch behind cyl 1/2 |
| Rear face of block / flywheel / clutch | +605 | 340 | clutch housing starts here |
| Front counter gear housing | +605 ... +970 | input 340, output ~425 | output 85 mm above input [REV WIKI-JA, unverified] |
| Torque tube | +970 ... +2010 | axis ~425 | length ~1,040 mm, OD ~104 mm [MEAS L] |
| Transaxle case | +2010 ... +2730 | top ~560, bottom ~250 | gear case ahead of the axle, final drive on the axle line |
| Differential centre / drive-shaft axis | +2605 | ~340 | = rear wheel centre height (static loaded radius of 305/30R20 ~ 335-345) [EST] |
| Exhaust pipes in tunnel | +600 ... +2100 | ~220-320 | two pipes side by side, directly under the torque tube |
| Main silencer (titanium) | ~ +2750 ... +3250 | ~300-450 | "housed behind the rear transaxle gearbox" [OFF LUS-KIT]; x from tms143 (+2760...+3200) |
| Radiators (2) + fans | ~ +3050 ... +3400 | ~300-650 | "behind the rear axle", one each side behind the rear tyres [OFF TMC09; REV WIKI-JA]; see 10 |
| Fuel tank (73 L, saddle) | ~ +1700 ... +2400 | ~200-550 | "ahead of the rear axle", straddles the tunnel and collars the gearbox [OFF LUS-KIT] |
| Battery (12 V 48 Ah) | ~ +2600 | ~650 | "boot-mounted ... directly over the back axle" [OFF LUS-KIT]; i.e. in the luggage-area floor above the transaxle (z [EST L]) |
Crank centreline height: the crank axis sits at the same height as the differential centre in the Toyota
side view (orig px y = 94 for both), i.e. z ~ 340 [MEAS L]; crank-to-engine-bottom 23 px = 155 mm, so the
lowest point of the dry-sump pan is at z ~ 185 [MEAS L] (car ground clearance 115 mm [REV GULLIVER]).
Crank-to-top of surge tank 79 px = 530 mm -> top of surge-tank cover z ~ 870 [MEAS L], under the bonnet.
Lateral: crank axis on the car centre plane, y = 0 [EST M] (no source mentions a lateral offset; the
"offset" sources speak of the torque tube being offset vertically from the crank by the counter gear).
Installation angle: crank axis horizontal in the Toyota side view (torque tube and crank parallel) -> 0 deg
[MEAS L].

======================================================================
## 2. Engine 1LR-GUE: headline specification
======================================================================
| Item | Value | Tag / source | Conf. |
|---|---|---|---|
| Code | 1LR-GUE (Toyota suffixes: G = sporty twin-cam, E = electronic fuel injection; the meaning of U is not explained in any LFA source) | [OFF] TMC09, YMTR | H |
| Type | 72-degree V10, naturally aspirated, water-cooled 4-stroke, DOHC, 4 valves/cyl (40 valves) | [OFF] TMC09, LUK09, LUS-KIT, YM-SHOW | H |
| Displacement | 4,805 cc | [OFF] TMC09, LUK09 | H |
| Bore x stroke | 88.0 x 79.0 mm (check: pi/4 x 88^2 x 79 x 10 = 4,804.9 cc) | [OFF] LUK09; [MEAS] | H |
| Compression ratio | 12.0 : 1 | [OFF] LUK09, LUS-KIT | H |
| Max power | 412 kW (560 PS DIN / 552 bhp UK / 552 hp US) at 8,700 rpm (corrected from "553 hp US SAE" - the official US figure on lexus.com is "552 @ 8,700", http://web.archive.org/web/20130401040705/http://www.lexus.com:80/models/LFA/specs/ ; 553 hp is Car and Driver's figure [REV CD10]) | [OFF] TMC09, LUK09, LUS-SPEC, LINT-TF | H |
| Max torque | 480 N·m (48.9 kgf·m). rpm: 6,800 (TMC09, LUK09, LUK-GR12, CD10) vs 7,000 (LINT-TF Lexus International site, LUS-KIT 2011, YM-SHOW, GULLIVER/carfromjapan = Japanese catalogue for CBA-LFA10, MF-26). CHOSEN 7,000 rpm for the production car: the 2009 figures were labelled "measurements and targets"; Lexus International, the engine maker and the JP catalogue say 7,000. Keep 6,800 as the launch figure. (LUS-SPEC prints "354 lb-ft @ 7,800": an evident typo, ignored.) | [OFF] | M-H |
| Torque spread | 90 % of peak (>= 432 N·m) from 3,700 rpm to 9,000 rpm | [OFF] TMC09, LUS-KIT | H |
| Red line / max engine speed | 9,000 rpm (tach red zone starts at 9,000; display turns red above 9,000) | [OFF] LUK09 ("Max. engine speed 9,000"), LUS-KIT | H |
| Fuel cut-off (rev limiter) | 9,500 rpm ("bouncing off the 9,500 RPM fuel cut off in just 6/10ths of a second"; the same article loosely calls 9,500 the red line - the official red line is 9,000) | [REV] Jalopnik first drive, Oct 2009, http://jalopnik.com/5388538/2011-lexus-lfa-first-drive (read via web.archive.org; quote re-checked 2026-10-25). Single journalist source that also attaches the official "0.6 s" to 9,500 instead of 9,000, and C/D's test car auto-upshifted at ~9,200 [REV CD10]: no manufacturer figure for the limiter found | L-M (lowered from M) |
| Auto-upshift in manual mode | ~9,200 rpm (C/D test car) | [REV] CD10 | M |
| Idle -> red line | 0.6 s ("six-tenths of a second"), hence the LCD (digital) tachometer | [OFF] LUS-KIT | H |
| Idle speed | not published; ~1,000 rpm assumed for animation | [EST] typical Toyota V8/V10 warm idle 650-1,000; start-up "flare to ~2,000 rpm" [REV CD10] | L |
| Specific output | 85.7 kW/L (117 PS/L) | [OFF] LUS-KIT; YMTR fig. 2 "117 ps/L" | H |
| Mean piston speed | 23.7 m/s at 9,000 rpm (2 x 0.079 x 9000/60); 25.0 m/s at 9,500. Lexus quotes "approximately 32 feet (25 meters) per second" at 9,000 rpm (LUS-KIT) and "32 feet per second" (LUS-SPEC): the feet figure is wrong by unit (25 m/s = 82 ft/s, so "32" is probably a misprint of 82 - LUS-SPEC "32 feet per second" re-checked 2026-10-25); 25 m/s is near the peak/9,500 value | [MEAS]; [OFF] LUS-KIT, LUS-SPEC | H (arith.) |
| Fuel / emissions | RON 95 or higher (unleaded premium); Euro 5; lambda = 1 operation maintained up to 240 km/h | [OFF] LUK09; T75-EN | H |
| Size / mass | "smaller than a traditional V8, as light as a conventional V6"; head assembly lighter than or equal to a same-class V8's | [OFF] LUS-KIT, YMTR fig. 2 | H (claim) |
| Engine mass (estimate) | ~ 190 kg dressed, dry [EST L: "as light as a conventional V6" (Toyota 3.5 L GR V6 ~ 160-170 kg) plus dry-sump pumps, 10 throttles, CFRP-free intake] | [EST] | L |
| Overall size (estimate) | length ~730 (pulley face to bell-housing flange, incl. front belt drive and rear pumps); width ~600 over cam covers, ~760 over exhaust manifolds; height ~680 (sump bottom to surge-tank top) | [MEAS L] T75-DT img62 (length, height); CW09a tms161 front view scaled by an assumed 120 mm A/C compressor body (width 407 px x 1.41 = 575 mm) | L |
| Toyota "firsts" in this engine (T75-EN cross-section labels) | DLC rocker arms; titanium con-rods and intake/exhaust valves; forged aluminium pistons; independent electronic throttles; cross-flow-cooled cylinder head (冷却水横流れヘッド); viscous crankshaft damper (ビスカスクランクダンパ); dry-sump system | [OFF] T75-EN | H |
| Development partner | Yamaha Motor (whole engine incl. racing-derived head; Yamaha Corporation for acoustics) | [OFF] LUS-KIT, YC09, YM-SHOW | H |
| Block casting | "cast at the foundry that makes Toyota F1 engine blocks"; Toyota-made thermally-sprayed (liner-less, spray-coated bore) block | [OFF] LUS-KIT; YMTR ("トヨタ自動車㈱内製溶射ブロック"); [REV] MF-21 p6 (bore coating + casting on the F1 equipment at Toyota HQ) | H |

Torque/power curve for animation and sound [EST M: constrained by the official points above; shape after
C/D "mild in the midrange, massive thrust from 4,000 rpm"]:
| rpm | 1,000 | 2,000 | 3,000 | 3,700 | 4,500 | 5,500 | 6,500 | 7,000 | 8,000 | 8,700 | 9,000 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Torque N·m | 300 | 365 | 410 | 432 | 445 | 458 | 474 | 480 | 470 | 452 | 435 |
| Power kW | 31 | 76 | 129 | 167 | 210 | 264 | 323 | 352 | 394 | 412 | 410 |
(8,700 rpm: 412,000 W / (8,700 x 2 pi / 60) = 452 N·m, consistent with the peak-power point.)

======================================================================
## 3. Bottom end: block, crankcase, crankshaft, rods, pistons, firing
======================================================================
3.1 Block and crankcase
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Block material | aluminium alloy, Toyota-cast (F1 foundry), no iron liners: thermal-spray coated bores | [OFF] LUS-KIT, YMTR; [REV] MF-26 table "アルミ合金" | H |
| Lower crankcase | "fully integrated lower crankcase" (bedplate machined integrally with the block for precision) | [OFF] TMC09 ("fully integrated lower crankcase"); [REV] MF-21 p5 | H |
| Crank chambers | each crank bay sealed from the next ("クランクケースは各室を独立"): independent crank chambers per crank-pin pair to cut pumping losses between bays at high rpm; adopted after Yamaha motorsport engineers joined | [OFF] TMC09J; [REV] MF-21 p5 | H |
| Bank angle | 72 deg (chosen for even firing with a common-pin crank, primary/secondary balance, and room for 10 throttles in the V) | [OFF] LUS-KIT; [REV] MF-26 | H |
| Bank offset | fixed early in development (value not published); assume 20 mm (right bank forward, see 3.4) | [REV] MF-21 p4; [EST L] | L |
| Bore pitch | not published; assume 100 mm (88 mm bore + 12 mm bridge, feasible with spray-coated bores) | [EST L] | L |
| Deck height (crank axis to deck) | not published; assume 225 mm (= 79/2 + 150 rod + ~35 compression height) | [EST L] | L |
| Colour/finish | raw cast aluminium, grey; front cover raw cast aluminium (visible in CW09a tms161) | [MEAS] photo | M |

3.2 Crankshaft
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Type | 5-throw, common (shared) crank pins, two con-rods per pin side by side, no split pins | [REV] WIKI-EN ("even firing ... without the use of a split-journal crankshaft"); [MEAS] follows from 72 deg = 720/10 | H |
| Throw phasing | 5 throws equally spaced at 72 deg around the axis (inline-5 pattern); in firing order successive throws are 144 deg apart | [MEAS] geometry of an even-firing common-pin 72 deg V10 | H |
| Main bearings | 6 [EST H: one each side of every throw] | [EST] | M |
| Material | forged steel [EST M; not published]; "lightened" | [OFF] LUS-KIT ("lightened crankshaft") | M |
| Damper | viscous crankshaft damper at the front (pulley/damper Ø ~200 mm [MEAS L], polished face, multi-bolt hub) | [OFF] T75-EN label; [MEAS] CW09a tms161 | M |
| Rotation | clockwise seen from the front of the engine (Toyota longitudinal convention) | [EST M] | M |

3.3 Con-rods and pistons
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Con-rods | titanium alloy, forged; "40 percent lighter than the equivalent iron and steel component" | [OFF] LUS-KIT, TMC09J; [REV] CW09a caption | H |
| Rod length | not published; assume 150 mm centre-to-centre (rod/stroke 1.9) | [EST L] | L |
| Pistons | forged aluminium, lightweight, made by Yamaha | [OFF] LUS-KIT, T75-EN; [REV] MF-21 p6 ("アルミ鍛造軽量ピストンはヤマハ製") | H |
| Piston cooling | oil jets under the pistons, increased during development from 1 to 3 per cylinder | [REV] MF-21 p6 | M |
| Piston crown | shallow pent-roof dome to reach 12:1 with a fully machined chamber [EST M from YMTR fig. 2 cross-section] | [EST] | L |

3.4 Cylinder numbering and firing order (for animation)
- Toyota numbers V-engine cylinders 1-3-5-7-9 on one bank and 2-4-6-8-10 on the other, front to rear, with
  No.1 the foremost cylinder (UR V8 practice) [EST M]. Assumed: odd = RIGHT bank (+Y), even = LEFT bank (-Y);
  pin k carries cylinders (2k-1, 2k); the right bank is the forward bank (cyl 1 is foremost).
- Physics [MEAS H]: with a common-pin 72-deg V10 firing every 72 deg, the two cylinders on one pin fire
  consecutively, 72 deg apart (with clockwise rotation seen from the front, the pin reaches the right-bank
  TDC first, so 1 fires before 2).
- The throw sequence is not published. Using the standard inline-5 order 1-2-4-5-3 for the throws gives
  FIRING ORDER 1-2-3-4-7-8-9-10-5-6 [EST L]. (The mirror crank would give 1-2-5-6-9-10-7-8-3-4.)
- Firing crank angles (cyl: deg after cyl-1 TDC-firing): 1:0, 2:72, 3:144, 4:216, 7:288, 8:360, 9:432,
  10:504, 5:576, 6:648 [EST L, same assumption].
- Crank-throw angular positions (throw k measured from throw 1, direction of rotation reversed so that
  later-firing throws lag): throw1 0, throw2 -144, throw4 -288 (= +72), throw5 -432 (= -72), throw3 -576
  (= +144) [EST L]. Any consistent choice animates correctly.

======================================================================
## 4. Cylinder heads and valvetrain
======================================================================
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Head material / maker | aluminium alloy, machined in-house by Yamaha in a one-machine cell ("加工機一台生産"); combustion chamber and intake/exhaust throats 3-D (5-axis) machined; fully machined chambers for CR >= 12 | [OFF] YMTR sec. 3, fig. 2 | H |
| Cooling | high-efficiency "2-storey cross-flow" water jacket; separate jacket around the valve guides; separate secondary-air passage; cross-flow cooling of spark plug and exhaust valve seats | [OFF] YMTR fig. 2; T75-EN ("冷却水横流れヘッド") | H |
| Head bolting | "front/rear end head bolts tightened from outside" (前後端ヘッドボルト外締め方式) | [OFF] YMTR fig. 2 | H |
| Cam carriers | individual (separate) cam carrier for EACH cylinder (a "new mechanism" for lightness/compactness); journals line-bored per carrier, aligned at assembly with a dummy camshaft | [OFF] YMTR sec. 4-2-3, fig. 10 | H |
| Camshafts | 4 (DOHC per bank), "2-stage hollow" cam cores (2段中空カムコア) | [OFF] YMTR fig. 2 | H |
| Variable timing | Dual VVT-i: continuously variable timing on intake AND exhaust cams of both banks (4 phasers). (MF-26 table says intake only; official sources say both: official chosen.) VVT units modified to allow a tighter cam-to-cam pitch | [OFF] LUK09 ("Dual VVT-i"), LUS-KIT; [REV] MF-21 p4 | H |
| Variable lift | none | [REV] MF-26 | M |
| Valves | 4 per cylinder (2 in, 2 ex), solid forged titanium alloy, intake and exhaust | [OFF] TMC09, LUS-KIT; [REV] MF-21 p6 ("チタン合金鍛造の中実") | H |
| Valve sizes | not published; assume inlet 35.0 mm, exhaust 29.5 mm head diameter, included angle ~ 25 deg | [EST L] (typical for an 88 mm bore 4-valve racing-derived head) | L |
| Followers | finger-type (swing) rocker arms, solid, ultra-light, Diamond-Like-Carbon-with-Silicon (DLC-Si) coating, integrated oil jets. Material conflict: MF-26 says titanium alloy; Australian Car Reviews says high-strength tool steel with narrow profile. Official text gives no material: CHOSEN steel (tool steel) [M-L] | [OFF] LUS-KIT, T75-EN; [REV] MF-26; australiancar.reviews (via search snippet, page 403) | M (type), L (material) |
| Valve springs | low-inertia cylindrical springs wound from elliptical-section wire, high-strength material | [OFF] LUS-KIT; [REV] MF-21 p6 | H |
| Timing drive | chain(s) ("chain case" scavenged by the left-bank pump) | [REV] MF-26 | M |
| Timing drive location | front of engine [EST M: the oil and water pumps are at the REAR of the engine (official), the chain case is not mentioned with them; front belt drive visible] | [EST] | L |
| Head covers | magnesium alloy, painted gloss black on the car, cast "LEXUS" script and a raised arrowhead motif on each cover (see 12) | [OFF] LUS-KIT ("magnesium alloy cylinder head cover"); [MEAS] LUK-SERV photo | H |
| Crank : cam ratio | 2 : 1 (cams turn at half crank speed) | [MEAS] 4-stroke | H |
| Spark plug | one per cylinder, central, small plug offset; Denso PK22HTBR-L8 (part 90919-01257) | [OFF] YMTR fig. 2; [REV] LPN | M |

======================================================================
## 5. Lubrication (dry sump) and oil cooling
======================================================================
| Item | Value | Tag | Conf. |
|---|---|---|---|
| System | dry sump, "track-oriented", no conventional oil pan; lets the block sit deep in the bay (lower CoG and yaw inertia); sustains > 2 g cornering; improves oil cooling | [OFF] LUS-KIT, TMC09 | H |
| Pump location | oil pump and water pump (and other auxiliaries) mounted at the REAR of the engine (between block and bulkhead) for weight distribution / yaw inertia | [OFF] TMC09 ("oil and water pumps are mounted behind the engine"), TMC09J; [REV] CW09a, MF-21 p3 | H |
| Pump sides | main scavenge pump + pressure (feed) pump on the RIGHT-bank side; a second scavenge pump for the cylinder heads and timing-chain case on the LEFT-bank side; because the independent crank chambers forced pumps on both sides while the tank is on one side, the oil pipes cross under/behind the engine | [REV] MF-26 (右バンク側にメインのスカベンジポンプとオイルポンプ...), MF-21 p4-p5 | M |
| Oil tank | separate dry-sump tank on the RIGHT side of the bulkhead (behind the right cylinder bank, ahead of the windscreen cowl) [REV MF-26]. Shape not published: model as a vertical aluminium cylinder ~ Ø170 x 380 mm, x ~ +700, y ~ +420, z ~ 450-830 [EST L] | [REV]/[EST] | M (location), L (shape) |
| "Oil pan" | a shallow sump/pan still exists as a part (12111-45020) = the scavenge collector under the integrated lower crankcase; visible from below as a silver ribbed cast-aluminium tray with pump bodies on its sides (LUK-SERV underbody photos) | [REV] LPN; [MEAS] photo | M |
| Oil pump assy | 15100-45030 | [REV] LPN | M |
| Oil coolers | (a) a large liquid-cooled oil cooler inside the V-bank water tank, wrapped in thermally conductive sheets [OFF LINT-TF2]; (b) two air-cooled oil coolers, one ahead of each FRONT wheel (parts: "Cooler assy, oil w/bracket" LH 15700-45030, 3.2 kg; RH 15700-45010, 3.0 kg) | [REV] WIKI-JA note (V-bank water-cooled + front air-cooled coolers); LPN (LH/RH coolers) | M |
| Oil capacity | ~16 L (single air-cooled cooler variant) / ~17 L (twin air-cooled cooler variant); oil spec in that data set Mobil 1 5W-50 | [REV] bolidenforum.de data sheet (search snippet only; page blocked) | L |
| Piston oil jets | 3 per cylinder (see 3.3) | [REV] MF-21 p6 | M |
| Oil in front counter gear | the front transmission (counter gear) shares the ENGINE oil: engine oil supply and return lines run to the counter-gear housing | [OFF] T75-DT text + figure ("エンジンオイル供給 / エンジンオイルリターン") | H |

======================================================================
## 6. Induction, throttles and sound system
======================================================================
6.1 Air path (front to engine) [OFF where tagged; geometry MEAS from the TMS 2009 / 2011 photos (CW09a tms130,
COMMONS bare car) and LUK-SERV]
1. Inlet: the horizontal slit between the bonnet's front edge and the bumper/grille ("a horizontal hood gap
   feeds air to the engine") [REV WIKI-EN citing the 2009 press material]; the central front inlet has rubber
   seals at its sides to stop excess air entering the engine compartment [OFF LINT-TF2]. x ~ -880...-820, z ~ 640.
2. Two air-cleaner boxes, LEFT and RIGHT, filling the front ~40 % of the engine bay ahead of the engine, above
   the front crash structure; tops are two large flat-faceted matt charcoal resin covers with screw heads,
   separated on the centre line by the bonnet-latch recess. Each box ~ 420 (y) x 330 (x) x 170 (z) [MEAS L];
   box centres x ~ -520, y ~ +/-230, top z ~ 720 [MEAS L]. Two filter elements in the parts list
   (17801-45030 / 17801-45031) [REV LPN].
3. Two large intake ducts, matt black, OD ~ 100 mm [MEAS L], leave the rear-outer corner of each box with a
   corrugated (bellows) section and polished band clamps, rise and arc rearward around the outside of the
   surge tank on each side, and enter the surge tank towards its rear/top. One is the PRIMARY intake (used
   alone at low/medium rpm), its duct made of a POROUS duct material that radiates bass/mid tones; the second
   opens at high rpm ("dual air intake system ... switching from a primary inlet port at low to medium engine
   speeds to dual ports at higher revs") [OFF LUS-KIT]. Which side is primary: not published [gap]; the valve
   is in the secondary path [EST].
4. Surge tank (plenum): resin, horizontally split (upper/lower shells welded), ribbed, thickness and rib
   pattern tuned by Yamaha so that the tank wall radiates the intake sound (acts as the "soundboard"); the
   sides are made rigid and HORIZONTAL ribs are added on the FORWARD half [OFF LINT-TF]; a
   fixed capacity that suppresses intake pulsation/interference between cylinders; deformable for pedestrian
   head-impact protection; sits directly under the bonnet over the V [OFF LUS-KIT, YC09, LUK-SND]. Visible
   part = the matt charcoal faceted top cover with the engine-builder's plate (12.1). [VERIFICATION NOTE
   2026-10-25: the LUK-SERV photo (servicing-48) shows a champagne plate with the LFA logo on the surge-tank
   cover, but its engraving is not legible; the only official statement on the signature label puts it "to
   the left cylinder head of each engine" (LINT-TF2, http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-02.html).
   Model the logo plate on the surge-tank cover as seen, and treat "assembler's name on the surge-tank plate"
   as unconfirmed (L); a separate small signature label on the left head may exist.] Yamaha's exploded display
   ("The Car As Performer", COMMONS surge-tank photo) shows three layers like a guitar body: faceted top cover,
   ribbed upper shell, lower shell carrying the bell-mouths. Plan outline: elongated faceted octagon, length
   ~1.45 x width: ~640 (x) x 440 (y), ends tapered to ~260 wide; top z ~ 870 [MEAS L].
5. Ten throttle butterflies, one per cylinder runner, located INSIDE THE V between the surge tank and the
   ports (downstream of the plenum, so there is no plenum-volume lag) [OFF TMC09, LUS-KIT; REV MF-26]. Response
   ~ half that of a single-throttle system [OFF TMC09]. "Prioritized control logic" estimates air mass from
   pedal angle to schedule fuel faster [OFF LUS-KIT]. Arrangement [EST M]: two throttle-body assemblies (one
   per bank, 5 barrels in a row on a common shaft) each driven by one DC motor in a champagne-painted domed
   housing at the FRONT of the V - the two domes side by side are visible in every engine-bay photo (CW09a
   tms130, tms161; LUK-SERV). Supporting evidence: the parts catalogue lists "Body assy, throttle w/motor"
   22030-45010 weighing 5.4 kg (too heavy for a single barrel) [REV LPN]. Barrel Ø not published: assume 52 mm
   [EST L]. Bell-mouths: polished aluminium trumpets, 5 per bank, visible in the Tokyo 2009 cut-away display
   (tms143) [MEAS].
6. Intake ports: 3-D machined throats, high flow coefficient and tumble ratio [OFF YMTR fig. 2].

6.2 Sound engineering (Yamaha Motor + Yamaha Corporation)
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Concept | "Octave Harmony" / "Resonated Complex Harmony"; F1-inspired; emphasises the secondary combustion order with primary, secondary and tertiary firing harmonics; purely acoustic (no electronic sound) | [OFF] LUK09, LUS-KIT, YC09 | H |
| Surge-tank tone | primary firing frequency ~300 Hz up to 4,000 rpm, 400-500 Hz to 6,000 rpm, peak ~600 Hz near 9,000 rpm (Lexus); Yamaha Corp.: ~250 Hz at ~3,000 rpm, ~500 Hz at ~6,000 rpm | [OFF] LUK-SND; YC09 | H |
| Check | V10 firing frequency = 5 x rpm/60: 3,000 rpm -> 250 Hz; 6,000 -> 500 Hz; 7,200 -> 600 Hz; 9,000 -> 750 Hz | [MEAS] | H |
| Sound channels into the cabin (3) | (1) main sound channel: a duct from the surge tank through the bulkhead into the cabin BELOW the main dashboard panel; (2) "upper cowl opening" at the top of the dash structure (mid-high tones); (3) "lower reflector" (sound adjuster panel) low at the front of the cabin, near the driver's feet (bass). Yamaha also describes a side "sub-path" duct with 500 Hz primary resonance delivering mid/high frequencies from both sides, and a dashboard opening that passes sound but blocks odour and moisture | [OFF] LUS-KIT, LUK-SND, YC09 | H (existence), L (geometry) |
| Duct geometry | main duct: from the rear face of the surge tank at y ~ 0, x ~ +700, z ~ 800, through the bulkhead at x ~ +950, z ~ 650 [EST L]; ~ Ø60 mm flexible black duct [EST L] | [EST] | L |

======================================================================
## 7. Fuel system
======================================================================
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Injection | EFI, port injection, ONE injector per cylinder (10), high-volume 12-hole injectors; part 23209-45020 | [OFF] LUK09, LUS-KIT; [REV] MF-26 ("ポート内燃料噴射"); LPN | H |
| Fuel | unleaded RON 95+ (premium) | [OFF] LUK09; GULLIVER | H |
| Tank | 73 L (16.1 imp gal / 19.3 US gal), SADDLE-shaped, straddles the centre tunnel and "collars" the rear-mounted gearbox, AHEAD of the rear axle, low | [OFF] LUS-KIT, LUK09, TMC09 | H |
| Tank geometry (model) | two lobes left and right of the tunnel joined over it: lobes ~ 600 (x) x 330 (y) x 300 (z) each, x ~ +1750...+2350, inner faces y = +/-160, outer y = +/-490, z ~ 180-480; bridge over the tunnel at z ~ 480-560 [EST L from 73 L and the packaging description; check against the chassis/interior reports] | [EST] | L |
| In-tank pumps | two: "Pump assy, fuel w/filter No.1" 23220-45010 and "No.2" 23220-45020 (one per lobe) | [REV] LPN | M |
| Washer tank | next to the fuel tank (rear of car) - not powertrain | [OFF] LUS-KIT | H |

======================================================================
## 8. Ignition, sensors, engine control
======================================================================
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Ignition | direct ignition, one coil-on-plug per cylinder (10 coils, part 90919-02264, 0.5 kg each) | [REV] LPN | M |
| Spark plugs | Denso PK22HTBR-L8 (90919-01257): platinum-tipped, long-reach; centrally placed, small offset | [REV] LPN; [OFF] YMTR fig. 2 | M |
| Sensors | A/F sensors (89467-77010) upstream and O2 sensors (89465-77010) downstream of the catalysts, one pair per bank [EST M from part names]; crank position sensor 90919-05060; knock sensors 89615-20090 | [REV] LPN | M |
| ECU logic | throttle "prioritized control" (pedal-based air estimate); VDIM integrated into the engine ECU | [OFF] LUS-KIT | H |
| Coil appearance | black coil heads under the (removable) centre covers between cam-cover and plenum; not visible with the engine dressed [MEAS photos] | [MEAS] | M |

======================================================================
## 9. Exhaust system
======================================================================
9.1 Layout (front to rear)
| Element | Description | Tag | Conf. |
|---|---|---|---|
| Ports | short exhaust ports (to cut heat into the coolant, needed because the radiators are at the rear) | [REV] MF-21 p4 | M |
| Manifolds | one per bank, OUTBOARD of each head, "compact, fully equal-length STAINLESS exhaust manifolds" (Yamaha); "large-diameter, equal-length" (Lexus); 5-into-1 per bank [EST M], tubes tightly packed ("intricate structure"; assembly needs swivel sockets); engineers describe the final tuning as "等調" (tuned-equal rather than strictly equal) | [OFF] YMTR 4-2-4 (stainless, 完全等長), LUS-KIT; [REV] MF-21 | H (material), M (5-1) |
| Manifold conflict | some reviews (Motor Authority 2009) say "titanium exhaust manifold": REJECTED, the engine maker says stainless; titanium is the main silencer | [OFF] YMTR | H |
| Collectors / down-pipes | each manifold collector turns down and REARWARD along the side of the block and meets the catalyst just behind/below the bell-housing; seen from below, two pipe ends flank the clutch housing at x ~ +600, y ~ +/-150, z ~ 230 (LUK-SERV underbody photo) [MEAS L] | [MEAS] | L |
| Catalysts | one per bank ("after exiting the catalytic converters, the separate left and right exhausts..."), under the clutch / counter-gear housing, x ~ +500...+940, z ~ 200-270, round Ø ~ 110 with ribbed heat shields [MEAS L from T75-DT img62]; parts catalogue: one "Pipe assy, exhaust, front" 17410-45200 weighing 26.8 kg (includes both catalysts [EST M]) | [OFF] LUS-KIT; [MEAS]; [REV] LPN | M |
| Tunnel pipes | two separate pipes (equal-length dual system) side by side directly UNDER the torque tube in the centre tunnel, x ~ +940...+2050, z ~ 220-320, Ø ~ 60 mm [EST L]; tunnel lined with crinkled aluminium heat-shield foil (LUK-SERV); underbody scoop air cools them and exits through two small vents at the tail | [OFF] TMC09, LUS-KIT; [REV] WIKI-EN | M |
| Sub-mufflers | "twin sub-mufflers" (LINT-TF) / "a smaller silencer box" (LUS-KIT): one in each of the separate left and right lines after the catalysts, before the lines meet in the main silencer; location not published: model two small oval cans ~ 300 x 150 x 110 just ahead of / beside the transaxle, x ~ +1750...+2050, y ~ +/-90, z ~ 230 [EST L] | [OFF] LINT-TF; [EST] | H (existence), L (place) |
| Routing at rear | at x ~ +2050 the pipes bend UP and run along/under the transaxle case, rising to the main silencer behind it (T75-DT img62) | [MEAS] | M |
| Main silencer | lightweight TITANIUM, multi-stage, valve-actuated dual-stage, housed BEHIND the rear transaxle; <= 3,000 rpm valve closed: flow through multiple chambers; > 3,000 rpm valve opens: bypasses the chambers into a single resonance chamber and straight out of the tips; tuned by Sango (三五) | [OFF] LUS-KIT, LUK-SND; [REV] WIKI-JA (Sango) | H (function), M (Sango) |
| Silencer geometry | transverse box ~ 520 (y) x 260 (x) x 220 (z) at x ~ +2800...+3060, z ~ 300-520 [EST L; tms143 shows a silver drum-like body behind the rear axle] | [EST] | L |
| Valve actuation | vacuum or electric actuator not published [gap] | | |
| Tail pipes | THREE round polished tips, "stacked trio", in a dark CFRP "venturi" shroud in the centre of the rear diffuser below the number plate: two side by side on top, one centred below (inverted triangle). Tip OD ~ 85-90 mm, upper pair centres ~ 125 mm apart, lower tip ~ 95 mm below them [MEAS L, LUK-SERV rear photo scaled by a 520 mm plate]; tip plane x ~ +3540, centres z ~ 330 (upper) / 240 (lower) [EST L]. Defer to exterior-side-rear.md for the exact tip geometry | [OFF] LUS-KIT ("strikingly stacked trio"); [MEAS] | M (layout), L (sizes) |
| Mufflers' finish | titanium silencer: dull grey-gold heat-tinted titanium; tips: polished (bright) | [EST M] | M |
| Gaskets etc. | manifold gaskets LH/RH (17173-45040 driver side), pipe supports (17566-64010 "support, exhaust pipe No.5" -> at least 5 hanger points) | [REV] LPN | M |

9.2 Heat management linked to the exhaust
- Dual bonnet ducts (two mesh-covered openings in the bonnet, one over each bank) evacuate hot air from above
  the exhaust manifolds [REV WIKI-EN; MEAS tms130 shows two meshed openings in the CFRP bonnet inner panel].
- A full-length central "heat tunnel" runs from the front of the chassis along the spine (where the torque
  tube and exhaust pipes lie) and exhausts through twin heat ports below the tail lamps, protecting the CFRP
  body, drivetrain and electronics [OFF LINT-TF2]; WIKI-EN describes the same as an underbody scoop feeding two
  small aft vents that cool the exhaust pipes [REV].

======================================================================
## 10. Cooling system
======================================================================
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Radiators | TWO, at the REAR: "the radiator and electric fans are placed behind the rear axle" / "rear-mounted radiators and their electric fans are mounted behind the transaxle"; one each side, behind the rear tyres; parts: "Radiator assy, RH" 16400-45190 (5.4 kg) and "LH" 16400-45200 (5.35 kg) | [OFF] TMC09, LUS-KIT; [REV] WIKI-JA, LPN | H |
| Air feed | the radiators "pull in air directly from the large inlets mounted above the rear wheels" [OFF LINT-TF2]: scoops on top of the rear fenders ("shoulder" intakes), fed in part by the door mirrors' inner edges shaping the airflow; the same scoops help cool the rear brakes | [OFF] LUK09 (mirrors channel air "into the rear intakes"); [REV] CD09, WIKI-EN | H |
| Air exit | the large trapezoidal black honeycomb-mesh panels under each tail lamp at the outer rear corners (~ 330 wide x 300 tall, small rectangular reflector in the upper inner corner). Officially these are the "twin heat ports below the tail lamps" where the full-length central HEAT TUNNEL (front of chassis -> central spine -> rear) exhausts [OFF LINT-TF2]; the radiator outlet air is assumed to leave through the same openings [EST M] | [MEAS L] LUK-SERV rear photo, COMMONS "Lexus LFA 006.JPG"; [REV] CW09a ("many holes at the rear because the transmission, radiator and battery are at the rear") | M |
| Radiator geometry (model) | each core inclined ~ 45-60 deg (top forward), ~ 420 (width) x 330 (height) x 40 (core), centred at x ~ +3200, y ~ +/-620, z ~ 480 [EST L: must fit between the rear wheel-arch liner (tyre rear edge x ~ 2950) and the tail at x 3565, under the shoulder-scoop duct, upstream of the rear-corner outlet mesh] | [EST] | L |
| Fans | electric fans behind/under each radiator; parts list shows "Blower assy, w/shroud" 88590-77020 (8.5 kg) under the cooling-fan category - one per radiator assumed (2) [REV LPN; EST M]; fan Ø ~ 280 mm [EST L] | [OFF] fans exist; [REV]/[EST] | M |
| Coolant | ~ 25.5 L, Toyota Super Long Life Coolant (pink) | [REV] bolidenforum snippet | L |
| Thermostat | wax type, 90916-03146 (marked "WAX 83-96": opening ~83 deg C, full open ~96 deg C [EST M]) | [REV] LPN | M |
| Water pump | high-capacity CENTRIFUGAL pump mounted LOW on the engine, at its rear (with the oil pumps); feeds the rear radiators through "large light-weight aluminum plumbing" | [OFF] TMC09, LINT-TF2 | H |
| Long coolant lines | large light-weight ALUMINIUM pipes (feed and return) run ~ 2.5 m from the engine to the rear radiators [OFF LINT-TF2]; route not published. Underbody photos (LUK-SERV) show insulated pipes leaving the engine bay along one side sill [MEAS L]; model two Ø 38 mm aluminium pipes along the sill at y ~ +/-560, z ~ 180 [EST L] | [OFF]/[EST] | H (material), L (route) |
| Head/engine design for rear radiators | narrow heads and short exhaust ports to reduce heat rejection; Yamaha improved the water passages; the radiator could finally be made smaller than first planned | [REV] MF-21 p4 | M |
| Transaxle oil cooler | the rear transaxle has its own ELECTRIC oil pump and an "oil cooler ASSY" (tall, vertical, in its own duct) ahead of the RIGHT rear wheel (inside the right rear fender), connected by pipes to the transaxle | [OFF] T75-DT text + figure; [REV] WIKI-JA (location: 右リアフェンダー内 / 右後輪前部) | H (existence), M (location) |
| Engine oil coolers | see 5 (V-bank water-oil cooler + two air-cooled coolers ahead of the front wheels) | [REV] | M |
| A/C condenser | location not found [gap]; assume at the front, behind the lower grille ahead of the air boxes [EST L] | | L |

======================================================================
## 11. Accessory drive, starter, alternator, battery
======================================================================
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Front accessory drive | single serpentine poly-V belt at the front of the engine, Toyota part 99367-J1850 "Belt, V-ribbed (for fan & alternator)" (length ~1,850 mm [EST M from the part-number convention]) | [REV] LPN | M |
| Pulleys (front view, CW09a tms161) | large crank pulley/viscous damper at bottom centre (Ø ~200 [MEAS L]); ALTERNATOR low on the RIGHT-bank side (viewer's left when facing the engine front); A/C COMPRESSOR (black body, multi-groove pulley) low on the LEFT-bank side; two smooth idlers and one grooved idler/tensioner high in the centre between the banks | [MEAS] photo | M |
| Alternator | 2,640 W (official); assy with regulator 27060-45060, 7.9 kg | [OFF] LUK09; [REV] LPN | H |
| A/C compressor | belt-driven, "Compressor assy w/pulley" 88310-77061 | [REV] LPN | M |
| Starter | 12 V, 1.7 kW (28100-45060, 3.3 kg); position not published - assume on the left side of the block at the flywheel end [EST L] | [OFF] LUK09; [REV] LPN | H (rating) |
| Battery | 12 V, 48 Ah; boot-mounted "directly over the back axle" (x ~ +2600, above the transaxle at z ~ 650 [EST L]) | [OFF] LUK09, LUS-KIT | H |
| Water/oil pumps | at the rear of the engine, gear/chain driven from the crank's rear end [EST L for the drive] | [OFF] (location) | H/L |
| No power-steering pump | steering is column-assist electric (EPS) | [OFF] LUK09 | H |
| Brake booster | no engine vacuum use: ECB with an electric pump | [OFF] LUS-KIT | H |

======================================================================
## 12. Engine bay appearance with the bonnet open (LHD show car, TMS 2009; UK car, 2014)
======================================================================
12.1 What the viewer sees, front to rear [MEAS from CW09a tms130, LUK-SERV servicing-48, COMMONS bare car]
| Item | Shape / colour / finish | Position (x, y, z) |
|---|---|---|
| Bonnet underside | exposed CFRP weave (glossy clear-coated twill), two meshed rectangular duct openings (one over each bank), rear-hinged at the cowl, opens from the front | over x -820...+850 |
| Bay lining panels | matt black resin trims around the perimeter and along the cowl | perimeter |
| Air-cleaner covers (2) | large flat faceted panels, matt charcoal/dark grey resin, several screw heads, symmetric left/right with the bonnet-latch recess between them | x ~ -760...-280, y ~ +/-30...+/-450, top z ~ 720 |
| Strut-tower brace | CFRP tube (black weave, Ø ~ 30), polished aluminium end fittings and clamp collars, runs straight across between the front suspension towers, passing just in front of the throttle-motor domes | x ~ -150, y -520...+520, z ~ 760 |
| Intake ducts (2) | matt black, Ø ~ 100, corrugated sections with bright band clamps, arching around the surge tank | see 6.1 |
| Twin domes | champagne/beige painted cast covers, two Ø ~ 80 domes side by side on one flange, 4+ bolts, a hex form cast on each dome | x ~ -60, y ~ +/-55, z ~ 720 |
| Surge-tank cover | large, faceted, matt dark charcoal resin with moulded ribs; on top a champagne-gold anodised aluminium plate (~100 x 55 mm) with the LFA logo and the engine-builder's engraved name ("Assembled by ...") [2026-10-25: logo plate confirmed in the LUK-SERV photo; the builder's name on THIS plate is unconfirmed - LINT-TF2 places the signature label on the left cylinder head; see 6.1 item 4] | x ~ +60...+700, top z ~ 870 |
| Cam (head) covers (2) | magnesium, GLOSS BLACK, raised "LEXUS" script and a raised arrowhead/chevron motif on the outer face of each cover; visible below the ducts on both sides | along each bank, x ~ 0...+550, y ~ +/-150...+/-330 |
| Reservoirs | brake-fluid reservoir (translucent white, yellow cap) on the driver's side at the bulkhead (LHD: left); other black reservoirs and a fuse/relay box near the opposite tower | near x ~ +650 |
| Lettering on engine | "LEXUS" on both cam covers; LFA logo on the builder's plate; no "V10"/"1LR" lettering visible | |
| Colours (summary) | matt charcoal resin + gloss black magnesium + champagne castings + CFRP + polished aluminium accents | |
RHD: the brake reservoir, pedal box and ECB unit move to the right side; engine dress is identical [EST M].

12.2 Engine as a bare unit (useful for X-ray view)
- Timing cover and block: raw cast aluminium (light grey); front view shows a V-shaped cover across both banks
  (CW09a tms161).
- Exhaust manifolds: stainless, satin/heat-tinted, tight 5-into-1 bundles outboard and low on each bank.
- Bell-mouths/throttles: polished aluminium, inside the V.
- Lower crankcase/sump: silver cast aluminium, ribbed, flat bottom (LUK-SERV underbody).

======================================================================
## 13. Flywheel, clutch, front counter gear, torque tube, propeller shaft
======================================================================
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Flywheel | steel, light; part 13451-45010 "flywheel sub-assy", 4.8 kg; Ø ~ 260 mm [EST L]; at the rear of the crank, x ~ +590 | [REV] LPN; [EST] | M (mass) |
| Clutch type | single, dry, single-plate, "ultra-light and responsive" (chosen over a dual-clutch because DCT feel was "artificially smooth" and a wet multi-plate DCT would not fit/feel direct) | [OFF] LUS-KIT; [REV] CW09b ("単板乾式"), WIKI-JA | H |
| Clutch size | disc Ø 240 mm (small for the torque) | [REV] WIKI-JA citing Car Graphic Jul 2011 | M |
| Clutch parts | cover (pressure plate) 31210-77010, 6.4 kg; disc 31250-77010, 2.4 kg | [REV] LPN | M |
| Clutch actuation | electro-hydraulic: one actuator system controls both clutch and gear shift (no clutch pedal; 2 pedals) | [OFF] SAE11; [REV] CW09a ("ペダルは2つ") | H |
| Clutch location | at the FRONT, between engine and front counter gear, inside the front transmission housing | [OFF] T75-DT figure, SAE11 | H |
| Front counter gear ("front transmission") | separate housing bolted to the rear of the engine; contains the counter gear that transfers drive from the clutch shaft (crank axis) UP to the propeller shaft so the engine can sit lower and the exhaust can pass under the torque tube; lubricated and cooled by ENGINE oil (supply/return lines) | [OFF] T75-DT | H |
| Counter gear ratio | 1.259 (reduction: propshaft turns at crank/1.259 = 0.794 x crank) | [OFF] LUK09, LUK-GR12 | H |
| Vertical offset | output axis 85 mm above input axis | [REV] WIKI-JA (no separate citation); consistent with T75-DT img62 [MEAS L] | M |
| Gear pair (model) | 1.259 = 34/27 (1.2593) exactly within rounding: pinion 27 T on the clutch shaft, gear 34 T on the propshaft; with 85 mm centres the pitch radii are 37.6 / 47.4 mm (transverse module 2.79: helical gears, e.g. normal module 2.5 at ~26 deg helix) [MEAS/EST L]. With a single external mesh the propshaft turns OPPOSITE to the crank [EST L: an idler would change this; not published] | [EST] | L |
| Counter-gear housing | cast aluminium, raw silver; ~360 mm long (x +605...+970), bell-shaped front ~ Ø 330 tapering to the torque-tube flange [MEAS L: COMMONS Aisin display photo, T75-DT] | [MEAS] | L |
| Torque tube | rigid tube bolted between the front transmission and the transaxle, making engine + drivetrain one stiff unit, allowing the widely spaced 4-mount layout; "fitted with rubber insulators" (the mounts) | [OFF] LUS-KIT, T75-DT, SAE11, lexus-int | H |
| Torque tube material | CONFLICT: (a) machined from a solid steel tube, wall thickness varied along its length, made by a plant specialised in aircraft landing gear [REV WIKI-JA]; (b) "rigid carbon-fibre torque tube" [REV WIKI-EN, supercarnostalgia, DuPont Registry - none cite Toyota]. Official sources never say carbon although they list every CFRP part -> CHOSEN steel, matt black finish (as on the Aisin display tube) | [REV] | M-L |
| Torque tube size | OD ~ 104 mm, length ~ 1,040 mm (x +970...+2010), axis z ~ 425, y = 0; flanged ends, ~12-bolt ring at the front flange [MEAS L: T75-DT img62, COMMONS photo] | [MEAS] | L |
| Propeller shaft | runs inside the torque tube from the counter-gear output to the transaxle input; speed = crank/1.259 (max ~ 7,150 rpm at 9,000 engine rpm); material/diameter not published: model a Ø 45 mm steel shaft on 2-3 internal support bearings [EST L] | [REV] WIKI-JA, carview; [EST] | M (existence) |
| Exhaust "2-storey" stack | torque tube above, two exhaust pipes below, in the CFRP centre tunnel | [OFF] TMC09, TMC09J | H |
| Commons caption names | "FA1 front counter gear ASSY", "RB60M (Aisin SA6)" transaxle | [REV] COMMONS | L |

======================================================================
## 14. Transaxle: 6-speed ASG, final drive, Torsen LSD
======================================================================
14.1 Specification
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Type | 6-speed Automated Sequential Gearbox (ASG): a manual transaxle (constant-mesh gears with synchronisers) whose clutch and shifting are automated by an electro-hydraulic actuator; paddle shift only, no lever | [OFF] T75-DT, SAE11, TMC09; [REV] CW09b | H |
| Maker / codes | Aisin AI; Toyota RB60M, Aisin SA6 | [REV] WIKI-JA, COMMONS | M |
| Position | rear transaxle "over the rear axle": gear case ahead of the axle line, final drive on it (x ~ +2010...+2730, see 1.2) | [OFF] LUS-KIT; [MEAS] | H/L |
| Gear ratios | 1st 3.231, 2nd 2.188, 3rd 1.609, 4th 1.233, 5th 0.970, 6th 0.795 | [OFF] LUK09, LUK-GR12; [REV] GULLIVER-type JP catalogue (carfromjapan: 1st-4th identical) | H |
| Reverse | 3.587 | [REV] Japanese catalogue data via https://carfromjapan.com/specifications/lexus/lf-a/5818b2de2afaa2c4b2876a5e | M |
| Front counter gear | 1.259 (in the front transmission, see 13) | [OFF] LUK09 | H |
| Final drive | 3.417 (hypoid; 41/12 = 3.4167 fits exactly [MEAS suggestion]) | [OFF] LUK09; [MEAS] | H (ratio), L (teeth) |
| Overall ratios | 13.900 / 9.413 / 6.922 / 5.304 / 4.173 / 3.420 (1.259 x gear x 3.417) | [MEAS] | H |
| Synchronisers | carbon multi-cone synchronisers on ALL gears ("全変速段カーボンマルチコーンシンクロ"); "heavy-duty synchronizer rings" | [OFF] T75-DT, TMC09 | H |
| Gears | micro-polished (precise shifts, less whine) | [OFF] LUS-KIT | H |
| Actuator | newly developed gear-shift actuator; electro-hydraulic unit with solenoid valves and accumulator mounted on the upper front-left of the transaxle case (COMMONS Aisin display) | [OFF] TMC09, SAE11; [MEAS] photo | M |
| Lubrication/cooling | own electric oil pump on the transaxle; oil cooler assembly in a duct ahead of the right rear wheel (see 10) | [OFF] T75-DT | H |
| Differential | Torsen (torque-sensing, worm-gear) limited-slip differential inside the transaxle | [OFF] T75-DT ("トルセンLSD"), LUS-KIT ("torque-sensing Limited Slip Differential"); [REV] CD09 | H |
| Shift time | fastest upshift 0.2 s (standard car); seven driver-selectable shift-speed stages from ~0.2 s to ~1.0 s via the Shift Speed Selection dial (below the Mode dial); in AUTO the speed is fixed at stage 2; downshifts with automatic throttle blips (rev-matching) | [OFF] LUS-KIT, lexus-int tech features (http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-01.html) | H |
| Modes | AUTO, SPORT, NORMAL, WET (dash Mode dial); each with own shift, engine and brake logic. C/D: AUTO and WET shift automatically, NORMAL allows manual, SPORT is manual only (still auto-upshifts ~9,200 rpm) | [OFF] LUS-KIT; [REV] CD10 | H |
| Paddles | fixed to the steering column (not the wheel); right = upshift (light force), left = downshift (higher force); forged magnesium alloy | [OFF] LUS-KIT, LUS-SPEC | H |
| Reverse selection | push button on the left side of the instrument binnacle | [REV] CW09b, CD10 | M |
| Case | cast light alloy, raw silver with ribbing; round finned side cover over the differential (Ø ~ 230) with the drive-shaft flange in its centre [MEAS L COMMONS] ; mass not published (~70 kg incl. oil [EST L]) | [MEAS]/[EST] | L |
| Case size (model) | 720 (x) x 460 (y, across the diff) x 310 (z) [MEAS L] | | L |
| Kongsberg | sequential-shift control system adapted from the MR2/MR-S SMT by Kongsberg Devotek (Norway), mechanics and hydraulics re-engineered | [REV] WIKI-EN citing dn.no | L-M |

14.2 Road speed per 1,000 rpm [MEAS: dynamic rolling circumference 2.145 m, back-solved so that 9,000 rpm
reproduces Lexus's official maximum speeds per gear 52/76/104/136/172 mph; static 305/30R20 circumference is
2.171 m]
| Gear | Overall ratio | km/h per 1,000 rpm | mph per 1,000 rpm | Speed at 9,000 rpm (calc) | Official max (LUK09) |
|---|---|---|---|---|---|
| 1 | 13.900 | 9.26 | 5.75 | 83.3 km/h / 51.8 mph | 52 mph |
| 2 | 9.413 | 13.67 | 8.50 | 123.1 / 76.5 | 76 |
| 3 | 6.922 | 18.59 | 11.55 | 167.3 / 104.0 | 104 |
| 4 | 5.304 | 24.26 | 15.08 | 218.4 / 135.7 | 136 (US lexus.com spec page: 135; both round 135.7) |
| 5 | 4.173 | 30.84 | 19.16 | 277.6 / 172.5 | 172 |
| 6 | 3.420 | 37.63 | 23.38 | 338.7 / 210.4 | 202 (drag-limited, 325 km/h at ~8,640 rpm) |
| R | 1.259 x 3.587 x 3.417 = 15.43 | 8.34 | 5.18 | | |
Upshift rpm drops from 9,000: 1-2 -> 6,095; 2-3 -> 6,618; 3-4 -> 6,897; 4-5 -> 7,080; 5-6 -> 7,376 [MEAS].
Japan-market cars are speed-limited to 180 km/h [OFF lexus-int tech features].

======================================================================
## 15. Rear drive shafts
======================================================================
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Count / type | 2 (left, right), constant-velocity joints at both ends | [EST H] | H |
| Part | "Shaft assy, rear drive, LH" 42340-77010, 11.7 kg | [REV] LPN | M |
| Geometry | from the differential flanges at y ~ +/-180 to the hub at y ~ +/-785 (rear track 1,570), axis z ~ 340, x = 2605: joint-to-joint ~ 560-600 mm, near-equal lengths (diff on the centre line) [EST L]; shaft Ø ~ 30 mm, CV boots black rubber | [EST] | L |
| Material/finish | steel, black/grey phosphate; rubber boots black | [EST M] | M |

======================================================================
## 16. Powertrain mounts and support
======================================================================
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Concept | 4-point "solid wide mounting": 2 engine mounts (one on either side of the block) + 2 transaxle mounts; the torque tube lets the mounts be spaced far apart, minimising powertrain movement and torque reaction; tuned from the 2008/2009 Nürburgring 24 h cars | [OFF] LUS-KIT, T75-DT | H |
| Engine mounts | on the front aluminium subframe, either side of the block, x ~ +140, y ~ +/-300, z ~ 330 [MEAS L from T75-DT mount figure, scaled by torque tube = 1,040 mm]; insulator "Engine mounting, front" 12361-45010 (1.1 kg) | [MEAS]; [REV] LPN | L |
| Transaxle mounts | on the rear aluminium subframe, either side of the transaxle just AHEAD of the axle, x ~ +2410, y ~ +/-190, z ~ 450 [MEAS L]; insulators "Engine mounting, rear No.1" 12371-45030 and "rear No.2" 12372-45010 | [MEAS]; [REV] LPN | L |
| Subframes | front and rear aluminium subframes bolted to the CFRP cabin (see chassis.md) | [OFF] LUS-KIT | H |

======================================================================
## 17. Kinematics and animation data
======================================================================
| Quantity | Value | Basis |
|---|---|---|
| Crank speed | idle ~1,000 rpm (104.7 rad/s) [EST L]; red line 9,000 rpm (942.5 rad/s); fuel cut 9,500 [REV] | sec. 2 |
| Rev rate | idle -> 9,000 in 0.6 s (mean +13,300 rpm/s); use a curve that slows near the top; fall-off on lift ~ similar [EST] | [OFF] 0.6 s |
| Cam speed | crank/2 (all four camshafts); VVT phasing range not published: animate +/-0 (fixed) or a few degrees [EST] | 4-stroke |
| Firing order / angles | 1-2-3-4-7-8-9-10-5-6, 72 deg apart (cyl 1 at 0, 2 at 72, 3 at 144, 4 at 216, 7 at 288, 8 at 360, 9 at 432, 10 at 504, 5 at 576, 6 at 648 crank deg) [EST L] | sec. 3.4 |
| Piston motion | slider-crank with stroke 79 (r = 39.5) and rod L = 150 [EST]: x(theta) = r cos theta + sqrt(L^2 - r^2 sin^2 theta); bank axes at +/-36 deg from vertical; left-bank pistons lag right-bank pistons on the same pin by 72 deg | [MEAS] |
| Throttles | 10 butterflies, 0 deg (closed) -> ~85 deg (WOT); both rows move together | [EST] |
| Secondary intake | opens "at higher revs" (rpm not published; animate at ~5,000 rpm) [EST L] | [OFF] function |
| Exhaust bypass valve | closed <= 3,000 rpm, open above | [OFF] LUS-KIT |
| Counter gear / propshaft | propshaft = crank / 1.259, sense opposite to crank if single mesh [EST L] | [OFF] ratio |
| Gearbox output | propshaft / gear ratio (3.231 ... 0.795; R 3.587) | [OFF]/[REV] |
| Wheels | output / 3.417; road speed table 14.2 | [OFF] |
| Shift event | upshift ~0.2 s (0.15 s Nürburgring Package): clutch opens, sleeve moves, clutch closes; engine rpm drops by the ratio step (14.2); downshift with blip | [OFF] |
| Clutch | engaged except during shifts / standstill; no pedal | [OFF] |
| Torsen LSD | wheel speed difference = yaw rate x 1.570 m; torque bias not published | [EST] |
| Sound | firing frequency f = 5 x rpm / 60 Hz (250 Hz at 3,000; 750 Hz at 9,000); Lexus quotes 300 -> 600 Hz across the range | [MEAS]/[OFF] |
| Fans | 2 electric fans, on/off by coolant temperature (thermostat opens ~83 deg C) | [EST] |
| Turbo speed | n/a (naturally aspirated) | |

======================================================================
## 18. Nürburgring Package (separate; 2012 model, announced 29 Mar 2010 / 10 May 2010, first shown in public at the Geneva motor show, March 2011 - corrected from "Geneva Feb 2011": the UK release announcing the Geneva showing is dated 23 Feb 2011, the show itself opened in March, https://media.lexus.co.uk/lexus-presents-lfa-nurburgring-package/)
======================================================================
| Item | Standard LFA | Nürburgring Package | Tag | Conf. |
|---|---|---|---|---|
| Units | 500 total | max 50 of the 500 planned (Lexus); reports of 64 built [REV WIKI-EN] -> see identity.md | [OFF] LPR-NBR, LUK-NBR10 | H (50 planned) |
| Max power | 412 kW / 560 PS / 552 bhp | 420 kW / 571 PS / 562 bhp (+8 kW / +11 PS / +10 bhp - corrected from "+10 PS": Toyota gives 412 kW (560 PS) -> 420 kW (571 PS), https://global.toyota/en/detail/497922 ; Lexus UK and USA say "+10 bhp/hp"; UK release "552 to 562 bhp (411 to 420 kW)" - the 411 kW is a UK rounding, the official standard figure is 412 kW); rpm not stated (assume 8,700 [EST]) | [OFF] https://global.toyota/detail/497922 ; LUK-NBR12 https://media.lexus.co.uk/destination-uk-for-europes-first-lexus-lfa-with-nurburgring-package/ ; LPR-NBR (562 hp) | H |
| Torque | 480 N·m | not stated (unchanged assumed) | [EST] | L |
| Engine changes | - | "revisions to the 4.8-litre V10 engine" (calibration; no hardware change published) | [OFF] LUK-NBR11 https://media.lexus.co.uk/lexus-presents-lfa-nurburgring-package/ | M |
| Fastest shift | 0.20 s | 0.15 s (-0.05 s) | [OFF] LPR-NBR, LUK-NBR10 | H |
| Gear ratios | as 14.1 | not stated as changed. WIKI-JA: a few cars were supplied with the 24 h race car's ratios (2nd-6th slightly lower), "extremely hard to obtain" | [REV] WIKI-JA | L |
| 0-100 km/h / Vmax | 3.7 s / 325 km/h | unchanged despite extra drag | [OFF] LUK-NBR10 | H |
| Exhaust / cooling | - | no change published [gap] | | |
| Non-powertrain | - | ride height -10 mm, larger CFRP front spoiler, fin-type side spoilers, canards, fixed rear wing, mesh wheels, high-grip tyres (see chassis/exterior files) | [OFF] LUK-NBR11 | H |
| Lap | - | Nordschleife 7:14.64 (Akira Iida, 31 Aug 2011, standard Bridgestone Potenza RE070 tyres) | [OFF] global.toyota/detail/497922, LUK-NBR11b | H |

======================================================================
## 19. Exploded-view list (engine and driveline internals)
======================================================================
Engine (one 1LR-GUE): 1 block with integrated lower crankcase (sealed crank bays) and thermal-spray bores;
2 cylinder heads; 10 individual cam carriers (one per cylinder); 4 hollow camshafts; 4 VVT-i phasers;
timing chain(s), guides and tensioner(s) + front timing cover; 40 solid titanium valves (20 in, 20 ex);
40 elliptical-wire valve springs with retainers/collets; 40 DLC-Si finger rocker arms with pivots;
10 forged aluminium pistons with rings and pins; 10 titanium con-rods with caps and bolts; 1 forged 5-throw
crankshaft; 6 main bearing caps/bearings (integrated bedplate); viscous crank damper/pulley; flywheel;
30 piston-cooling jets (3 per cylinder); dry-sump pressure pump + 2 scavenge pumps (rear of engine) + dry-sump
tank; water pump (rear); V-bank water-to-oil cooler; 2 magnesium head covers; 10 coil-on-plug units;
10 spark plugs; 10 port injectors + 2 fuel rails; 2 throttle-body rows (10 butterflies) + 2 actuator motors
in domed housings; resin horizontally-split surge tank (upper + lower shell) + top cover with builder's plate;
2 air-cleaner boxes + 2 filters; 2 intake ducts (1 porous primary) + secondary-intake valve; 2 stainless
5-1 exhaust manifolds; serpentine belt + alternator + A/C compressor + idlers/tensioner; starter.
Driveline: clutch disc; clutch cover; release mechanism; front counter gear housing; counter pinion (27 T)
and gear (34 T) [EST]; torque tube; propeller shaft (+ bearings); transaxle case; input shaft; layshaft/output
shaft; 6 forward gear pairs + reverse gear set; 6-7 carbon multi-cone synchronisers with sleeves/forks;
shift barrel/rails; electro-hydraulic actuator unit; electric transaxle oil pump; hypoid pinion and
ring gear (12/41 T [EST]); Torsen LSD unit; 2 drive shafts with CV joints; 4 powertrain mounts.
Exhaust: 2 catalysts; 2 tunnel pipes; 2 sub-mufflers; titanium main silencer with bypass valve; 3 tips +
CFRP shroud; hangers. Cooling: 2 radiators; 2 fans with shrouds; long coolant pipes; thermostat; transaxle
oil cooler; 2 front air-cooled engine-oil coolers.

======================================================================
## Part list
======================================================================
"Visible" = visible on the assembled car with the bonnet open or from normal viewpoints around/under the car
(no = only in X-ray/exploded views). Positions are in sections 1-16.
| id | name | category | zone | visible | description | key facts |
|---|---|---|---|---|---|---|
| engine-1lr-gue | 1LR-GUE V10 engine (assembly) | engine | engine-bay | yes | The LFA's naturally aspirated 4.8 L V10, co-developed and hand-built by Yamaha, mounted front-mid behind the front axle. | 72 deg V10, 4,805 cc, 88 x 79, CR 12.0, 412 kW @ 8,700, 480 N·m @ 7,000, red line 9,000, idle-9,000 in 0.6 s |
| engine-block | Cylinder block with integrated lower crankcase | engine | engine-bay | no | Aluminium block cast at Toyota's F1 foundry with thermal-spray bores and a machined-in lower crankcase whose crank bays are sealed from each other to cut pumping losses. | Al alloy, liner-less spray-coated bores, independent crank chambers |
| crankshaft | Crankshaft | engine | engine-bay | no | Five-throw, common-pin crank carrying two rods per pin; the 72 deg bank angle gives even 72 deg firing without split pins. | 5 throws 72 deg apart, 6 mains [EST], forged steel [EST], lightened |
| crank-damper | Viscous crankshaft damper / crank pulley | engine | engine-bay | no | Damps crank torsional vibration and drives the accessory belt at the front of the engine. | viscous type (Toyota first), Ø ~200 [MEAS L] |
| connecting-rods | Connecting rods (x10) | engine | engine-bay | no | Titanium rods linking pistons to the crank, 40 % lighter than steel equivalents to allow 9,000 rpm. | forged titanium; length ~150 [EST] |
| pistons | Pistons (x10) | engine | engine-bay | no | Forged aluminium pistons made by Yamaha, cooled by oil jets. | forged Al, Ø 88; 3 oil jets per cyl |
| piston-oil-jets | Piston cooling jets (x30) | lubrication | engine-bay | no | Spray oil under each piston crown; increased from 1 to 3 per cylinder during development for heat. | 3 per cylinder [REV] |
| flywheel | Flywheel | drivetrain | engine-bay | no | Light flywheel at the rear of the crank carrying the clutch. | 4.8 kg (13451-45010) |
| cylinder-heads | Cylinder heads (x2) | engine | engine-bay | no | Yamaha-machined aluminium heads with 3-D machined ports and chambers and a cross-flow water jacket. | 4 valves/cyl, CR >= 12 chamber, cross-flow cooling |
| cam-carriers | Individual cam carriers (x10) | engine | engine-bay | no | One bolt-on bearing carrier per cylinder holding the camshafts, a lightweight compact design aligned at assembly. | 1 per cylinder [OFF YMTR] |
| camshafts | Camshafts (x4) | engine | engine-bay | no | Two hollow camshafts per bank that open the 40 valves via rocker arms. | 2-stage hollow cores; turn at crank/2 |
| vvt-phasers | Dual VVT-i phasers (x4) | engine | engine-bay | no | Hydraulic cam phasers that vary intake and exhaust valve timing on both banks for a flat torque curve. | intake + exhaust, both banks |
| timing-drive | Timing chain drive and front cover | engine | engine-bay | no | Chain drive from crank to camshafts under a cast cover at the front of the engine. | chain [REV]; front location [EST] |
| valves | Valves (x40) | engine | engine-bay | no | Solid forged titanium intake and exhaust valves, light enough for 9,000 rpm. | 20 in Ø ~35 [EST], 20 ex Ø ~29.5 [EST], titanium |
| valve-springs | Valve springs (x40) | engine | engine-bay | no | Low-inertia cylindrical springs wound from elliptical-section wire. | elliptical wire |
| rocker-arms | Finger rocker arms (x40) | engine | engine-bay | no | Ultra-light solid swing rockers between cam and valve, DLC-Si coated with integrated oil jets. | DLC-Si coating; material steel (conflict: titanium) |
| head-covers | Cylinder-head covers (x2) | engine | engine-bay | yes | Magnesium cam covers closing each head, gloss black with raised LEXUS lettering. | magnesium; gloss black; "LEXUS" script + arrowhead motif |
| spark-plugs | Spark plugs (x10) | ignition | engine-bay | no | Central platinum plugs in each chamber. | Denso PK22HTBR-L8 |
| ignition-coils | Coil-on-plug units (x10) | ignition | engine-bay | no | Direct ignition coil on top of each spark plug. | 90919-02264 |
| fuel-injectors | Port fuel injectors and rails (x10 + 2 rails) | fuel | engine-bay | no | One high-flow 12-hole injector per intake port, fed by a rail on each bank. | 12-hole, port injection |
| throttle-bodies | Individual throttle bodies (2 rows of 5) | induction | engine-bay | no | Ten butterflies, one per cylinder runner inside the V, that halve throttle response time versus a single throttle. | 10 barrels Ø ~52 [EST]; "w/motor" assy 5.4 kg |
| throttle-actuators | Throttle actuator housings (x2) | induction | engine-bay | yes | Champagne-painted domed housings at the front of the V that hold the electric motors driving each row of throttles [EST M]. | 2 domes Ø ~80 side by side |
| velocity-stacks | Intake bell-mouths (x10) | induction | engine-bay | no | Polished aluminium trumpets inside the surge tank feeding each throttle. | 5 per bank |
| surge-tank | Intake surge tank | induction | engine-bay | yes | Horizontally split resin plenum over the V that feeds the throttles and is tuned by Yamaha to radiate the induction sound. | resin, ribbed forward half, rigid sides, deformable for pedestrian safety |
| surge-tank-cover | Surge-tank top cover | induction | engine-bay | yes | Faceted matt charcoal resin cover forming the visible top of the engine. | elongated octagon ~640 x 440 plan; top z ~870 |
| engine-builder-plate | Engine builder's name plate | engine | engine-bay | yes | Anodised aluminium plate on the surge-tank cover bearing the LFA logo and the name of the Yamaha craftsman who built the engine. | champagne-gold, ~100 x 55; name on this plate unconfirmed - official text puts the signature label on the left cylinder head [OFF LINT-TF2] |
| air-cleaner-boxes | Air-cleaner boxes (x2) | induction | engine-bay | yes | Two filter boxes at the front of the engine bay fed from the bonnet-edge slit. | matt charcoal faceted covers; 2 filter elements |
| air-filters | Air filter elements (x2) | induction | engine-bay | no | Panel filters inside the air boxes. | 17801-45030 / -45031 |
| intake-ducts | Intake ducts (x2) | induction | engine-bay | yes | Large black ducts arcing from the air boxes around the surge tank; the primary one is made of porous material to colour the sound, the second opens at high rpm. | OD ~100; corrugated ends; bright clamps |
| secondary-intake-valve | Secondary intake valve | induction | engine-bay | no | Valve that opens the second intake path at high rpm ("dual air intake system"). | threshold rpm not published |
| sound-channels | Sound channels to the cabin | induction | interior | no | Ducts carrying surge-tank sound through the bulkhead below the dash, plus an upper-cowl opening and a lower reflector panel. | 3 channels; sub-path resonance 500 Hz |
| exhaust-manifolds | Exhaust manifolds (x2) | exhaust | engine-bay | no | Compact, fully equal-length stainless 5-into-1 headers outboard of each bank. | stainless (Yamaha); large diameter |
| catalytic-converters | Catalytic converters (x2) | exhaust | underbody | no | One catalyst per bank just behind the engine, under the clutch / counter-gear housing. | in "front pipe assy" 17410-45200, 26.8 kg |
| exhaust-tunnel-pipes | Tunnel exhaust pipes (x2) | exhaust | underbody | no | Separate left and right pipes running under the torque tube in the centre tunnel. | Ø ~60 [EST]; heat-shielded tunnel |
| sub-mufflers | Sub-mufflers (x2) | exhaust | underbody | no | Small silencers in each line before the main silencer. | position [EST] |
| main-silencer | Titanium main silencer with bypass valve | exhaust | underbody | no | Multi-stage titanium silencer behind the transaxle whose valve opens above 3,000 rpm to route gas through one resonance chamber. | titanium; valve closed <= 3,000 rpm; tuned by Sango [REV] |
| exhaust-tips | Exhaust tips (x3) and CFRP shroud | exhaust | exterior | yes | Three polished round outlets stacked in an inverted triangle in the centre of the rear diffuser. | 2 over 1; Ø ~85-90 [MEAS L] |
| exhaust-hangers | Exhaust hangers and supports | exhaust | underbody | no | Rubber-isolated brackets holding the pipes to the body. | >= 5 support points (17566-64010 "No.5") |
| tunnel-heat-shield | Tunnel heat shield | exhaust | underbody | no | Crinkled aluminium foil lining protecting the CFRP tunnel from the exhaust. | silver foil |
| dry-sump-tank | Dry-sump oil tank | lubrication | engine-bay | yes | Separate oil reservoir on the right side of the bulkhead that lets the engine run without a deep sump. | right of bulkhead [REV]; shape [EST] |
| dry-sump-pumps | Pressure and scavenge pumps | lubrication | engine-bay | no | Pumps at the rear of the engine: main scavenge + pressure pump on the right bank, head/chain-case scavenge pump on the left. | rear-mounted for weight distribution |
| oil-pan | Scavenge pan (shallow sump) | lubrication | underbody | no | Shallow ribbed pan under the integrated lower crankcase that collects oil for the scavenge pumps. | 12111-45020; bottom z ~185 [MEAS L] |
| v-bank-oil-cooler | Water-to-oil cooler in the V | lubrication | engine-bay | no | Large coolant-jacketed oil cooler inside the V of the block. | [REV WIKI-JA] |
| front-oil-coolers | Air-cooled engine-oil coolers (x2) | lubrication | engine-bay | no | Small radiators ahead of each front wheel cooling the engine oil. | LH 3.2 kg, RH 3.0 kg |
| water-pump | Water pump | cooling | engine-bay | no | Coolant pump at the rear of the engine. | rear-mounted |
| thermostat | Thermostat | cooling | engine-bay | no | Wax thermostat controlling flow to the rear radiators. | opens ~83 deg C [EST from "WAX 83-96"] |
| coolant-pipes | Front-to-rear coolant pipes | cooling | underbody | no | Long feed and return pipes carrying coolant ~2.5 m between the engine and the rear radiators. | route [EST], Ø ~32 |
| radiators | Rear radiators (x2) | cooling | chassis | yes | Two radiators behind the rear wheels, fed by the shoulder scoops and exhausting through the rear-corner meshes, placed there for 48:52 balance. | LH 16400-45200, RH 16400-45190, ~5.4 kg each |
| radiator-fans | Radiator fans with shrouds (x2) | cooling | chassis | yes | Electric fans pulling air through each rear radiator. | "Blower assy w/shroud" 8.5 kg; Ø ~280 [EST] |
| accessory-belt | Serpentine accessory belt | engine | engine-bay | no | Poly-V belt at the front driving the alternator and A/C compressor. | 99367-J1850 (~1,850 mm) |
| belt-idlers | Belt idlers and tensioner | engine | engine-bay | no | Pulleys between the banks guiding and tensioning the belt. | 2 smooth + 1 grooved [MEAS] |
| alternator | Alternator | electrical | engine-bay | no | Charges the 12 V system; mounted low on the right side of the engine front. | 2,640 W; 7.9 kg |
| ac-compressor | A/C compressor | engine | engine-bay | no | Belt-driven air-conditioning compressor low on the left side of the engine front. | 88310-77061 |
| starter-motor | Starter motor | electrical | engine-bay | no | Cranks the engine via the flywheel ring gear. | 12 V 1.7 kW, 3.3 kg |
| battery | Battery | electrical | chassis | no | 12 V battery in the boot directly over the rear axle for weight balance. | 12 V 48 Ah |
| engine-mounts | Engine mounts (x2) | mounts | engine-bay | no | Rubber mounts on each side of the block, part of the wide 4-point powertrain mounting. | y ~ +/-300 [MEAS L] |
| transaxle-mounts | Transaxle mounts (x2) | mounts | chassis | no | Rubber mounts either side of the transaxle completing the 4-point layout. | y ~ +/-190 [MEAS L] |
| strut-brace | Front strut-tower brace | chassis | engine-bay | yes | CFRP tube with polished aluminium ends tying the front suspension towers across the engine bay. | CFRP, Ø ~30 [MEAS L] |
| clutch | Clutch (cover + disc) | drivetrain | engine-bay | no | Single dry plate clutch at the rear of the engine, operated automatically by the ASG. | Ø 240 [REV]; cover 6.4 kg, disc 2.4 kg |
| clutch-release | Clutch release actuator | drivetrain | engine-bay | no | Hydraulic release for the automated clutch, fed by the ASG electro-hydraulic system. | type [EST] |
| counter-gear-housing | Front counter-gear housing | drivetrain | engine-bay | no | Cast housing behind the engine containing the clutch and the counter gear, lubricated by engine oil. | ~360 long [MEAS L] |
| counter-gears | Front counter gear pair | drivetrain | engine-bay | no | Gears lifting the drive 85 mm above the crank axis so the engine sits low and the exhaust passes underneath. | ratio 1.259 (34/27 [EST]) |
| torque-tube | Torque tube | drivetrain | underbody | no | Rigid tube joining the engine/front transmission to the transaxle so the whole powertrain acts as one stiff unit. | OD ~104, ~1,040 long [MEAS L]; steel [REV] (carbon claimed) |
| propeller-shaft | Propeller shaft | drivetrain | underbody | no | Shaft inside the torque tube carrying drive to the transaxle at crank speed / 1.259. | max ~7,150 rpm |
| transaxle | 6-speed ASG transaxle (assembly) | transmission | underbody | no | Aisin automated sequential gearbox and final drive at the rear axle, shifted by paddles in as little as 0.2 s. | ratios 3.231/2.188/1.609/1.233/0.970/0.795, FD 3.417 |
| transaxle-case | Transaxle case | transmission | underbody | no | Ribbed light-alloy casing holding the gear set and differential. | ~720 x 460 x 310 [MEAS L] |
| gear-set | Gear set (6 forward + reverse) | transmission | underbody | no | Constant-mesh micro-polished gear pairs on input and output shafts. | R 3.587 [REV] |
| synchronisers | Carbon multi-cone synchronisers | transmission | underbody | no | Synchronisers on every gear that match speeds before engagement for fast single-clutch shifts. | all gears, carbon multi-cone |
| shift-actuator | Electro-hydraulic shift/clutch actuator | transmission | underbody | no | Hydraulic unit with solenoid valves on the transaxle that moves the shift mechanism and the clutch. | 7 shift-speed stages 0.2-1.0 s |
| transaxle-oil-pump | Transaxle electric oil pump | transmission | underbody | no | Dedicated electric pump circulating gearbox oil through its cooler. | [OFF T75-DT] |
| transaxle-oil-cooler | Transaxle oil cooler | cooling | chassis | no | Air-cooled oil cooler in a duct ahead of the right rear wheel. | right rear fender |
| final-drive | Final drive (hypoid pinion and ring gear) | transmission | underbody | no | Right-angle reduction from the gearbox output to the differential. | 3.417 (41/12 [EST]) |
| torsen-lsd | Torsen limited-slip differential | transmission | underbody | no | Torque-sensing worm-gear differential sharing torque between the rear wheels. | Torsen |
| drive-shafts | Rear drive shafts (x2) | drivetrain | underbody | no | Shafts with CV joints connecting the differential to each rear hub. | LH 11.7 kg; ~580 joint-to-joint [EST] |
| fuel-tank | Saddle fuel tank | fuel | underbody | no | 73-litre tank straddling the tunnel ahead of the rear axle, around the gearbox, keeping mass central and low. | 73 L; saddle shape |
| fuel-pumps | In-tank fuel pumps (x2) | fuel | underbody | no | One pump with filter in each lobe of the saddle tank. | 23220-45010 / -45020 |
| engine-ecu | Engine/transmission control units | electrical | engine-bay | no | Controls injection, ignition, ten throttles, ASG shifts and integrates VDIM. | location not researched |

======================================================================
## Reference images
======================================================================
| # | URL | What it shows | View | Resolution | Good for measurement? |
|---|---|---|---|---|---|
| 1 | https://www.toyota.co.jp/jpn/company/history/75years/data/automotive_business/products_technology/technology_development/drive_train/images/supplement_img62.jpg | OFFICIAL complete drivetrain: engine, clutch, front counter gear, torque tube, transaxle, both exhaust pipes (labelled) | side elevation (orthographic) | 455 x 131 | YES for proportions/heights (used in 1.2) |
| 2 | https://www.toyota.co.jp/jpn/company/history/75years/data/automotive_business/products_technology/technology_development/drive_train/images/supplement_img63.jpg | OFFICIAL front transmission with engine-oil supply/return; transaxle oil pump and oil-cooler ASSY | 3/4 drawings | 455 x 373 | shapes only |
| 3 | https://www.toyota.co.jp/jpn/company/history/75years/data/automotive_business/products_technology/technology_development/drive_train/images/supplement_img64.jpg | OFFICIAL 4-point mount layout over the drivetrain | top view | 336 x 146 | YES (mount spacing, ratios) |
| 4 | https://www.toyota.co.jp/jpn/company/history/75years/data/automotive_business/products_technology/technology_development/engines/images/supplement_img40.jpg | OFFICIAL engine cross-section with labelled technologies (DLC rockers, Ti rods/valves, forged pistons, individual throttles, cross-flow head, viscous damper, dry sump) | transverse section | 336 x 201 | bank angle / layout only |
| 5 | https://global.yamaha-motor.com/jp/design_technology/technical/publish/pdf/browse/47gr05.pdf (fig. 1 p.98, fig. 2 p.100, fig. 9 p.104, fig. 12 p.105) | OFFICIAL engine photo; cylinder-head technologies + head section; name plate; exhaust manifold tightening | 3/4, sections | PDF | shapes; head section |
| 6 | https://asset.watch.impress.co.jp/img/car/docs/323/349/tms143.jpg | Tokyo 2009 wire-frame LFA with the complete real powertrain, suspension and silencer in position | low side view (perspective) | 864 x 575 | approximate x positions (used in 1.2) |
| 7 | https://asset.watch.impress.co.jp/img/car/docs/323/349/tms130.jpg | production LFA engine bay, bonnet open, air boxes, ducts, strut brace, surge-tank cover | front 3/4 from above | 864 x 575 | layout/colours |
| 8 | https://asset.watch.impress.co.jp/img/car/docs/323/349/tms161.jpg | bare 1LR-GUE on a stand: front accessory drive, alternator, A/C compressor, idlers, throttle-actuator domes, cam covers | front elevation | 864 x 575 | YES (front-view widths, pulley layout) |
| 9 | https://commons.wikimedia.org/wiki/File:Lexus_LFA_031.JPG | Aisin display: front counter-gear housing, black torque tube, transaxle with actuator and differential cover | 3/4 side | 1280 x 600 | shapes, relative sizes |
| 10 | https://commons.wikimedia.org/wiki/File:Lexus_LFA_engine_bay,_without_bodywork.jpg | bare LFA (TMS 2011): engine bay, air boxes, ducts, CFRP strut brace, reservoirs, headlamps, front beam | front 3/4 | 3456 x 2304 | good for engine-bay layout |
| 11 | https://media.lexus.co.uk/wp-content/uploads/sites/3/2014/03/LFA-servicing-48-1024x683.jpg | engine bay close-up (UK RHD car): builder's plate, gloss-black LEXUS cam cover, throttle domes, ducts | oblique | 1024 x 683 (larger "-scaled" version on the same site) | colours/finishes |
| 12 | https://media.lexus.co.uk/wp-content/uploads/sites/3/2014/03/LFA-servicing-3-1024x683.jpg | front underbody: dry-sump pan, clutch housing, exhaust down-pipes, subframe, tunnel heat shield | from below | 1024 x 683 | layout from below |
| 13 | https://media.lexus.co.uk/wp-content/uploads/sites/3/2014/03/LFA-servicing-2-1024x683.jpg | underbody oblique: sump tray, subframe, insulated pipes along the sill, CFRP undertrays | from below, oblique | 1024 x 683 | qualitative |
| 14 | https://media.lexus.co.uk/wp-content/uploads/sites/3/2014/03/LFA-servicing-35-1024x683.jpg | rear: triple tips in inverted triangle, rear-corner radiator outlet meshes | rear 3/4 | 1024 x 683 | tip layout |
| 15 | https://commons.wikimedia.org/wiki/File:Lexus_LFA_006.JPG | rear 3/4: radiator outlet mesh, tips | rear 3/4 from above | 1280 x 720 | qualitative |
| 16 | https://commons.wikimedia.org/wiki/File:Toyota-Yamaha_Lexus_LF-A_Production_Prototype_engine_2009_Tokyo_Motor_Show.jpg | the engine at Tokyo 2009 (labelled "production prototype") | 3/4 | 2560 x 2135 | not viewed by me; check it is the production spec |
| 17 | https://commons.wikimedia.org/wiki/File:LEXUS_LFA_Surge_Tank_-_The_Car_As_Performer_(LEXUS_x_YAMAHA).jpg | Yamaha display: surge tank split into top cover, ribbed upper shell, lower shell, next to a guitar | front, exploded | 2816 x 2112 | YES for the plan outline and shell layering |

======================================================================
## Gaps and estimates
======================================================================
Not found in any accessible source (estimated or left open):
1. Firing order and cylinder numbering: not published anywhere accessible; 1-2-3-4-7-8-9-10-5-6 derived from
   geometry with an assumed inline-5 throw order and Toyota numbering (L).
2. Engine dimensions, mass, crank height and exact x-position: no official numbers; derived from Toyota's
   side-view figure and show photos (+/-100 mm in x, +/-40 mm in z); engine mass ~190 kg is a guess.
3. Con-rod length, bore pitch, deck height, valve sizes and angles, cam timing, VVT range, throttle-barrel
   diameter, manifold tube diameters, pipe diameters, catalyst size: all estimated.
4. Idle speed: not published; 1,000 rpm assumed.
5. Throttle actuation: "independent throttle per cylinder" is official, but whether there are 10 motors or 2
   (one per bank) is inferred (2) from the domed housings and a 5.4 kg "throttle body w/motor" part.
6. Which intake duct is the "primary" and at what rpm the second opens: not published.
7. Torque-tube material: steel (machined, JA Wikipedia) vs carbon (several English secondary sources); no
   official statement - steel chosen. Propeller-shaft size/material and the propshaft's sense of rotation
   (depends on whether the counter gear has an idler) not published. 85 mm counter-gear offset is from JA
   Wikipedia only (consistent with Toyota's figure).
8. Gear-tooth counts (27/34 counter gear, 12/41 final drive) are suggestions that reproduce the ratios, not data.
9. Transaxle internal layout (shaft arrangement, reverse arrangement), case material (aluminium vs magnesium)
   and mass: not published.
10. Exhaust: positions of sub-mufflers and catalysts, bypass-valve actuator type, silencer shape: estimated.
    Tip sizes measured roughly from a photo; defer to the exterior-rear report.
11. Radiators: size, inclination and fan size estimated; the coolant pipes are officially aluminium but their
    routing between engine and rear radiators is not documented; A/C condenser location unknown. Whether the
    radiator exit air shares the "heat ports" below the tail lamps is assumed.
12. Oil and coolant capacities (16-17 L, 25.5 L) come from a data-sheet search snippet only (page blocked).
13. Dry-sump tank shape and exact position, starter location, timing-chain end (front assumed): estimated.
14. Nürburgring Package: power rpm, any torque change and the "revisions to the V10" are not detailed; gear
    ratios of the rare race-ratio cars not found.
15. Primary documents not reached: the LFA owner's manual and repair manual (would give firing order,
    capacities, idle speed); SAE 2011-01-1427 full text; Car Graphic Jul 2011; Toyota Technical Review
    papers on the 1LR-GUE (search budget ran out before these could be located). Web search was exhausted
    for this run (shared quota), so later checks used only direct fetches of known URLs.

======================================================================
## Verification (2026-10-25)
======================================================================
Independent fact-check of the key claims. Web search was unavailable for this pass (shared search quota used up), so evidence
comes from direct reads of official pages (Toyota global EN/JP newsroom, Lexus UK media WP-JSON, Lexus International and
lexus.com pages archived 2013, Toyota 75-year history, Yamaha Motor technical review and showroom page, Yamaha Corp. release,
Lexus USA pressroom) plus a few secondary cross-checks. The LUS-KIT PDF could not be re-read (HTTP 403, no archive copy).

| Claim | Verdict | Evidence URL |
|---|---|---|
| 1LR-GUE, 72-deg V10, DOHC 40 valves, 4,805 cc | confirmed | https://global.toyota/jp/detail/1304060 ; https://media.lexus.co.uk/lexus-lfa/ (spec table: 40-valve DOHC, 4,805; prints "1LR-GSE" typo) ; http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-01.html (72 deg, 1LR-GUE) |
| Bore x stroke 88.0 x 79.0; CR 12.0:1 | confirmed (arithmetic 4,804.9 cc OK) | https://carfromjapan.com/specifications/lexus/lf-a/5818b2de2afaa2c4b2876a5e (JP catalogue 88.0 x 79.0, 12.0) ; https://221616.com/catalog/lexus/lfa/201012_201212/10071060/ (CR 12) |
| 412 kW (560 PS / 552 bhp) at 8,700 rpm | confirmed; "553 hp US SAE" corrected to 552 hp (US official) | https://global.toyota/jp/detail/1304060 ; http://web.archive.org/web/20130401040705/http://www.lexus.com:80/models/LFA/specs/ |
| 480 N·m at 7,000 rpm (production) vs 6,800 (2009 launch) | confirmed (both figures exist exactly as described; 7,000 in Lexus International, Yamaha and JP catalogue) | http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-01.html ; https://global.yamaha-motor.com/showroom/cp/collection/am_lfa/ ; https://221616.com/catalog/lexus/lfa/201012_201212/10071060/ ; 6,800: https://global.toyota/jp/detail/1304060 |
| Red line 9,000; idle -> 9,000 in 0.6 s | confirmed | http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-01.html ; https://media.lexus.co.uk/lexus-lfa/ ("Max. engine speed 9,000") |
| Fuel cut-off 9,500 rpm | confirmed as a journalist report only; confidence lowered to L-M (conflicts with C/D ~9,200 auto-upshift) | http://web.archive.org/web/2010/http://jalopnik.com/5388538/2011-lexus-lfa-first-drive ; https://www.caranddriver.com/reviews/a15127600/2012-lexus-lfa-instrumented-test/ |
| Ti valves + Ti rods, forged Al pistons, DLC-Si rockers | confirmed | http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-01.html |
| Ti con-rods "40 % lighter"; magnesium head covers | unverifiable now (only source LUS-KIT, dead link); magnesium is consistent with the gloss-black finished covers in photos | (LUS-KIT, 403) |
| Exhaust manifolds stainless, fully equal-length | confirmed (Lexus only says "large diameter, equal length") | https://global.yamaha-motor.com/jp/design_technology/technical/publish/pdf/browse/47gr05.pdf (4-2-4) ; LINT-TF |
| One cam carrier per cylinder, dummy-camshaft alignment | confirmed | YMTR 47gr05.pdf sec. 4-2-3, fig. 10 |
| Yamaha cell production, 1 engine/day, one technician, 3 days, aluminium name plate | confirmed; plate location conflict added (LINT-TF2: signature label on the left cylinder head) | YMTR 47gr05.pdf ; https://global.yamaha-motor.com/showroom/cp/collection/am_lfa/ ; http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-02.html |
| 10 individual electronic throttles; response ~half of single throttle | confirmed | https://global.toyota/en/detail/308263 ; https://global.toyota/jp/detail/1304060 ; LINT-TF |
| Port EFI, 12-hole injectors | confirmed | https://media.lexus.co.uk/lexus-lfa/ ("high-volume, 12-hole fuel injectors") ; lexus.com spec ("port fuel injection") |
| 2 cats, twin sub-mufflers, Ti multi-stage silencer behind transaxle, valve closed <= 3,000 rpm, 3 stacked tips | confirmed | LINT-TF ; https://media.lexus.co.uk/sounds-spectacular/ |
| Surge-tank 300 / 400-500 / 600 Hz; 3 sound channels | confirmed (Yamaha Corp.: 250 Hz at 3,000, 500 Hz at 6,000) | https://media.lexus.co.uk/sounds-spectacular/ ; https://archive.yamaha.com/en/news_release/2009/20091021.html |
| Gear ratios 3.231/2.188/1.609/1.233/0.970/0.795 | confirmed | https://media.lexus.co.uk/lexus-lfa/ ; carfromjapan (1st-4th) |
| Counter gear 1.259; final drive 3.417 | confirmed | https://media.lexus.co.uk/lexus-lfa/ ; carfromjapan (final 3.417) |
| Reverse 3.587 | confirmed (single secondary source = JP catalogue data) | https://carfromjapan.com/specifications/lexus/lf-a/5818b2de2afaa2c4b2876a5e |
| Max speed per gear 52/76/104/136/172/202 mph | confirmed (US page prints 135 for 4th; calc 135.7) | https://media.lexus.co.uk/lexus-lfa/ ; lexus.com spec 2013 |
| Front counter gear (engine oil shared), carbon multi-cone synchros all gears, dedicated oil pump/cooler, Torsen, torque tube widens mount span | confirmed | https://www.toyota.co.jp/jpn/company/history/75years/data/automotive_business/products_technology/technology_development/drive_train/details_window.html (1-13) ; https://www.caranddriver.com/reviews/a16580655/2012-lexus-lfa-review/ (Torsen) |
| Fastest upshift 0.2 s, 7 shift speeds, AUTO/SPORT/NORMAL/WET; NBR 0.15 s | confirmed (0.2-1.0 s range from ja-Wikipedia/Response; "AUTO fixed at stage 2" rests on LUS-KIT only) | LINT-TF ; https://media.lexus.co.uk/lexus-lfa/ ; https://pressroom.lexus.com/lexus-introduces-2012-lfa-nurburgring-package/ |
| Clutch single dry plate, 240 mm | confirmed at REV level (ja-Wikipedia citing Car Graphic Jul 2011; single dry plate also SAE11/CW09b) | https://ja.wikipedia.org/wiki/レクサス・LFA |
| 4 mounts: 2 engine + 2 transaxle, torque tube | partly confirmed: torque tube and widened mount span official (T75-DT); exact "2 + 2" count rests on LUS-KIT (dead) and the T75-DT mount figure | T75-DT URL above |
| Twin rear radiators fed from inlets above rear wheels; low centrifugal water pump; aluminium plumbing; V-bank liquid oil cooler | confirmed | http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-02.html ; https://global.toyota/en/detail/308263 |
| Oil and water pumps behind the engine; dry sump | confirmed | https://global.toyota/en/detail/308263 ; https://global.toyota/jp/detail/1304060 |
| Fuel tank 73 L, saddle, ahead of rear axle, straddling transaxle | confirmed | https://221616.com/catalog/lexus/lfa/201012_201212/10071060/ ; LINT-TF ; https://global.toyota/en/detail/308263 |
| Battery 12 V 48 Ah; alternator 2,640 W; starter 1.7 kW | confirmed (battery position over the rear axle rests on LUS-KIT; ja-Wikipedia: battery at the rear) | https://media.lexus.co.uk/lexus-lfa/ |
| NBR 420 kW (571 PS / 562 bhp) | confirmed; "+10 PS" corrected to +11 PS (+8 kW, +10 bhp) | https://global.toyota/en/detail/497922 ; https://media.lexus.co.uk/nurburgring-by-name-and-by-nature/ |
| NBR first shown "Geneva Feb 2011" | corrected to Geneva motor show, March 2011 (release dated 23 Feb 2011) | https://media.lexus.co.uk/lexus-presents-lfa-nurburgring-package/ |
| Rear radiators LH/RH 16400-45200 / 16400-45190 (~5.4 kg) | confirmed (11.80 lb / 11.90 lb = 5.35 / 5.40 kg) | https://www.lexuspartsnow.com/oem-2012-lexus-lfa-radiator.html |
| 2025 "Lexus LFA Concept" is a BEV, not the target | confirmed (dateline Woven City, 5 Dec 2025; page dated 4 Dec; developed with GR GT / GR GT3; all-aluminium body frame) | https://pressroom.lexus.com/lexus-lfa-concept-debuts-as-all-electric-sports-car/ |
| Production 500 cars, LFA Works Motomachi, max 20/month, Dec 2010 - Dec 2012 | confirmed | LINT-TF2 ; https://global.toyota/jp/detail/1304060 |
| NBR lap 7:14.64, Akira Iida, 31 Aug 2011, Potenza RE070 | confirmed | https://global.toyota/en/detail/497922 ; https://media.lexus.co.uk/nurburgring-by-name-and-by-nature/ |
| Lambda = 1 to 240 km/h | confirmed | T75-EN engines page |
| Arithmetic (displacement, specific output 85.7 kW/L, torque at 8,700 = 452 N·m, power curve, overall ratios 13.900...3.420, km/h per 1,000 rpm, upshift drops, reverse 15.43, piston speed 23.7/25.0 m/s, 73 L = 16.1 imp / 19.3 US gal, 34/27 and 41/12 tooth suggestions, propshaft 7,150 rpm) | confirmed (all recomputed) | [MEAS] |

Link spot-check (36 URLs, 2026-10-25): all Sources and Reference-image URLs tested returned HTTP 200 except (a) the LUS-KIT
S3 PDF: HTTP 403 with no Wayback copy (marked dead above); (b) lexuspartsnow.com: 403 to plain curl (bot filter) but the page
loads normally in a browser-type fetch, so it is live. The archived lexus-int.com and lexus.com pages and the Jalopnik
article load from web.archive.org.

Summary: the powertrain brief holds up well against independent official evidence. Every headline engine and driveline
number (1LR-GUE 72-degree V10, 4,805 cc, 88.0 x 79.0 mm, 12.0:1, 412 kW at 8,700 rpm, 480 N·m, 9,000 rpm red line and
0.6 s rev time, all six gear ratios, 1.259 counter gear, 3.417 final drive, per-gear top speeds, 73 L saddle tank, 12 V
48 Ah / 2,640 W / 1.7 kW electrics) was confirmed from at least one manufacturer source other than the one the researcher
cited, and all derived arithmetic recomputes correctly. The 7,000 rpm torque peak is the right production choice (Lexus
International, Yamaha and the Japanese catalogue agree; 6,800 rpm was the 2009 launch figure). Corrections: the US power
figure is 552 hp (553 hp is Car and Driver's), the Nürburgring Package gain is +11 PS / +8 kW / +10 bhp (not "+10 PS"),
and the package was first shown at Geneva in March 2011, not February. Lexus International puts the engine builder's
signature label on the left cylinder head. The plate on the surge-tank cover is confirmed only as an LFA-logo plate, so
the brief now flags that conflict. The 9,500 rpm fuel cut rests on a single journalist and was downgraded. The main
remaining weakness is that the 2011 Lexus USA press-kit PDF is now dead. Its unique details (magnesium head covers,
"40 % lighter" rods, AUTO-mode shift stage, battery position, 2 + 2 mount count) are plausible and consistent with the
photos, but they cannot be re-verified until a copy of the press kit or the owner's manual is found. No sister-model
contamination was found: the LF-A concepts, Roadster, race cars and 2025 BEV concept are correctly kept out of the specs.
