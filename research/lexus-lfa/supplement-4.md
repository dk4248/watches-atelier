# LEXUS LFA (LFA10, 2010-2012) — SUPPLEMENT 4: MOVING PARTS, REPEATED-FEATURE COUNTS AND FINISHES (animation and detailing data)

Conventions: millimetres, kg, degrees. Vehicle frame (OEM body grid): origin on the ground plane, on the car's
centre plane, directly below the FRONT axle centreline; +X rearward (rear axle at x = +2605), +Y to the driver's
RIGHT (LHD: the driver sits at -Y), +Z up; kerb height, standard ride height. Left-hand drive described unless stated;
RHD differences given where a source shows them. Tags: [OFF] manufacturer (Toyota/Lexus site, press kit, owner's
manual OM77006U, LFA owner's supplement OM77021U, Toyota press book, Toyota parts catalogue artwork), [REV] review /
auction / reseller EPC mirror / trade press / forum, [MEAS] measured or derived (arithmetic shown), [EST] estimate
(basis stated). Confidence H/M/L. "EPC" = Toyota's genuine-parts catalogue for the US LFA (LFA10L-FCRAFA), read on the
LexusPartsNow mirror (part rows) and the Megazip/PartsBooster mirror (Toyota illustration sheets, each identified by
Toyota's illustration number, e.g. 413409A). This file builds on identity.md, chassis.md, powertrain.md,
exterior-front.md, exterior-side-rear.md, interior-cockpit.md, interior-cabin.md and official-sources.md and does not
repeat what they already settle; where it corrects them it says which file holds the wrong value (those files were
not edited).

Method note: the official images were inspected visually where possible (Toyota EPC sheets, Lexus UK press photos
T_6825 / T_6827 / T_6830 / TPC-2015-007, ASCII.jp photos) and measured numerically in memory (pixel profiles); the
Toyota press-book PDF and both owner's manuals were read as text and rendered in memory. Nothing was saved to the
project.

## Sources (primary first)

| Key | Source | URL |
|---|---|---|
| SUPP | [OFF] LFA owner's SUPPLEMENT OM77021U (US/Canada, Dec 2010), 128 pp | https://assets.sia.toyota.com/publications/en/om-s/OM77021U/pdf/11LFA_OM77021U_101207.pdf |
| OM-US | [OFF] LFA Owner's Manual OM77006U (US/Canada) | https://assets.sia.toyota.com/publications/en/om-s/OM77006U/pdf/OM77006U.pdf |
| OM-JP | [OFF] LFA 取扱書 M77001J (Japan, RHD) | https://manual.lexus.jp/pdf/lfa/LFA_OM_JP_M77001J_1_1012.pdf |
| TPI | [OFF] Toyota "Press Information 2009 LEXUS LFA", Handling chapter pp.31-48 (A3 sheets; sheet 3 = pp.35-36, sheet 5 = pp.39-40) | https://web.archive.org/web/20100705010039/http://www2.toyota.co.jp:80/jp/tech/new_cars/lexus/lfa/pdf/p31_p48.pdf |
| LUK09 | [OFF] Lexus UK "Lexus LFA" launch press kit + technical specification, 21 Oct 2009 | https://media.lexus.co.uk/lexus-lfa/ (text: https://media.lexus.co.uk/wp-json/wp/v2/posts?slug=lexus-lfa) |
| LUS-SPEC | [OFF] lexus.com LFA specifications page, archived 1 Apr 2013 | http://web.archive.org/web/20130401040705/http://www.lexus.com:80/models/LFA/specs/ |
| CFG | [OFF] LFA online configurator data file config.xml, archived 29 Apr 2011 | http://web.archive.org/web/20110429194207/http://www.lexus-lfa.com:80/configurator/xml/config.xml |
| JP-EQ | [OFF] lexus.jp LFA equipment list (装備表) PDF, archived 2015 | http://web.archive.org/web/20150314103951/http://lexus.jp:80/models/lfa/equipmentlist/pdf/equipment_lfa.pdf |
| TMC-NBR | [OFF] Toyota global newsroom, LFA Nürburgring Package Nordschleife test, 7 Sep 2011 | https://global.toyota/en/detail/497922 |
| YMTR | [OFF, Yamaha Motor] Yamaha Motor Technical Review No.47 (2011), 1LR-GUE production paper (aluminium name plate, fig. 9) | https://global.yamaha-motor.com/jp/design_technology/technical/publish/pdf/browse/47gr05.pdf |
| EPC-LPN | [REV, data = Toyota EPC] LexusPartsNow 2012 LFA catalogue (mirror group, wiper group read for this file) | https://www.lexuspartsnow.com/parts-list/2012-lexus-lfa/electrical/mirror.html ; …/electrical/windshield_wiper.html |
| EPC-PB | [REV, artwork = Toyota EPC] Toyota illustration sheets served by PartsBooster for Megazip (PNG); base URL https://epc.partsbooster.com/schemas/toyota/<hash>.png | 752378A emblems ae29e1868088b96dba25d9e984a15651; 815536A side turn signal 6edeaadc2f4cac5768abffc72602a79d; 815544 back-up lamp ae7a326ea7be202289131d10412f8092; 815532 rear combination lamp fec3a0fa9a314ab88ba5a5076f4c643e; 760776A rear spoiler e9b47eaf4a07d5399bfb473c51a15490; 852538 wiper 7b160adf0c29ff0c9004143c77fe0774; 413409A disc wheel b27eb0e5e72ae979958fb1b5cd5f654d; 477370A front caliper cee9fe00becdec7aa010585709d97e5a; 193522A ignition coils d57c03cbbe5c8d132ffafb2ffa087495; 87B676A mirrors efb3aa5960426d40176b6debec63ee0b; 522607A rear bumper f2492097f85186a5e40ede9002631973 |
| LUK-IMG | [OFF] Lexus UK media images: T_6825 (rear, studio, lamps lit), T_6827 (top), T_6830 (wing raised, lamps lit), Lexus-LFA-TPC-2015-007 (front wheel close-up) | https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6825.jpg ; …/T_6827-scaled.jpg ; …/T_6830.jpg ; https://media.lexus.co.uk/wp-content/uploads/sites/3/2015/05/Lexus-LFA-TPC-2015-007-scaled.jpg |
| LE-PRICE | [REV, reproduces Lexus US pricing/option sheet] Lexus Enthusiast, "Lexus LFA official US pricing details", 3 Mar 2010 | https://lexusenthusiast.com/2010/03/03/lexus-lfa-official-us-pricing-details/ |
| ERJ / TP | [REV, trade press reprinting Bridgestone] European Rubber Journal "Bridgestones picked for OE on Lexus LFA" (10 Jan 2011); TyrePress "Bridgestone OE on Lexus LFA" (Jan 2011) | https://www.european-rubber-journal.com/article/2077711/bridgestones-picked-for-oe-on-lexus-lfa ; https://www.tyrepress.com/2011/01/page/11/ |
| CW-S001 | [REV] Car Watch (Impress), Bridgestone POTENZA S001 launch, 18 Dec 2009 (tread description) | https://car.watch.impress.co.jp/docs/news/336929.html |
| TS-RE070 | [REV] tiresize.com, Bridgestone Potenza RE070 size table | https://tiresize.com/tires/Bridgestone/Potenza-RE070.htm |
| ASCII | [REV, first-hand] ASCII.jp LFA test report (Matte Black JDM RHD car), 24 Dec 2023, incl. photos 3661265 (wing switch) and 3661270 (engine plate) | https://ascii.jp/elem/000/004/177/4177276/2/ ; images https://ascii.jp/img/2023/12/23/3661265/l/5c4f7aefb8436aed.jpg , https://ascii.jp/img/2023/12/23/3661270/l/4ebba095d7d6311a.jpg |
| REG | [REV] LFA-Registry production numbers (paint codes as built) | http://lfa-registry.com/production-numbers.php |
| HCH | [REV] Hubcap Haven, Lexus centre cap 42603-53110 (2.5 in, black with chrome logo) | https://www.hubcaphaven.com/p/24574/c74260-lexus-es350-gs-f-gs-turbo-gs200t-gs350-gs450h-ux250-ux250h-black-center-cap-4260353110.html |
| MOT | [REV] Motorious on the Bring a Trailer sale of LFA #063 (Pearl White 077; "a plaque riveted to the rear bulkhead, denoting it as 'LFA 063'") | https://www.motorious.com/articles/handpicked/3-100-mile-2012-lexus-lfa/ |
| LINT | [OFF] lexus-int.com "LFA Technology Features 01" (exhaust valve closed ≤ 3,000 rpm) | http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-01.html |
| MF26 | [REV] Motor Fan, "トヨタ／レクサス V型10気筒自然吸気【1LR-GUE】", 17 Feb 2026 | https://motor-fan.jp/article/1395343/ |
| MTD | [REV] Modern Tire Dealer, "BBS wheels to be OE on Lexus IS F" (satin dark-gray finish) | https://www.moderntiredealer.com/industry-news/retail/article/11543186/bbs-wheels-to-be-oe-on-lexus-is-f |

---

## 1. Wheel face, finishes, centre cap, wheel bolts

### 1.1 Spoke form (standard "TYPE A" wheel) — answer: twin spokes, nearly parallel, NOT a Y

| Evidence | What it shows | Tag |
|---|---|---|
| Toyota press book TPI p.36, wheel face photo "表面" (BBS, front 20×9.5J) | Re-rendered in memory at 600 dpi and printed as a coarse luminance map: the 12 o'clock pair appears as two separate bars whose edges stay at the same lateral position from the rim flange down to the hub pad; no common stem. chassis.md §9.1 measured the same photo: spoke centreline offset from the pair axis 44 mm at r ≈ 109, 49 at r 146, 53-55 at r 200-210 → each spoke diverges from the pair axis by atan((55-44)/(210-109)) = 6.2°, i.e. the two spokes of a pair open ~12° toward the rim (chassis.md: "~11°") | [OFF photo + MEAS] H |
| Toyota EPC sheet 413409A ("Disc Wheel & Wheel Cap"), TYPE A drawing | five pairs; each pair is two spokes with a long narrow slot between them that closes with a radius at the hub pad; large triangular windows between pairs | [OFF artwork] M (small drawing) |
| Lexus UK TPC-2015-007 close-up (Pearl Blue car) | same: narrow slot inside each pair, slot root rounded just outside the bolt circle; the pair's two spokes join only through the hub pad | [OFF photo] H |

Model ("tuning-fork" twin spoke): 5 pairs at 72° pitch; bolts on the pair axes (one bolt at the root of each pair,
chassis.md). Per spoke: face width ~47 at r 110 tapering to ~32 at r 165 and flaring to ~36 where it meets the rim
(chassis.md). Inner slot of a pair: starts at r ≈ 92 with a full radius (R ≈ 20), ~41 wide at r 110, ~69 wide at
r 165, runs out at r ≈ 225 under the rim lip [MEAS chassis.md]. Window between pairs: r 130-226. So the "Y-shaped
pairs" wording in identity.md (§part list "ten spokes in five Y-shaped pairs") is a loose description of the same
wheel; the geometry to build is two separate, slightly diverging spokes per pair. [MEAS M-H]

Nürburgring Package "TYPE B" (EPC 413409A, second drawing; same sizes 20×9.5J / 20×11.5J, "ALUMINUM" label on the
sheet): ten spokes, each splitting into a Y near the rim, adjacent Y-arms meeting to form a ring of small
triangular cells ("mesh-type"); finish BLACK (EPC 4261A-77050/-77060). The EPC calls it aluminium, against the RM
Sotheby's "magnesium" claim [REV-EPC M]. Keep TYPE B only on the NBR variant.

### 1.2 Wheel finishes — names and colours

| # | Official US option name (LE-PRICE, Mar 2010) | US price | EPC colour word / part (front, rear) | Other names seen | Model as [EST M] |
|---|---|---|---|---|---|
| 1 | "Painted" (silver) | no cost | SILVER — 42611-77020 / 42611-77040 | C&D "Silver 20-inch forged aluminum wheels" (standard) | metallic silver paint under clear: base #B8BBBF, metalness 0.55, roughness 0.30, clearcoat 1.0 |
| 2 | "IS F Finish (Dark Graphite)" | no cost | BLACK — 4261A-77020 / 4261A-77040 | "Dark Premium Metallic" (Lexus UK car GU11 VLL per identity.md; auction lots); "Graphite" (auctions). The IS F's own BBS wheels were supplied "satin-finished, dark-gray" (Modern Tire Dealer, 2007: https://www.moderntiredealer.com/industry-news/retail/article/11543186/bbs-wheels-to-be-oe-on-lexus-is-f) | dark smoked-silver metallic: base #4E5054, metalness 0.6, roughness 0.35, clearcoat 1.0 |
| 3 | "Polished" | $2,500 | third code 4261A-77010 / 4261A-77030 printed "20X9.5J,#,TYPE A" (finish not named — "#" = no paint colour, i.e. bare/polished) | "Polished BBS forged wheels" (RM fl13) | bright polished aluminium under clear: #D9DBDD, metalness 1.0, roughness 0.08 |

Resolution: the three finishes are Painted silver / IS F Dark Graphite (= the dark finish that UK documents call
"Dark Premium Metallic" and the EPC calls BLACK) / Polished. The configurator file CFG has three wheel tints
(0xFF0000, 0x551017, 0xFFFFFF with "multiply" blend) that are layer-blend placeholders, not colours — do not use them.
Mapping of EPC code 3 to "Polished" and of "BLACK" to the IS F finish is by elimination [EST M]; the names are [REV H]
(Lexus price sheet as reproduced). identity.md's list (Silver / Dark Premium Metallic / Polished) and chassis.md's
list (Painted silver / IS F Dark Graphite / Polished) describe the same three finishes; official-sources.md's
"third unnamed code" is the Polished wheel.

### 1.3 Centre cap

| Item | Value | Tag |
|---|---|---|
| Part | "Ornament Sub-Assy, Wheel Hub" 42603-53110, ×4, EPC note "*ALU" (= for aluminium wheels) | [REV-EPC] H |
| Design | round cap, BLACK face, chrome Lexus "L" inside a chrome ellipse, thin chrome outer rim (EPC 413409A artwork; TPC-2015-007 photo) | [OFF] H |
| Diameter | 62-63.5 mm visible face (sold as "2.5 in" / "62 mm" Lexus cap; same part on IS F, GS, RC, RX) | [REV] M (HCH; PartRequest) |
| Material | plastic body, chrome-plated emblem | [REV] M |
| Position | flush in the hub pad, centre on the wheel axis; face ~5 below the spoke faces at the hub [EST L] | — |
| Model | disc Ø62 × 6; black gloss #0B0B0C; ellipse 50 × 36 outer, 2.5 wide chrome; "L" 24 tall chrome | [EST M] |

chassis.md's part-list note "design not documented" is superseded; its §9 description is correct.

### 1.4 Wheel fixing

| Item | Value | Tag |
|---|---|---|
| Type | 5 wheel BOLTS per wheel (no studs), PCD 114.3; EPC 413409A draws the fastener 42601B as a flanged hex-head bolt with integral washer; 20 per car (hub bolts 90942-02084, official-sources.md) | [OFF artwork + REV-EPC] H |
| Head as seen | dull zinc/silver bolt heads (TPC-2015-007 shows 3 of them, with slight surface corrosion), Ø ≈ 22-24 head flange [MEAS L] | [OFF photo] M |
| Tool | "hub-nut box wrench" in the tool kit (official-sources.md §11.2); Edmunds: special tool needed | [REV] M |
| Not locks | the 3-piece kit 04423 drawn next to the TPMS sensor 42607 on sheet 413409A is the TPMS valve service kit (grommet, washer, nut) with valve cap 42611U — not wheel locks | [OFF artwork] M |
| Correction | identity.md "5 lug nuts" / "5 studs" is wrong (bolts) | — |

---

## 2. Standard tyre

| Question | Answer | Evidence | Tag |
|---|---|---|---|
| Standard coupe OE | Bridgestone POTENZA S001, 265/35ZR20 (95Y) front, 305/30ZR20 (99Y) rear | Bridgestone OE announcement as reprinted by ERJ (10 Jan 2011: "begun supplying its high performance Potenza S001 tyres to production lines for the Lexus LFA … for sale in Japan, North America and Europe") and TyrePress (Jan 2011: "the Lexus LFA will be fitted with Bridgestone's Potenza S001 in size 265/35ZR20 (95Y) on the front wheels and 305/30ZR20 (99Y) at the rear"). Production began Dec 2010, so this is the series fitment | [REV] H |
| Nürburgring Package OE | Bridgestone POTENZA RE070 "dedicated high-grip tires", same sizes | Toyota 7 Sep 2011: "The standard tires for the vehicle, Bridgestone Potenza RE070, were used" — the "vehicle" is the LFA Nürburgring Package that set 7:14.64; the sentence means the car ran on its standard (road) tyres, not on special tyres. Lexus España 2011 (chassis.md) says RE070 is standard on the N version. RE070 is listed in exactly 265/35ZR20 95Y and 305/30ZR20 99Y (TS-RE070) — LFA-only sizes | [OFF] H for NBR; sizes [REV] H |
| Wrong value | identity.md (§spec "Bridgestone Potenza (RE070) developed for the LFA" for the standard car) and official-sources.md's reading of 497922 as applying to the standard car | — | — |
| Official tyre text | TPI p.37: BRIDGESTONE, 左右非対称トレッドパターン (asymmetric tread), "new tread pattern"; lateral stiffness > vertical stiffness | [OFF] H |

Dimensions to build (computed; both tyres) [MEAS H from size codes]:

| Item | Front 265/35ZR20 | Rear 305/30ZR20 |
|---|---|---|
| Section width (nominal / as listed for RE070) | 265 / 272 (10.7 in) | 305 / 312 (12.3 in) |
| Sidewall height | 0.35 × 265 = 92.8 | 0.30 × 305 = 91.5 |
| Overall diameter | 508 + 2×92.8 = 693.6 (RE070 listing 27.3 in = 693) | 508 + 2×91.5 = 691.0 (listing 27.2 in = 691) |
| Tyre mass | ~13.6 kg (RE070 listing 30 lb; Edmunds weighed a front wheel+tyre at 58 lb = 26.3 kg − wheel 12.7 = 13.6) | ~16.8 kg (RE070 listing 37 lb) |
| Tread depth new | 9/32 in = 7.1 (RE070 listing) | same |

S001 tread (CW-S001, Bridgestone launch description) [REV M]: asymmetric; OUTER half = large, stiff shoulder
blocks for dry grip (closed lateral slots that do not reach the outer circumferential groove); INNER half = two
wide straight circumferential grooves for wet grip plus lateral grooves for traction/braking; PET sidewall
reinforcement. Model [EST M]: 3 circumferential grooves (two ~14 wide inboard, one ~8 wide just outboard of
centre), outer shoulder rib with 60-64 short closed slots per revolution, inner shoulder with 60-64 open lateral
grooves; groove depth 7. RE070 (NBR) [EST L]: asymmetric, 3 wide straight grooves, large solid outer shoulder.

Sidewall lettering layout [EST M, typical Bridgestone OE layout]: on the outer sidewall, "BRIDGESTONE" twice
(diametrically opposite, raised, cap height ~22), "POTENZA" logotype + "S001" once between them, size string
"265/35ZR20 95Y" (front) / "305/30ZR20 99Y" (rear) in ~12-high raised characters, "OUTSIDE" marker (asymmetric
tyre: outer side faces out), DOT code (US) / E-mark (EU) on one side only, treadwear/temperature grades on US tyres.
All lettering black-on-black (raised, satin vs. the sidewall's matt).

---

## 3. Brakes

### 3.1 Confirmed from OM77021U pp.52-53 (text re-read for this file) [OFF H]

| Item | Value |
|---|---|
| Calipers | front 6-piston, rear 4-piston, aluminium-alloy MONOBLOCK, differential bore ("leading piston applying the least force and the trailing edge applying the most") |
| Front piston diameters (each side of the caliper, leading → trailing) | 28 / 32 / 38 mm (figure "Front brake caliper": 1.10 in (28), 1.26 in (32), 1.50 in (38)) |
| Rear piston diameters (each side, leading → trailing) | 28 / 30 mm (figure "Rear brake caliper": 1.10 in (28), 1.18 in (30)) |
| Piston count | "Front: 12, Rear: 8" = 6 per front caliper, 4 per rear caliper |
| Pistons | aluminium, thermally insulated construction with cooling holes (brake-pad side) |
| Parking brake | separate parking-brake calipers, switch-operated EPB |
| Discs | CCM, two-piece floating, ALUMINIUM centre hat; Ø390 front, Ø360 rear; "ventilated with 0.20 in. (5 mm) diameter drilled cooling holes"; silicone-impregnated; ~5 kg lighter per wheel than cast iron |
| lexus.com (LUS-SPEC) | rear calipers also "monoblock … with differential bores" |
| EPC 477370A (front caliper sheet) | caliper body with 3 bores per side in three sizes; two pad-retaining pins + one anti-rattle spring plate; one through "bridge" bolt 47710A; 2 pad-wear sensors per axle set (kit 04465); seal kit 04479 shows 3 seal sizes ×2 |

chassis.md's estimated pistons (front ~30/34/38, rear ~34/38) and drill holes Ø6-8 are superseded.

### 3.2 Disc details — counts not published

| Item | Value | Tag |
|---|---|---|
| Drill holes | Ø5 mm [OFF]; count/pattern not published. TPC-2015-007 shows small holes scattered in short curved rows across the friction ring (typical CCM cross-drill pattern). Model: 3 holes per row on a curved (involute-like) row, rows radiating at 10° pitch → 36 rows × 3 = 108 holes per face on the front disc (ring r 133-195), 32 rows × 3 = 96 on the rear (ring r 125-180) | [EST L] from photo character; replace if a disc photo is measured |
| Vanes | not published; CCM discs of this size use ~36-48 pillar/curved vanes. Model 40 curved vanes front, 36 rear, between two friction plates 12 / 10 thick (front 34 = 12 + 10 vent + 12; rear 28 = 10 + 8 + 10) | [EST L] |
| Friction-ring colour | CCM dark grey-black with a lighter grey "marbled" fibre pattern (visible in TPC-2015-007); friction track slightly lighter and smoother; holes black | [OFF photo] H |
| Hat (bell) | BLACK (aluminium, black-anodised look) with bright steel floating connectors ("bobbins") around its rim; ~12 connectors visible spacing ≈ 27-30° on TPC-2015-007 → model 12 (30°) | colour [OFF photo] H; count [MEAS L] |

### 3.3 Caliper colours — names resolved

| Config tint (CFG order) | US order-guide name (LE-PRICE) | EPC "CUSTOMIZE BRAKE CALIPER" | Answer | Render value [EST M] |
|---|---|---|---|---|
| 0x000000 | Black (no cost; standard) | standard | Black | gloss #121212 |
| 0xEE0C0C | Red (no cost) | RED | Red | gloss #C8102E |
| 0x56DDFF | Blue ($1,000) | BLUE | **Blue** (not "light blue": the hex is a tint layer, the product name is Blue) | gloss #1E6FB8 |
| 0xFFD900 | Yellow ($1,000) | YELLOW | Yellow | gloss #F2C200 |
| 0xFFBB56 | Gold ($1,000) | GOLD | **Gold** (identity.md "ORANGE" is wrong) | satin metallic #C9A24A |
| 0xFFFFFF | Silver ($1,000) | SILVER | **Silver** (identity.md "white/silver" → Silver) | satin metallic #B5B8BB |

The order of the six tints in CFG (black, red, blue, yellow, gold, white) matches the six price-sheet names
exactly once Blue/Gold/Silver are assigned as above; the EPC lists the same five optional colours. [OFF + REV] H.
Caliper lettering: "LEXUS" script on the outboard face (chassis.md, Edmunds) [REV H]; letter colour not confirmed
(on red/black calipers model white #F2F2F2) [EST L].

---

## 4. Lamp counts, side turn signal and back-up lamps

### 4.1 Official lamp inventory (all [OFF H]: OM-US p.367 bulb table and p.299 "LED light bulbs"; OM-JP spec table; EPC groups)

| Lamp | Light source (US) | Light source (JP) | EPC part | Count per car |
|---|---|---|---|---|
| Headlamp low/high | D4S 35 W discharge, projector | D4S 35 W | headlamp assy 81110/81150-77010 | 2 |
| Parking / position lamp ("車幅灯") | LED ("consist of a number of LEDs") | LED | inside headlamp | 2 |
| Front turn signal | 21 W amber wedge | WY21W 21 W | inside headlamp | 2 |
| Front side marker (US) / side turn signal (JP/EU) | No. 194, 3.8 W clear wedge behind amber lens | W5W 5 W | "Lamp Assy, Side Turn Signal" 81730 (RH) / 81740 (LH) with bulb 81730B and socket | 2 |
| Stop / tail | LED | LED | in rear combination lamp 81550 (RH) / 81560 (LH) | 2 |
| Rear turn signal | No. 7440, 21 W clear wedge (amber lens) | W21W 21 W | bulb 81550B in the combination lamp | 2 |
| Rear side marker | 5 W wedge | — (not listed in JP) | bulb 81550S in the combination lamp | 2 |
| Back-up | 21 W single-end | P21W 21 W | "Lamp Assy, Back-Up" 81670 (RH) / 81680 (LH) — separate units, bulb 81670B | 2 |
| Rear fog | none (US) | P21W 21 W, standard in Japan (JP-EQ "リヤフォグランプ ●") | rear-bumper sheet 522607A: "W (LAMP RR FOG): refer to fig 81-16 (PNC 81480A RH, 81490C LH)" vs "W/O (LAMP RR FOG): refer to fig 81-12 (PNC 81670 RH, 81680 LH)" — fog-lamp cars get different lamp assemblies of the SAME shape in the same two lower housings (OM-JP lamp map labels that position "バックランプ＊／リヤフォグランプ＊") | fog in one or both lower housings (EU/JP); bezel "Cover, Fog Lamp" 81481 (RH) / 81482 (LH) frames each lower lamp in all markets |
| High-mounted stop lamp | LED | LED | "Lamp Assy, Center Stop" 81570-77010 | 1 |
| Licence plate | 5 W wedge | W5W | 2 lamps | 2 |

### 4.2 Positions and shapes from the Toyota EPC sheets

| Lamp | Where (EPC artwork) | Shape | Frame position |
|---|---|---|---|
| Side turn signal 81730/81740 (sheet 815536A) | on the FRONT BUMPER side face, below and behind the headlamp's rear tail, just ahead of the front wheel arch (both sides) | slim horizontal lens, a long trapezoid tapering to a point at the front: ~110 long × ~25 high at the rear end, ~10 at the tip; held by 2 screws 90159-40246 from inside; single wedge bulb in a twist socket | centre x ≈ -473, z ≈ 512, on the body side |y| ≈ 905 (exterior-front.md measured; consistent with the EPC locator) [MEAS M] |
| Back-up lamps 81670/81680 (sheet 815544) | LOW in the rear bumper, one each side, set in the lower diffuser band outboard of the exhaust surround, below the radiator-grille openings | small rectangular unit (~150 × 50 face) with a ribbed/grid clear lens, mounting bracket on top with 4 screws 90105-06298, single-end bulb 81670B; seen as the clear rectangles in the lower mesh band of T_6825 | y ±(411…564), z 332-383 (exterior-side-rear.md [MEAS-OFF]) |
| Rear combination lamp 81550/81560 (sheet 815532) | upper rear corners | boomerang/blade housing; LED stop/tail array along the red band, a bulb chamber at the OUTBOARD end (turn signal wedge 81550B) and a small wedge (81550S, side marker) in the side wrap; fixed by 2 nuts 90105-06298, 2 bolts 90109-06196, 2 clips 90183-06030 + grommet 81550E | see exterior-side-rear.md §15 |

### 4.3 LED counts (no official count exists)

| Lamp | Observation | Count to model | Tag |
|---|---|---|---|
| Stop/tail, each lamp | Official studio photo T_6825 (rear, lamps lit) shows the red blade filled by point LEDs in 2 staggered horizontal rows along the lamp, densest inboard; close-up T_6830 shows the same LEDs as distinct dots in a staggered (diagonal) pattern, ~15 dots visible in the cropped outboard half | 2 staggered rows × 12 = 24 LEDs per lamp (dot Ø ~6, pitch ~16 along the row, rows 9 apart) | [MEAS L] |
| High-mounted stop lamp | T_6830: a thin red strip in the deck face below the wing trailing edge, above the rear "L"; lit as a continuous row of small LEDs behind a ribbed red lens | 1 row × 36 LEDs at ~14 pitch over ~510 | [MEAS L] (length from exterior-side-rear.md) |
| Headlamp position light | lit light-guide line along the lower edge of each headlamp (exterior-front.md: ~250 long, 5-8 wide); fed by LEDs at the guide end | model as a continuous emissive strip (no visible discrete LEDs) | [MEAS M] |

---

## 5. Mesh specifications

| Mesh | Cell type | Cell size / strand | Material, finish | Tag |
|---|---|---|---|---|
| Front intakes (central lower + two side intakes) | diamond (rhombic), long diagonal horizontal | diamond 17 × 9, strand ~1.5 (exterior-front.md §6.6) | black-painted metal mesh with a metallic edge sheen | [MEAS M] (exterior-front.md) |
| Bonnet vent grilles 53100 (RH) / 53110 (LH) "Grille Assy, Radiator" | same diamond mesh as the front intakes, set ~20 below the vent lip in a black frame | diamond ~17 × 9, strand ~1.5 | black; OM: "hood grilles … get hot" | [MEAS M] |
| Rear upper radiator grilles "Grille, Radiator, Lower RH/LH" 53127 / 53128 (the trapezoid openings below the tail lamps; EPC 522607A draws them as scale meshes with a cut-out for the small duct piece "Extension Sub-Assy, Rear Bumper Side" 52106 RH / 52107 LH) | large three-dimensional "scale"/diamond lattice: staggered rows of diamond cells whose strands are deep (blade-like) so the mesh reads as overlapping fish-scales | FFT of T_6825 over each grille: horizontal period 46.7 px and vertical row period 27.8 px at 0.979 mm/px (scale: haunch width 1,895 mm = 1,935 px) → cell pitch ≈ 46 mm across, rows ≈ 27 mm apart (staggered, so one diamond ≈ 46 × 55); strand face ≈ 5-6, depth ≈ 15-20 [EST] | gloss black; strands catch highlights | [MEAS M] |
| Lower rear band "Grille Sub-Assy, Radiator, Lower RH/LH" 53103 / 53104 (two halves of the full-width strip above the diffuser, cut out for the back-up/fog lamps and the exhaust surround 52108) | fine diamond (square-on-point) mesh | vertical period ~17-20 mm on T_6825 (horizontal not resolved) → model diamond ~20 × 12, strand ~2 | black | [MEAS L] |

Bonnet-vent position (contradiction resolved here): T_6827 top view measured in memory — column profile through the
vents at the vent centroid column shows two dark openings symmetric about the car centre line (body edges at image
rows 462 and 1411, centre 936.5; vent centres at rows ~765 and ~1077 → offsets 171 and 141 px at 1.98 mm/px
(half-width 474.5 px = 940 mm) → y ≈ -339 and +279, mean |y| ≈ 310); longitudinal centroid x ≈ +13 (vent span x ≈ -121
… +147; scale 4,505 mm = 2,117 px along x). So the vents are a SYMMETRIC PAIR at x ≈ 0, |y| ≈ 310 [MEAS M]. The
EPC sheet 533347C impression "one forward-left of centre, one rear-centre" (official-sources.md) is a perspective
artefact of the 3/4 drawing (the same pair appears staggered in the EPC locator 815536A, where the far vent looks
further forward); exterior-side-rear.md's x ≈ 140 is ~130 too far aft; exterior-front.md (x ~0, y ±315) is right.

---

## 6. Engine animation data (1LR-GUE)

### 6.1 What is official

| Item | Value | Source | Tag |
|---|---|---|---|
| Layout | V10, 72° bank angle, even firing (every 72° crank), common (shared) crank pins | LUK09; Motor Fan 17 Feb 2026 ("等間隔爆発とするため… Vバンク角は72度") https://motor-fan.jp/article/1395343/ | [OFF/REV] H |
| Max / red line | 9,000 rpm; idle → 9,000 in 0.6 s | SUPP p.16 (power 8,700 rpm, torque to 9,000 rpm), p.56 ("idle to 9,000 rpm in only 0.6 seconds"); LINT tech features | [OFF] H |
| Warm idle | not printed as a number. SUPP p.68 / OM-JP oil-level check: measurement is possible only "Stationary and idling" with "Engine speed: Between 900 and 1,100 rpm" (oil 95-110 °C) → warm idle ≈ 1,000 rpm | SUPP p.68; OM-JP (エンジン回転数が 900 r/min 〜 1100 r/min) | [OFF] H for the window, M for 1,000 |
| Five-cylinder idle | "To improve fuel consumption, the engine may idle at a reduced speed using five cylinders on one side of the engine while stopped or immediately before stopping when 1st gear is selected in AUTO driving mode" — meter shows "5 cylinders idling" | OM-US p.90 ("Idling with five cylinders"); OM-JP "5 気筒アイドリングについて … エンジン回転数を下げ片側 5 気筒でアイドリング" | [OFF] H; which bank: not stated |
| Cold-start limits | 4,400 rpm for ~8 min if coolant ≤ -15 °C; 5,100 rpm limit in neutral; 7,400 rpm limit during break-in | SUPP p.17; OM-US | [OFF] H |
| Variable valve timing | Dual VVT-i (intake AND exhaust, both banks): 4 cam-timing gears + 4 oil-control valves in the EPC | LUK09 ("Dual VVT-i"); EPC (official-sources.md §11.2). Motor Fan's spec table "VVT In-Ex ◯-×" (intake only) is contradicted by the EPC hardware | [OFF] H |
| VVT range | not published | — | gap |
| Exhaust bypass valve | "At 3,000 r.p.m. and below, the valve remains closed to route exhaust through multiple chambers … Above 3,000 r.p.m., the valve opens" (titanium rear silencer) | LINT tech features 01 (http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-01.html) | [OFF] H |
| Secondary intake | "dual air intake system … switching from a primary inlet port at low to medium engine speeds to dual ports at higher revs" — rpm not published | powertrain.md (LUS-KIT, dead link) | [OFF] M; rpm gap |
| Throttles | 10 butterflies in 2 throttle-body assemblies (one per bank), 2 motors | SUPP p.32-33; EPC | [OFF] H |
| Front counter gear | ratio 1.259; crank axis LOWER than the counter-gear output (input-shaft) axis; lubricated by engine oil | SUPP p.38, p.111 | [OFF] H |
| Ignition coils | 10 coil-on-plug coils 19500 in a straight row along the top centre of each head (5 + 5, each held by one bolt 91551-80630); EPC 193522A drawn with a "VEHICLE FRONT SIDE" arrow; cylinder numbers not printed | EPC 193522A | [OFF artwork] H for the layout |

### 6.2 Cylinder numbering and firing order — not published; use this convention [EST L-M]

No Toyota/Lexus or Yamaha document read in this run (owner's manuals, supplement, press book, Yamaha Technical
Review, EPC) gives the cylinder numbers or the firing order; searches in English and Japanese found none. Build from
Toyota's own V-engine convention plus the crank geometry:

- Toyota numbers V-engine cylinders front to rear alternately: No.1 = front cylinder of "bank 1"; odd numbers on
  bank 1, even numbers on bank 2. On Toyota's longitudinal Lexus V8s (UR family) bank 1 is the RIGHT bank (+Y). Use:
  RIGHT bank (+Y) = 1-3-5-7-9, LEFT bank (-Y) = 2-4-6-8-10, front to rear. [EST M, Toyota practice; unconfirmed for 1LR]
- Crank rotation: clockwise seen from the front of the engine (Toyota standard) [EST M].
- Common-pin geometry (5 throws, 72° V): the two cylinders on one pin fire consecutively, 72° apart; seen from the
  front with clockwise rotation, a pin passes the RIGHT-bank cylinder axis (36° left of vertical as seen from the
  front) before the LEFT-bank axis, so on each pin the right-bank (odd) cylinder fires first [MEAS H, geometry].
- Pin order: the throws follow an inline-5 sequence; with the standard inline-5 order 1-2-4-5-3 the cylinder firing
  order is 1-2-3-4-7-8-9-10-5-6 (the alternative 1-3-5-4-2 gives 1-2-5-6-9-10-7-8-3-4). Use 1-2-3-4-7-8-9-10-5-6
  [EST L] (same as powertrain.md §3.4).
- Firing crank angles after cyl 1 TDC-fire: 1:0, 2:72, 3:144, 4:216, 7:288, 8:360, 9:432, 10:504, 5:576, 6:648.
- Five-cylinder idle: animate one whole bank (5 cylinders, every 144°) as firing and the other bank's injectors off;
  which bank is not documented [gap] — choose the LEFT bank as the one that idles [EST L].

### 6.3 Animation table

| Quantity | Value | Basis |
|---|---|---|
| Warm idle | 1,000 rpm (oil-level window 900-1,100) | [OFF] window |
| Five-cylinder idle | lower than normal idle, number not published: use 800 rpm | [EST L] |
| Rev-up | idle → 9,000 rpm in 0.6 s (blip demo) | [OFF] |
| Red line | 9,000 rpm; variable red zone 4,400-9,000 rpm with temperature | [OFF] SUPP p.56-60 |
| VVT phasers | 4 (intake + exhaust, each bank); range not published: animate intake 0-45° CA advance, exhaust 0-30° CA retard [EST L, typical Toyota Dual VVT-i] | — |
| Exhaust bypass valve | closed ≤ 3,000 rpm, open > 3,000 rpm (vacuum actuator 17230 + vacuum tank 25729 per EPC) | [OFF] |
| Secondary intake valve | opens "at higher revs": animate at 5,000 rpm with 0.2 s travel [EST L] | — |
| Counter gear / input shaft in torque tube | shaft speed = crank ÷ 1.259 (9,000 rpm → 7,149 rpm); a single gear pair (drive gear on the crank axis, driven gear above it) turns the input shaft OPPOSITE to the crank, i.e. counter-clockwise seen from the front [EST M: single-mesh is the simplest reading of "front counter gear"; no idler appears in the T75 figure] | [OFF] ratio |
| Firing frequency (sound sync) | f = 5 × rpm / 60 (1,000 rpm → 83 Hz; 9,000 rpm → 750 Hz) | [MEAS] |

## 7. Active rear wing kinematics and manual switch

### 7.1 Schedule and timing [OFF H]

| Item | Value | Source |
|---|---|---|
| Rise | "in approximately 5 seconds" when speed exceeds 80 km/h (SPORT / NORMAL / WET) or 130 km/h (AUTO) | SUPP p.26, p.28; OM-US p.171 |
| Lower | "approximately 7 seconds" when speed drops to 40 km/h or less (all modes) | SUPP p.28; OM-US p.171 |
| Manual | only stationary with ignition ON; Up / Down rocker switch | OM-US p.171; SUPP p.80 ("to allow excess water to be removed after the vehicle is washed") |
| Auto-retract after manual raise | above 25 km/h (16 mph); it will not rise again until the trigger speed | OM-US p.172; SUPP p.80 |
| Why the asymmetry | "to minimize undesired aerodynamic changes due to frequent operation" | SUPP p.28 |

Animation profile [EST M]: rise = smooth-step over 5.0 s (ease-in-out, slight dwell at the end), lower = 7.0 s; the
blade travels on the parallelogram links (7.2), so the deployment parameter t ∈ [0,1] drives the link angle.

### 7.2 Mechanism (Toyota EPC sheet 760776A + official photo T_6830)

| Part (EPC) | What it is | Modelling notes |
|---|---|---|
| 76085 "Spoiler Sub-Assy, Rear" (lift unit) | a box-section frame bolted under the deck (2 + 2 bolts 91671-A0828, 4 bolts 91551-J0825), carrying an electric drive unit (motor + gearbox drawn as a cylindrical motor with a crank/linkage in the middle of the frame) and the two side link sets | hidden under the deck; the "Computer Assy, Spoiler Control" 89750-77010 drives it [REV-EPC H]; actuator = ELECTRIC MOTOR with mechanical linkage [OFF artwork M] (no hydraulics in the EPC) |
| links (part of 76085) | T_6830 shows at EACH side two parallel round chrome rods running from the deck slot up and rearward to the blade's underside, forming a parallelogram; one rod of each pair carries a short cylindrical sleeve/clevis (forked yoke at its upper end) — the driven link; plus a slim diagonal brace visible between the side sets | rods Ø ~14-16, polished chrome; length ~260; raised angle ~55-60° above horizontal, leaning rearward; at rest the rods fold flat (≈5-10°) into the deck slot [MEAS L from T_6830] |
| 76891 "Spoiler, Rear No.1" | the curved blade (curved in plan, following the deck) | painted body colour (EPC "GRAY" primer supply) |
| 76897 / 76898 | blade end caps (end plates) | angled end plates visible in T_6830 |
| 76791 / 76792B + 76893A / 76894 | brackets and covers where the links attach under the blade | — |
| 76892 | deck tray (the fixed "floor" under the blade) | T_6830 + ASCII: the bay revealed when the wing rises is GLOSS ("pearl") BLACK with rubber stops |

Raised height (blade lower surface above the deck) ~200-230 at the trailing edge, blade translated ~60-80 rearward
[MEAS L from T_6830, scaled by the rear "L" emblem width ~120]. exterior-side-rear.md's "two parallel polished links
per side, parallelogram" is confirmed; its "telescopic actuator or guide" collar is the driven link's clevis/sleeve
[EST M].

Nürburgring Package (inset "W (Electrical Carbon Clear and Fixed Type)" on 760776A): one-piece clear-coated carbon
wing 76891-77020 on two upright stays bolted through the deck 76892 with 2 + 2 bolts 90119-08721; no lift unit. [OFF artwork H]

### 7.3 Where the manual switch is — answer: behind the PASSENGER seat, revealed by folding the seat forward

| Evidence | Detail | Tag |
|---|---|---|
| ASCII.jp first-hand report + photo 3661265 (JDM RHD car) | "助手席シートを前に倒したところにあるスイッチは、リアのウィングを出すためのボタンです" (the switch found where the passenger seat is folded forward is the button that raises the rear wing). The photo shows a small black two-position rocker (~20 × 30) in a black trim panel just behind/outboard of the folded passenger seat back, next to the door opening (the open door's light trim at the right of the frame) | [REV] H (photo) |
| OM-US p.171 illustration (rendered in memory, coarse) | the drawing next to "Up / Down" shows the switch on a panel beside a seat-shaped contour, not on the dashboard | [OFF] M |
| OM-US pictorial index pp.12-14 (instrument panel) | lists paddles, ENGINE START, parking-brake switch, mirror switches, fuel-door and hatch openers, VSC OFF, etc. — NO rear-wing switch | [OFF] H (absence) |

Position for the LHD model [EST L-M]: on the cabin side trim / rear bulkhead corner behind the RIGHT (passenger) seat,
x ≈ +1,930, y ≈ +620, z ≈ 450, rocker face pointing inboard-forward; RHD: mirror (y ≈ -620). exterior-side-rear.md
(§14 "Up/Down switch low on the instrument panel, driver's side") holds the wrong location.

---

## 8. Suspension, closures, wipers, mirrors, seat — animation data

### 8.1 Suspension

| Item | Value | Tag |
|---|---|---|
| Wheel travel | not published (searched: Toyota press book, both manuals, supplement, forums). Use bump +55 / rebound -55 at the wheel centre front, +60 / -60 rear (chassis.md §14) | [EST L] |
| Static camber | not published (no factory alignment table found; Toyota TIS not accessible). Use front -1.0°, rear -1.5° (adjustable: EPC lists camber-adjust cams front and camber cams No.1/No.2 rear) | [EST L] value; [REV-EPC H] adjustability |
| Static toe | not published. Use front 0.05° toe-in per wheel, rear 0.15° toe-in per wheel (rear toe cams ×2 in EPC) | [EST L] |
| Springs | rates front 80 N/mm, rear 106 N/mm; FRONT coil has an INTEGER number of turns (so the coil end does not push the damper sideways) | [OFF] TPI p.35 ("フロントコイルスプリングの巻き数を整数倍") H |
| Dampers | aluminium monotube with SEPARATE reservoir (remote canister), DLC-coated rod, Nikasil-plated main bore, metal-bellows reservoir with base valve | [OFF] TPI p.35 H |
| Motion for animation | front: coil-over on the rear lower link moves with motion ratio ~0.85; rear: spring and damper on separate pick-ups (chassis.md) — drive both from the wheel-centre travel | [EST L] (chassis.md) |
| Steering | road-wheel angle = SW angle ÷ 14.3; ±423° at the wheel (2.35 turns lock to lock); Ø360 wheel | [OFF] SUPP p.45-46, p.112; TPI p.40 |

### 8.2 Wiper (EPC 852538, LexusPartsNow wiper group) — adds to exterior-front.md §10.2

| Item | Value | Tag |
|---|---|---|
| Arm | ONE arm "Arm, Front Wiper" 85221-77010 (EPC code 85211) with TWO arm-mounted washer nozzles 85381 + 85381A | [REV-EPC] H |
| Blades | blade No.2 85222-50080 with rubber 85214E (85214-30380 → 85214-06140) = the MAIN (longer) blade in the EPC drawing; blade No.1 85212-77010 with rubber 85214-77010 = the SUB (shorter) blade (LFA-specific number). OM: "main blade and sub blade" (メインブレードとサブブレード) | [OFF artwork + REV-EPC] H for two blades; which number is main M |
| Lengths | main ≈ 600 (aftermarket fitment list "600 mm"; parked blade measured ~590, exterior-front.md); sub ≈ 300-350 [EST L] (drawn at roughly half the main blade's length on 852538) | [REV M / EST L] |
| Linkage | "Motor & Link Assy" 85010-77010 = motor 85110 + link frame 85151B, single output shaft under shaft cover 85112A; fixed by 4 nuts 94151-80640 | [REV-EPC] H |
| Pivot | single pivot near the cowl centre, offset to the driver's side: LHD y ≈ -150, x ≈ +360, z ≈ 790 (exterior-front.md [MEAS L]); RHD mirrored | [MEAS L] |
| Park | blade lies along the windscreen base pointing to the PASSENGER side, tip tucked under the passenger "front pillar fin" (OM: "Do not lift up the wiper if it is in the retracted position, because the wiper blade or front pillar fin may be damaged") | [OFF] H |
| Sweep | from park to the "upper reverse position" (near vertical): ~100° [EST M]; JP OM: the wiper may reverse early if snow blocks it | [OFF] reversal; [EST] angle |
| Speeds | OFF / intermittent (adjustable interval dial) / LO / HI / mist; washer-linked wipes. Use LO 45 cycles/min, HI 65 cycles/min [EST L, typical Toyota] | — |

### 8.3 Door mirrors (EPC 87B676A; OM-US p.43)

| Item | Value | Tag |
|---|---|---|
| Fold | MANUAL only — "Push the mirror back in the direction of the vehicle's rear"; do not drive folded | [OFF] H |
| Fold mechanism | base sub-assembly 87908B (RH) / 87909B (LH) carries the fold pivot (detent) and the glass-adjust motor; housing (visor) 87911A / 87941A clips over it; glass 87931 / 87961 (heated, hydrophilic "rain clearing") | [OFF artwork] H |
| Fold angle | not published: fold rearward about a near-vertical pivot axis at the stalk top, ~65° until the housing lies along the side glass | [EST L] |
| Glass adjust | electric, up/down/left/right ±~8° [EST L] (switch on the driver's knee panel) | [OFF] switch; angle EST |

### 8.4 Seats

| Item | Value | Tag |
|---|---|---|
| Adjustment | "8way調整式パワーシート（運転席・助手席）" — 8-way POWER seats both sides (slide, height, recline, cushion-front tilt) | [OFF] JP-EQ H |
| Ranges | slide 202 mm, seat height 42 mm, cushion-front height 24 mm; recline range NOT given ("Seatback reclining angle adjustment" drawn without a number) | [OFF] SUPP p.21 H |
| Recline animation | back angle 15° … 45° from vertical, design position 25° [EST L] | — |
| Power fold-and-return | "Seatback fold and return switch": folds the seatback forward and moves the seat forward for luggage access; buzzer while moving; works with the door open; passenger seat can be returned with the door closed | [OFF] OM-US p.32-33 H |
| Fold animation | back rotates forward to ~10° past vertical while the seat slides to its front stop, ~6-8 s total [EST L] | — |
| Easy access | driver's seat moves rearward when the key is removed and forward when inserted (power easy access) | [OFF] OM-US p.33 H |
| Seat frame | CFRP frame ("racing bucket seat-inspired") | [OFF] SUPP p.20 H |

## 9. Shift time, paddles, steering-wheel diameter

| Question | Answer | Evidence | Tag |
|---|---|---|---|
| Fastest shift, STANDARD car | ≈0.15 s at shift-speed Level 7 | SUPP p.36/41 (US supplement for the standard 2011-12 LFA): "the shift speed can be adjusted in 7 stages to a minimum shift time of approximately 0.15 seconds"; table "Shift speed: Slow (approx. 1 sec.) … Fast (approx. 0.15 sec.)", Level 1 … Level 7; defaults AUTO 2 (fixed), SPORT 5, NORMAL 3, WET 1 | [OFF] H |
| The 0.20 s figure | the Oct 2009 launch texts ("an upshift can be effected in just 0.2 seconds", LUK09) predate the production supplement; treat 0.20 s as the 2009 claim, superseded by 0.15 s (Level 7) in the Dec 2010 owner documentation | [OFF] H (wording) |
| NBR | the NBR's "0.15 s" (identity.md / powertrain.md) is the same figure; whether the NBR adds anything beyond the standard Level 7 is not documented | [EST M] |
| Wrong value | identity.md and powertrain.md give the standard car 0.20 s | — | — |
| Animation | shift duration t_shift = {L1 1.00, L2 0.85, L3 0.70, L4 0.55, L5 0.40, L6 0.27, L7 0.15} s (end points official; intermediate levels linear-ish interpolation [EST L]); during a shift: torque cut, clutch open, rpm drop to the next-gear speed (upshift) or blip (downshift, SUPP p.39-40) |
| Paddle material | "forged magnesium-alloy shift paddles" | LUS-SPEC (lexus.com specs, 2013 archive): "Six-speed Automatic Sequential Gearbox (ASG) rear transaxle, with forged magnesium-alloy shift paddles" | [OFF] H |
| Paddle feel | downshift (left, "-") paddle has a "comparatively higher force pull" than the upshift (right, "+") | SUPP p.40 | [OFF] H |
| Paddle mounting | fixed to the steering COLUMN (they move with the wheel in telescopic adjustment: "the steering wheel and paddle shift switches can be moved as a whole", SUPP p.23) but do not rotate with the wheel | SUPP p.23 + the briefs' photo evidence | [OFF] M-H — official-sources.md's "paddles on the steering wheel" is SUPP's loose wording ("steering wheel-mounted paddle shift switches", p.36); the column mounting is right |
| Steering-wheel diameter | Ø360 mm, CFRP, lower part cut 28 mm (D-shape), centre of mass placed near the rotation centre | TPI p.40: "Φ360の小径ステアリングホイールとし…ステアリング下部を28mmカットした異型ステアリング" | [OFF] H — chassis.md correct; interior-cockpit.md's "not published, 360 ±15 [EST]" is superseded |

---

## 10. Badging and plaques

### 10.1 Exterior emblems (Toyota EPC sheet 752378A) [OFF artwork H]

| # | EPC | Emblem | Location | Notes |
|---|---|---|---|---|
| ① | 75301A (+ bracket 75311A, screw 64189H) | Lexus "L" in ellipse, front | nose, centre of the front bumper top between the headlamps | chrome L on black ellipse field |
| ② | 75361A (+ base/pad 75896E, 2 clips 90467-06169) | "F" emblem, ×2 | front fender side, behind the front wheel arch, ~mid-height | ASCII: "Fのエンブレムは、なんと、チタンで削り出し" — the F badge is MACHINED FROM TITANIUM [REV M]; model brushed titanium #9EA1A5 with polished edge |
| ③ | 75471D | "LFA" letters (outline-style capitals) | rear panel, RIGHT of the licence-plate recess (seen from behind), at the height of the plate's lower half (T_6825: right of the plate, ~x +3,540, y ≈ +330, z ≈ 560) [MEAS M] | chrome; ASCII: fitting the LFA badge was a no-cost choice (badge delete possible) |
| ④ | 75741E (+ base 52198D, screw 58426M) | Lexus "L" in ellipse, rear | rear panel centre, above the plate recess, below the HMSL | chrome on black field (T_6830) |

### 10.2 Engine plate — answer: "Handbuilt by Lexus LFA Works" plate on the engine top cover

| Evidence | Detail | Tag |
|---|---|---|
| ASCII photo 3661270 (engine section) | a near-square satin champagne/silver aluminium plate with radiused corners (~1.15:1, W:H), set in a shallow recess in a textured matt-black engine cover; embossed "F" logo in the upper half; three lines of black text centred below: "Handbuilt / by / Lexus LFA Works" | [REV] H (photo) |
| YMTR (Yamaha Motor Technical Review 47, §4-2-1, fig. 9 "アルミ製ネームプレート") | each assembly expert fits an ALUMINIUM NAME PLATE to the finished engine as proof of having built it | [OFF] H |
| LUK09 | "Each V10 engine will be assembled by a single engineer, and will bear his signature" | [OFF] H |
| Size | plate ~100 × 85 (estimated from the cover ribbing) | [EST L] |
| Position | on the top (surge-tank / intake) cover at the centre of the engine, plate face horizontal, readable from the front of the car [EST M] | — |

Resolution: model one plate — satin champagne-silver anodised aluminium, F logo + "Handbuilt by Lexus LFA Works" in
black. The builder's name/signature plate described in YMTR/LUK09 is a separate small aluminium plate whose
location is not documented; identity.md's "metallic signature label on the LEFT cylinder head" is unconfirmed [L].
interior-cabin.md's "silver on black" is inverted (black text on a silver plate); TTAC's "red on black" is not
supported by the photo. powertrain.md's "champagne-gold LFA-logo plate" is the same plate but the logo is the F,
not "LFA".

### 10.3 Interior build-number plaque

| Item | Value | Tag |
|---|---|---|
| Existence | "each machine received an individually numbered plaque indicating the car's order in the production run" (RM Sotheby's fl13 lot) | [REV] H |
| Location | "a plaque riveted to the rear bulkhead" (Bring a Trailer car #063, reported by Motorious: https://www.motorious.com/articles/handpicked/3-100-mile-2012-lexus-lfa/); "a plaque between the seats" (dealer listing, interior-cabin.md) — the same place: the rear bulkhead face between the seat backs | [REV] M-H |
| Text | "LFA 063" — i.e. "LFA" + the three-digit, zero-padded build number (same source: "denoting it as 'LFA 063'"). The "No. xxx" / "xxx of 500" wording in identity.md is journalists' paraphrase | [REV] M (text quoted, not seen in a photo) |
| Model | small brushed-aluminium plate ~90 × 22, 2 rivets, engraved/black-filled "LFA 063"-style text, on the bulkhead between the seat backs at x ≈ 1,870, y 0, z ≈ 520 (interior-cabin.md position kept) | [EST L] for size/position |

---

## 11. Paint

### 11.1 Toyota paint codes — cross-check of the registry list against the EPC

The EPC mirror-housing rows (87911-79015 RH / 87941-79015 LH, read on LexusPartsNow) list, for each housing
supply variant, the BODY PAINT CODES it serves; the variant word is the PRIMER shade the part is supplied in:

| EPC variant | Primer | Paint codes served |
|---|---|---|
| -A2 | WHITE | 077, 079, 5B0, 9J6, 9J7, 9J8, 9K1, 9K5 |
| -B2 | DK.GRAY | 3P0, 9J5, 9J9, 9K0, 9K1, 9K6 |
| -B3 | LIGHT GRAY | 1F2, 4V2, 9H7, 9H9, 9J4 |
| -B4 | BLACK | 1G0, 212, 3S4, 8V8, 9H8, 9J0, 9J1, 9J2, 9J3, 9K2, 9K3, 9K4 |

That is exactly 30 distinct codes (9K1 appears under two primers) = the 30 body colours. The LFA-Registry (REG)
names 24 of them as built; the EPC adds 212 and five codes with no registry name (9J6, 9J8, 9J9, 9K0, 9K2), which
match the five colours REG never records (Ivory White, Aqua, Lavender, Lime Green, Moss Green — apparently never or
almost never ordered). The US option sheet (LE-PRICE) confirms the structure: "10 Basic Colors", "12 Solid Colors"
(no cost), "7 Metallic Colors" ($3,000), "1 Matte Color" ($20,000) — and the codes fall into the same blocks:
7 special metallics = 9H7…9J3 consecutively; 12 special solids = 9J4…9K3 except 9K4, plus 9K5, 9K6; matte = 9K4.

| # | Name (CFG, Lexus configurator) | Other official name | Code | Source of code | Group | CFG swatch | CFG render type | Built (REG) |
|---|---|---|---|---|---|---|---|---|
| 1 | WHITEST WHITE | — | 079 | REG + EPC | standard | #FFFFFF | solid2 | yes (commonest) |
| 2 | PEARL WHITE | — | 077 | REG + EPC | standard | #F9FAFD | solid2 | yes |
| 3 | METALLIC SILVER | — | 1F2 | REG + EPC | standard | #E1E5EC | metalic_light | yes |
| 4 | PEARL GRAY | Pearl Grey (UK) | 1G0 | REG + EPC | standard | #606164 | solid2 | yes |
| 5 | PEARL BROWN | — | 4V2 | REG + EPC | standard | #90694B | metalic_dark | yes |
| 6 | PEARL BLUE | — | 8V8 | REG + EPC | standard | #262980 | metalic_dark | yes |
| 7 | PEARL YELLOW | — | 5B0 | REG + EPC | standard | #FFF10B | solid2 | yes |
| 8 | RED | — | 3P0 | REG + EPC | standard | #B91432 | solid | yes |
| 9 | PEARL RED | — | 3S4 | REG + EPC | standard | #A00039 | solid2 | yes |
| 10 | BLACK | — | 212 | EPC (black-primer list) | standard | #000000 | solid2 | yes (e.g. car #009, Lexus Enthusiast) |
| 11 | IVORY WHITE | — | 9J6 or 9J8 | EPC, by elimination [EST L] | special solid | #F3EACB | solid2 | not in REG |
| 12 | MIST GREEN | "Mint Green" (2012 brochure per exterior-side-rear.md; REG) | 9K1 | REG + EPC | special solid | #E3F1D7 | solid2 | yes |
| 13 | AQUA | — | 9J9 or 9K0 | EPC, by elimination [EST L] | special solid | #CDDED7 | solid2 | not in REG |
| 14 | LAVENDER | — | 9J9 or 9K0 | EPC, by elimination [EST L] | special solid | #D6D8EC | solid2 | not in REG |
| 15 | SKY BLUE | — | 9J5 | REG + EPC | special solid | #4FB7BD | solid2 | yes |
| 16 | LIME GREEN | — | 9J6 or 9J8 | EPC, by elimination [EST L] | special solid | #E5F16C | solid | not in REG |
| 17 | FRESH GREEN | — | 9J7 | REG + EPC | special solid | #67CD37 | solid | yes |
| 18 | ORANGE | — | 9K5 | REG + EPC | special solid | #E19638 | solid2 | yes |
| 19 | PASSIONATE PINK | — | 9J4 | REG + EPC | special solid | #CC4A8D | solid | yes |
| 20 | SUNSET ORANGE | — | 9K6 | REG + EPC | special solid | #BF4F27 | solid | yes |
| 21 | SLATE BLUE | — | 9K3 | REG + EPC | special solid | #4A6879 | solid2 | yes |
| 22 | STEEL BLUE | — | 9J3 | REG + EPC | special metallic | #485868 | metalic_dark | yes |
| 23 | MOSS GREEN | — | 9K2 | EPC; the only unassigned BLACK-primer code, fits the only dark unassigned colour [EST M] | special solid | #4F5E50 | solid2 | not in REG |
| 24 | CRYSTAL GOLD | — | 9H7 | REG + EPC | special metallic | #E3D8A5 | metalic_light | yes |
| 25 | BROWN STONE | — | 9J1 | REG + EPC | special metallic | #928587 | metalic_dark | yes |
| 26 | STEEL GRAY | Steel Grey | 9H9 | REG + EPC | special metallic | #C5C4D0 | metalic_light | yes |
| 27 | LAPIS LAZULI | — | 9H8 | REG + EPC | special metallic | #383745 | metalic_dark | yes |
| 28 | BLACK AMETHYST | — | 9J0 | REG + EPC | special metallic | #696075 | metalic_dark | yes |
| 29 | STARLIGHT BLACK | — | 9J2 | REG + EPC | special metallic | #535455 | metalic_dark | yes |
| 30 | MATTE BLACK | — | 9K4 | REG + EPC | special matte | #000000 | matt | yes |

Primer logic for the open five [EST]: Ivory White and Lime Green are light colours of the kind supplied on WHITE
primer (as Fresh Green 9J7, Orange 9K5, Pearl Yellow 5B0) → 9J6 / 9J8; Aqua and Lavender are pastels like Mint Green
9K1 (listed on DK.GRAY) → 9J9 / 9K0; the order within each pair is unknown. identity.md's statement that Toyota
paint codes are "not in any official source found" is superseded: 30 codes come from Toyota's own parts catalogue
(EPC) and 24 names-to-codes from REG.

### 11.2 "Mist Green" or "Mint Green"

Both are official at different times: the Lexus configurator data file (CFG, 2011) names the colour "MIST GREEN";
the 2012 LFA brochure (exterior-side-rear.md S17, image 14) and the registry use "Mint Green"; code 9K1 either way.
Use "Mint Green (configurator: Mist Green), 9K1". identity.md (Mist only, Mint "rejected as CarsGuide wording") and
exterior-side-rear.md (Mint only) are each half right.

### 11.3 Render values

Base colour = the configurator swatch (CFG `swatchHex`, Toyota's own on-screen colour) [OFF M as a colour
reference]; the material model per CFG render type [EST M]:

| CFG type | Three.js MeshPhysicalMaterial |
|---|---|
| solid / solid2 | metalness 0, roughness 0.30, clearcoat 1.0, clearcoatRoughness 0.03; "solid2" (pearl/pastel) add sheen 0.15 in the base hue |
| metalic_light / metalic_dark | metalness 0.55 (light) / 0.45 (dark), roughness 0.32, clearcoat 1.0, clearcoatRoughness 0.03; flake normal-noise 0.08 at ~0.1 mm scale |
| matt (Matte Black 9K4) | metalness 0, roughness 0.62, NO clearcoat (SUPP p.81: black base + clear resin containing silica particles; no wax) |

Whitest White (079), the commonest colour: sRGB #F4F5F3 (CFG swatch #FFFFFF is a UI swatch; a real solid white
renders a hair below 1.0 so the clear coat highlight still reads) → linear (0.905, 0.913, 0.896); metalness 0;
roughness 0.30; clearcoat 1.0 / 0.03; no pearl (solid). Pearl White (077) by contrast: #F7F6EE with sheen 0.25
(tint #FFF4DC) for the pearl glow. [EST M]

---

## Resolved contradictions

| Contradiction | Correct value | Evidence | File(s) holding the wrong value |
|---|---|---|---|
| Spoke form: "5 Y-shaped pairs" vs "5 twin-spoke pairs, nearly parallel, opening ~11°" | twin spokes per pair, separate from the hub pad to the rim, opening ~12° toward the rim; pair slot closes with a radius at r ≈ 92; no common stem | TPI p.36 face photo (re-rendered), EPC 413409A, TPC-2015-007 | identity.md (wording "Y-shaped") |
| Wheel finishes (three lists) | Painted (silver) / IS F Finish (Dark Graphite) / Polished; EPC words SILVER / BLACK / "#" (unpainted); "Dark Premium Metallic" = the dark finish | LE-PRICE; EPC; TPC | official-sources.md ("third unnamed code" = Polished) — names only incomplete, nothing wrong elsewhere |
| Centre cap | black round cap Ø ≈ 62-63.5, chrome L-in-ellipse; 42603-53110 | EPC 413409A artwork; HCH; TPC-2015-007 | chassis.md part list ("design not documented") |
| Wheel fixing | 5 bolts per wheel, no studs | EPC 413409A (bolt 42601B), official-sources.md (90942-02084 ×20), Edmunds | identity.md ("5 lug nuts" / "5 studs") |
| Standard tyre | standard coupe: Potenza S001; NBR: Potenza RE070 ("the standard tires for the vehicle" = the NBR car's road tyres) | ERJ / TyrePress Jan 2011; Toyota 497922; Lexus España (chassis.md) | identity.md (RE070 for the standard car); official-sources.md (reading of 497922) |
| Caliper colour names | Black, Red, Blue (#56DDFF), Yellow, Gold (#FFBB56), Silver (#FFFFFF) | LE-PRICE + EPC + CFG | identity.md ("light blue", "ORANGE", "white/silver") |
| Brake pistons and holes | front 28/32/38, rear 28/30 per side; drilled holes Ø5 | SUPP p.52-53 | chassis.md §8.3 estimates (30/34/38, 34/38, Ø6-8) |
| Parking-brake actuation | separate parking calipers worked by cables from a central electric actuator 46300-77010 (EPC group "Parking Brake & Cable", 2 sheets); switch-operated EPB | SUPP p.52; EPC | chassis.md ("not documented") |
| Bonnet vents | symmetric pair, centroids x ≈ 0, |y| ≈ 310 (measured -339 / +279) | T_6827 top view measured in memory | exterior-side-rear.md (x ≈ 140); official-sources.md ("one forward-left, one rear-centre" = perspective artefact) |
| Rear-corner openings | large trapezoid scale meshes = radiator outlet grilles 53127 / 53128 (SUPP p.79 "bezels in the radiator grilles" get hot; the radiators sit behind them); the small black-framed trapezoid inside each = a separate slatted duct piece "Extension Sub-Assy, Rear Bumper Side" 52106 RH / 52107 LH set into a cut-out of the grille — an air outlet, consistent with the exhaust-cooling vents reported by Autoblog (exterior-side-rear.md), NOT a lamp or reflector; the fine lower band = 53103 / 53104; the rear fog lamp (EU/JP) replaces the back-up lamp assembly in the lower housings (81480A/81490C), each lower lamp framed by "Cover, Fog Lamp" 81481/81482 | EPC 522607A artwork + LexusPartsNow rear-bumper group names | powertrain.md ("small rectangular reflector"); exterior-side-rear.md ("fog lamp cannot be excluded" — it can) and official-sources.md (53103/53104 called the lower outlet meshes of the corners — they are the lower band) |
| Engine plate | one satin silver/champagne aluminium plate on the engine top cover: F logo + "Handbuilt by Lexus LFA Works" in black; plus (undocumented location) the assembler's aluminium name plate | ASCII photo 3661270; YMTR fig. 9; LUK09 | identity.md (signature label on the left head — unconfirmed); interior-cabin.md ("silver on black" inverted; TTAC "red on black" not supported); powertrain.md ("LFA-logo" — it is the F logo) |
| Build-number plaque | riveted to the rear bulkhead between the seats; text "LFA 063" format ("LFA" + 3-digit build number) | Motorious on BaT car #063; RM Sotheby's; dealer listing | identity.md ("No. xxx" / "xxx of 500"; "centre tunnel or rear bulkhead") — interior-cabin.md's "LFA ###" is right |
| Fastest shift (standard car) | ≈0.15 s at Level 7 (7 levels, ≈1 s at Level 1) | SUPP p.36, p.41 | identity.md, powertrain.md (0.20 s = 2009 launch claim) |
| Paddles | forged magnesium alloy; mounted on the column, move with the wheel's telescopic adjustment, do not rotate with the wheel | LUS-SPEC; SUPP p.23, p.40 | interior-cockpit.md ("aluminium alloy, magnesium not confirmed"); official-sources.md ("paddles on the steering wheel", loose SUPP wording) |
| Steering-wheel diameter | Ø360, 28 mm flat cut at the bottom | TPI p.40 "Φ360の小径ステアリングホイール" | interior-cockpit.md ("not published, 360 ±15 [EST]") |
| Active-wing manual switch | behind the PASSENGER seat, reached by folding the passenger seat forward | ASCII photo 3661265 + text; OM-US p.171 drawing; absent from the instrument-panel pictorial index | exterior-side-rear.md ("low on the instrument panel, driver's side") |
| Wing retract speed | lowers in ≈7 s at ≤ 40 km/h (all modes); manual-raised wing retracts above 25 km/h | SUPP p.26-28; OM-US p.171-172 | identity.md ("LFA retract speed not found") |
| Paint codes / Mint vs Mist | 30 codes from the EPC, 24 named by REG; 9K1 = Mint Green = configurator "Mist Green" | EPC mirror rows; REG; CFG | identity.md ("codes not in any official source"); naming split between identity.md and exterior-side-rear.md |
| Seat recline/fold | 8-way power seats with power seatback fold-and-return; recline range unpublished | JP-EQ; OM-US p.32-33 | none wrong; interior-cockpit.md "recline not stated" stands |

Contradictions in the task list that do not touch this assignment (windscreen/cowl/roof/arch geometry, H-point,
torque tube, transaxle, fuel tank, battery, oil capacity, radiators, crash structure, oil coolers, front-fender
vents, exhaust tips, cross bar, throttle wording beyond 6.1, NBR canards/ride height/US count/power, production end
date, CoM height, weight distribution, clearance, approach/departure angles, sister-model contamination of
powertrain.md §1.2) were not re-researched here.

---

## Part list

Only parts not already registered in the other briefs, or corrections to their entries.

| id | name | category | zone | visible | description | key facts |
|---|---|---|---|---|---|---|
| wheel-centre-cap | Wheel centre cap (×4) | wheels | chassis | yes | Black hub cap carrying the chrome Lexus L that closes the centre bore of each wheel. | 42603-53110; Ø ≈ 62-63.5; black + chrome L-in-ellipse |
| wheel-bolts | Wheel bolts (×20) | wheels | chassis | yes | Flanged hex bolts that clamp each wheel to its hub; the LFA uses bolts, not studs and nuts. | 5 per wheel; PCD 114.3; dull zinc heads |
| tpms-valve | TPMS sensor and valve (×4) | wheels | chassis | yes (valve) | Tyre-pressure sensor inside each wheel, mounted on the inflation valve. | 42607 + valve cap 42611U; kit 04423 |
| wheel-type-b | Nürburgring Package wheel "TYPE B" (×4) | wheels | chassis | yes (NBR only) | Black forged mesh-type wheel fitted only to the Nürburgring Package. | 4261A-77050/-77060; 10 Y-spokes forming a ring of cells; EPC "aluminum" |
| tyre-s001 | Bridgestone Potenza S001 tyres (×4) | tyres | chassis | yes | Asymmetric-tread OE tyres developed for the standard LFA; replaces "RE070" in identity.md. | 265/35ZR20 95Y F (Ø 694), 305/30ZR20 99Y R (Ø 691) |
| tyre-re070-nbr | Bridgestone Potenza RE070 tyres (NBR) | tyres | chassis | yes (NBR only) | High-grip tyres fitted as standard to the Nürburgring Package. | same sizes; 13.6 / 16.8 kg |
| caliper-pistons | Caliper pistons (front 12, rear 8) | brakes | chassis | no | Insulated aluminium pistons of differing size that press the pads, smallest at the leading edge. | front 28/32/38, rear 28/30 per side; cooling holes |
| disc-hat-bobbins | Disc floating connectors (~12 per disc) | brakes | chassis | yes | Bright steel bobbins joining each CCM friction ring to its black aluminium hat so the ring can expand. | count [EST]; hat black |
| parking-brake-actuator | Parking-brake actuator and cables | brakes | underbody | no | Electric actuator that pulls cables to the separate rear parking-brake calipers when the EPB switch is used. | 46300-77010; cable EPB |
| pad-wear-sensors | Pad wear sensors | brakes | chassis | partly | Wires in the pads that warn when the front pads are worn. | kit 04465 (front) |
| side-turn-lamps | Side turn signal / side marker lamps (×2) | lighting | exterior | yes | Slim amber lamps on the bumper sides ahead of the front wheels (US side markers, JP/EU side repeaters). | 81730/81740; W5W (JP) / 194 3.8 W (US); 2 screws |
| backup-lamps | Back-up lamps (×2) | lighting | exterior | yes | Separate clear reversing lamps low in the rear bumper band either side of the exhaust. | 81670/81680; 21 W single-end; 4 screws; fog-lamp markets use 81480A/81490C in the same housings |
| rear-fog-lamp | Rear fog lamp (EU/JP) | lighting | exterior | yes | High-intensity red rear lamp that takes the place of a back-up lamp assembly in the lower rear housing on fog-lamp markets. | 81480A RH / 81490C LH; P21W 21 W (JP); same housing shape as 81670/81680 |
| lower-lamp-bezels | Lower rear lamp bezels "Cover, Fog Lamp" (×2) | lighting | exterior | yes | Black frames around the two lower rear lamps in the bumper band. | 81481 RH / 81482 LH (fitted on US cars too) |
| rear-side-ducts | Rear bumper side ducts (×2) | cooling | exterior | yes | Small slatted trapezoid outlets set into the rear radiator grilles, venting underbody/exhaust-cooling air. | 52106 RH / 52107 LH; ~90 × 95 (exterior-side-rear.md) |
| hmsl | High-mounted stop lamp | lighting | exterior | yes | LED brake-light strip in the deck face below the wing trailing edge. | 81570-77010; ~510 long; ~36 LEDs [EST] |
| wing-lift-unit | Active wing lift unit | aero | exterior | no | Box frame under the deck with the electric drive that raises and lowers the wing through two link pairs. | 76085; electric motor + linkage; ECU 89750-77010 |
| wing-links | Wing links (2 pairs) — correction | aero | exterior | yes (raised) | Polished parallel rods, one pair per side; one rod of each pair is the driven link with a clevis. | ~55-60° up, ~260 long, Ø 14-16 [MEAS L] |
| wing-switch | Rear-wing manual switch | controls | interior | yes (seat folded) | Up/Down rocker that raises the wing when parked, hidden behind the passenger seat. | correction to exterior-side-rear.md position |
| wiper-sub-blade | Wiper sub blade | wipers | exterior | yes | Short second blade on the single wiper arm that clears the area the main blade misses. | 85212-77010 (No.1); ~300-350 [EST] |
| wiper-nozzles | Arm-mounted washer nozzles (×2) | wipers | exterior | yes | Two small jets on the wiper arm that spray the screen ahead of the blades. | 85381, 85381A |
| mirror-fold-base | Door-mirror base with fold pivot (×2) | mirrors | exterior | partly | Base unit holding the manual fold detent and the glass motor. | 87908B / 87909B; manual fold ~65° [EST] |
| f-badge-titanium | "F" fender emblems (×2) — material correction | badges | exterior | yes | F-sport emblem on each front fender, machined from titanium. | 75361A; brushed titanium [REV M] |
| lfa-rear-badge | "LFA" rear letters | badges | exterior | yes | Chrome "LFA" lettering right of the licence-plate recess (could be deleted at order). | 75471D; at ~y +330, z ≈ 560 |
| engine-plate | "Handbuilt by Lexus LFA Works" plate | engine | engine-bay | yes | Satin aluminium plate on the engine top cover marking the hand-built engine. | F logo + 3 lines of black text; ~100 × 85 [EST] |
| engine-builder-plate | Engine assembler name plate | engine | engine-bay | unknown | Aluminium plate with the name of the Yamaha expert who built the engine. | YMTR fig. 9; location not documented |
| exhaust-bypass-valve | Exhaust bypass valve and vacuum actuator | exhaust | underbody | no | Flap in the titanium silencer that opens above 3,000 rpm to a single, louder path. | actuator 17230, vacuum tank 25729 |

## Reference images

| URL | Shows | View | Resolution | Measurement use |
|---|---|---|---|---|
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6825.jpg | white US-spec car, tail lamps and lower lamps lit; rear meshes; LFA badge; exhaust surround | rear, near-orthographic, studio | 3000 × 2400 | YES: rear mesh pitch (0.979 mm/px at the haunch), lamp layout, badge position |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6830.jpg | active wing raised, link pairs, deck bay, HMSL lit, tail-lamp LEDs, rear L emblem | rear 3/4 close-up | 3000 × 2400 | wing links, HMSL, LED pattern (shape, L) |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6827-scaled.jpg | top view | plan | 2560 × 2048 (x ≈ 2.128 mm/px; y ≈ 1.98 mm/px at the front fenders) | YES: bonnet vents (x ≈ 0, |y| ≈ 310) |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2015/05/Lexus-LFA-TPC-2015-007-scaled.jpg | front wheel, centre cap, wheel bolts, red caliper, CCM disc texture, black hat with bobbins | close 3/4 | 2560 × 1703 | shapes/finishes only |
| https://web.archive.org/web/20100705010039/http://www2.toyota.co.jp:80/jp/tech/new_cars/lexus/lfa/pdf/p31_p48.pdf (sheet 3, p.36) | BBS wheel face and back, isolated | exactly face-on | vector PDF with photo | YES: spoke geometry |
| https://epc.partsbooster.com/schemas/toyota/b27eb0e5e72ae979958fb1b5cd5f654d.png | EPC 413409A: TYPE A and TYPE B wheels, centre cap, bolt, TPMS | line drawing | 1592 × 1099 | topology |
| https://epc.partsbooster.com/schemas/toyota/e9b47eaf4a07d5399bfb473c51a15490.png | EPC 760776A: active wing parts + lift unit 76085; NBR fixed wing inset | line drawing | 1592 × 1099 | part break-up |
| https://epc.partsbooster.com/schemas/toyota/ae29e1868088b96dba25d9e984a15651.png | EPC 752378A: front L, F badges, LFA letters, rear L — with locator views | line drawing | 760 × 1112 | badge positions |
| https://epc.partsbooster.com/schemas/toyota/6edeaadc2f4cac5768abffc72602a79d.png | EPC 815536A: side turn signal lamps on the bumper sides | line drawing | 1592 × 1099 | lamp shape/position |
| https://epc.partsbooster.com/schemas/toyota/ae7a326ea7be202289131d10412f8092.png | EPC 815544: back-up lamps low in the rear bumper | line drawing | 760 × 1112 | lamp shape/position |
| https://epc.partsbooster.com/schemas/toyota/fec3a0fa9a314ab88ba5a5076f4c643e.png | EPC 815532: rear combination lamp with its two bulbs | line drawing | 760 × 1112 | lamp internals |
| https://epc.partsbooster.com/schemas/toyota/7b160adf0c29ff0c9004143c77fe0774.png | EPC 852538: single arm, main + sub blades, arm nozzles, motor and link | line drawing | 760 × 1112 | wiper parts |
| https://epc.partsbooster.com/schemas/toyota/cee9fe00becdec7aa010585709d97e5a.png | EPC 477370A: front 6-piston caliper, 3 seal sizes, pads, pins, bridge bolt | line drawing | 1592 × 1099 | caliper details |
| https://epc.partsbooster.com/schemas/toyota/efb3aa5960426d40176b6debec63ee0b.png | EPC 87B676A: mirror glass, housing, base with fold pivot; interior mirror | line drawing | 760 × 1112 | mirror break-up |
| https://epc.partsbooster.com/schemas/toyota/f2492097f85186a5e40ede9002631973.png | EPC 522607A: rear bumper — upper grilles 53127/53128 with cut-outs, side ducts 52106/52107, lower band meshes 53103/53104, lamp bezels 81481/81482, exhaust surround 52108, fog/back-up lamp variants | line drawing | 1592 × 1099 | rear-end part break-up |
| https://ascii.jp/img/2023/12/23/3661270/l/4ebba095d7d6311a.jpg | "Handbuilt by Lexus LFA Works" engine plate | close-up | ~600 px | plate design/text |
| https://ascii.jp/img/2023/12/23/3661265/l/5c4f7aefb8436aed.jpg | rear-wing switch behind the folded passenger seat (RHD) | interior close-up | ~600 px | switch location |

## Gaps and estimates

Not found (searched official, press, owner's manuals, EPC, Japanese and English web):
- 1LR-GUE cylinder numbering and firing order (6.2 uses Toyota's V-engine convention + crank geometry, [EST L]);
  which bank runs in five-cylinder idle; VVT phaser ranges; secondary-intake switching rpm; idle as a number (only the
  900-1,100 rpm oil-check window).
- Counter-gear rotation sense: single gear pair assumed (output opposite to crank) [EST M].
- Disc drill-hole count/pattern, vane count, number of floating connectors: estimates only (3.2).
- LED counts of tail lamps and HMSL: estimates from official photos ([MEAS L]); the in-memory blob count was spoiled
  by glare; a dedicated lit close-up would settle it.
- Static camber/toe, wheel travel: not published; values are generic [EST L].
- Wiper sweep angle and exact blade lengths (main ~600 from an aftermarket list; sub estimated); wiper speeds.
- Mirror fold angle and glass adjustment range; seat recline range.
- Build-number plaque: text format "LFA 063" is quoted by one auction write-up but not seen in a photo; plate size and
  font estimated; location of the assembler's name plate on the engine not documented.
- Toyota codes for Ivory White, Aqua, Lavender, Lime Green within the pairs 9J6/9J8 and 9J9/9K0 [EST L]; Moss Green =
  9K2 [EST M].
- Caliper "LEXUS" lettering colour.
- Wing link lengths/angles and raised height ([MEAS L] from one 3/4 photo; no orthographic view of the raised wing).
- S001/RE070 exact tread geometry and sidewall layout ([EST M/L] from the Bridgestone launch description and typical
  layouts).
Estimates used: all [EST] rows above, each with its basis; render values in 1.2, 3.3 and 11.3 are modelling choices
anchored on official swatches/descriptions.
