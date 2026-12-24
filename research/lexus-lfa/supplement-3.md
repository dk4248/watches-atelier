# LEXUS LFA (LFA10, 2010-2012) - SUPPLEMENT 3: HIDDEN SYSTEMS LAYOUT (cooling, underbody, exhaust, HVAC, electrical, engine-bay furniture, bracing, crash structure)

Status: complete (research pass 2026-10-25). Synthesis into SPEC data is left for the build phase.

## Conventions

- Units mm, kg, degrees. Vehicle frame: origin on the ground under the FRONT axle centreline on the centre plane;
  +X rearward (rear axle x = +2605), +Y to the driver's RIGHT, +Z up; kerb ride height. Nose x ~ -940, tail x ~ +3565.
- Left-hand-drive (US/EU) car described; RHD differences noted where found.
- Tags: [OFF] manufacturer (owner's manual, supplement, press text, Toyota press book), [REV] review / forum / auction /
  reseller, [REV-EPC] Toyota's own parts-catalogue data (part names, LH/RH, quantities, option codes, drawings) as
  republished by LexusPartsNow (LPN, US sub-model LFA10L-FCRAFA) and the epc.partsbooster.com drawing server; the
  data are Toyota's, the host is a reseller. [MEAS] measured from an image or derived (arithmetic shown), [EST]
  engineering estimate (basis stated). Confidence H / M / L.
- Toyota EPC drawings are isometric sketches, not to scale. "VEHICLE FRONT SIDE" arrows point lower-left; in these
  sketches the car's RIGHT side is drawn toward the upper-left and its LEFT side toward the lower-right (checked on
  sheet 164377A, where the RH radiator 53210 / grille 53112 is "6 of 7" upper-left and the LH 53220 / 53113 is "7 of 7"
  lower-right). EPC "Part Name Codes" (PNC, e.g. 51441C) are the callouts on the drawings; LPN maps each PNC to the
  part number (e.g. PNC 51441C = 51453-77010). Both are quoted where they differ.
- Weights quoted from LPN are its "Item Weight" (probably shipping weight, including packing): treat as upper bounds.
- This file builds on identity.md, exterior-front.md, exterior-side-rear.md, chassis.md, powertrain.md and
  official-sources.md (whose section 11.3 indexes all 169 EPC sheets). It repeats their content only where it
  corrects it or needs it for a position.

## Sources

Primary (manufacturer):
- [OFF] OM77021U "LFA" Owner's Manual Supplement (USA, 2010-12): p.53 brake ducts/under covers; p.56 oil coolers and
  rear radiators; p.79 hot "hood grilles", "bezels in the radiator grilles", electric cooling-fan motors behind the
  radiator grilles (illustration S201-09 / S201-10L); p.93 engine-room fuse box "D/C CUT" fuse; p.97-99 battery
  under a cover in the luggage area, lever-type negative terminal; p.110 oil 13.5 L single / 14.5 L twin oil cooler,
  coolant 25.5 L; p.112 battery S75D31R 12 V 56 Ah (5 HR), alternator 2,640 W, starter 1.7 kW.
  https://assets.sia.toyota.com/publications/en/om-s/OM77021U/pdf/11LFA_OM77021U_101207.pdf
- [OFF] OM77029U "LFA Nürburgring Package" supplement (USA, Jan 2012): p.34-35 seven scavenge pumps, only crankcase oil
  goes through the air-cooled oil cooler, oil tank "vertically long shape and specially designed baffle plate",
  cyclone separation; p.36 minimum ground clearance lowered; p.48 minimum ground clearance 100 mm; p.50 same
  single/twin oil-cooler capacities as the standard car.
  https://assets.sia.toyota.com/publications/en/om-s/OM77029U/pdf/LFA_OM77029U.pdf
- [OFF] Japanese Owner's Manual M77001J (Dec 2010): p.7 rear pictorial index (rear fog lamp in the lower band, car's
  right); p.222 "ボンネットやラジエーターグリルの排熱孔・排気管" (heat-exhaust holes in the bonnet and radiator grilles get
  hot); p.238 engine-compartment map (oil filler cap, oil level gauge, coolant reserve tank, brake fluid reservoir,
  fuse box); p.239-243 close-ups; p.245 washer fluid filled through the FUEL-FILLER door; p.246 "バッテリーはラゲージ
  ルーム内左側" (battery on the left of the luggage room); p.260-262 four fuse boxes (engine room, driver footwell,
  passenger footwell, luggage room) and the engine-room box layout. https://manual.lexus.jp/pdf/lfa/LFA_OM_JP_M77001J_1_1012.pdf
- [OFF] Lexus International "LFA Technology Features" 1 and 2 (archived 2013): twin sub-mufflers after the catalysts,
  titanium silencer behind the gearbox, valve shut <= 3,000 rpm; three sound channels; heat tunnel "out the rear of the
  vehicle via twin heat ports below the tail lamps"; radiators pull air "from the large inlets mounted above the rear
  wheels"; low-mounted centrifugal water pump; "large light-weight aluminum plumbing"; V-bank liquid oil cooler; front
  brake air "from ducts located in the front bumper as well as in the under covers".
  http://web.archive.org/web/2013/http://www.lexus-int.com:80/models/LFA/tech-features-01.html ; ...-02.html
- [OFF] Toyota "Press Information 2009 LEXUS LFA", Handling chapter pp.31-48 (TPI-Handling): p.45 under braces; p.46
  "パフォーマンスロッド・デルタブレース ... 上下左右のメンバーを結合 ... パフォーマンスロッドはCFRP、デルタブレースはアルミ素材の押出し材";
  p.48 full-flat underbody and rear diffuser; rear-radiator airflow tuned by intake openings, ducts, rear grille shape,
  A-pillar and mirror shapes. https://web.archive.org/web/20100705010039/http://www2.toyota.co.jp:80/jp/tech/new_cars/lexus/lfa/pdf/p31_p48.pdf
  (text read with pdftotext; the figures could not be viewed in this session - see Gaps)
- [OFF] Lexus UK launch release 21 Oct 2009, full text reproduced by Lexus Enthusiast: "Crash boxes are fitted front and
  rear ... That at the front is made of CFRP; that at the rear from extruded aluminium."
  https://lexusenthusiast.com/2009/10/21/full-lexus-lfa-press-release/ (original: https://media.lexus.co.uk/lexus-lfa/)
- [OFF] Toyota 75-year history, drivetrain item 1-13 (layout photo img62, mount plan img64).
  https://www.toyota.co.jp/jpn/company/history/75years/data/automotive_business/products_technology/technology_development/drive_train/details_window.html#supplement113
- [OFF images] Lexus UK media gallery "LFA Servicing - TMG Cologne" (2014), esp. LFA-servicing-2 (underbody oblique,
  front undertray off), -3 (underbody from below looking forward, exhaust front pipe removed), -48 (engine bay).
  https://media.lexus.co.uk/images/lfa-servicing-tmg-cologne-2014/

Toyota EPC data [REV-EPC] (drawings https://epc.partsbooster.com/schemas/toyota/<hash>.png, lists
https://www.lexuspartsnow.com/parts-list/2012-lexus-lfa/<category>/<group>.html), sheets read for this file:
Engine Oil Cooler 1/3 151789A (076ac14c...), 2/3 151790B (b988cc38...), 3/3 151791A (ef27b377...); Radiator & Water
Outlet 1/7-7/7 164331C, 164332B, 164333C, 164376B, 164377A (a55c480f...), 164378B (27450baa...), 164379B (80f37b7f...);
Exhaust Pipe 176919A (cf96ac86...); Suspension Crossmember & Under Cover 1/2 512075 (551d6900...), 2/2 512076C
(3af75610...); Front Bumper 1/2 522344A, 2/2 524819; Rear Bumper 522607A (f2492097...); Hood & Front Fender 1/2 533347C,
2/2 536628; Front Fender Apron & Dash Panel 533354C (e9359dcf...); Air Cleaner 176969B; HVAC Cooler Unit 87B679B
(9708b430...), Cooler Piping 87B731A (f63fbbc2...), Control & Air Duct 87B687A / 87B712, Water Piping 87B622A; plus the
sheets listed in sections 7-8.

Secondary:
- [REV] Wikipedia (JA) "レクサス・LFA" (air-cooled oil coolers ahead of BOTH front tyres; transaxle oil cooler ahead of
  the right rear wheel; washer tank ahead of the left rear wheel; battery at the rear).
  https://ja.wikipedia.org/wiki/レクサス・LFA
- [REV] MONOist, Tokyo Motor Show 2009 suppliers report (Toyota Industries: CFRP crash box in 3D-woven "3D-CFRP", 1.5x
  through-thickness energy absorption; roof side rail; one-piece floor). https://monoist.itmedia.co.jp/mn/articles/1001/01/news008_2.html
- [REV] Wikimedia Commons "Lexus LFA 006.JPG" (rear 3/4, carbon roof, radiator grille with heat-port bezel).
  https://commons.wikimedia.org/wiki/File:Lexus_LFA_006.JPG

======================================================================
## 1. Air-cooled engine-oil cooler(s)
======================================================================

1.1 What the official texts say
| Fact | Value | Tag / source | Conf. |
|---|---|---|---|
| Two oil-cooling stages | "a liquid-cooled oil cooler located in the valley between each bank of cylinders and an air-cooled oil cooler housed within the front overhang" (singular in the text) | [OFF] OM77021U p.56 | H |
| What flows through the air cooler | "Only the oil with a high temperature collected from the crankcase is pumped into the air-cooled oil cooler"; the other scavenge stages return directly to the tank | [OFF] OM77029U p.35 (says the sequence is common to the standard car) | H |
| Two build variants | engine oil (total) "Single Oil Cooler 13.5 L / Twin Oil Cooler 14.5 L" - printed identically in the standard and the Nürburgring Package supplements, so twin vs single is NOT the NBR difference | [OFF] OM77021U p.110; OM77029U p.50 | H |
| Locations in the JA encyclopedia | "左右フロントタイヤ前に装備する空冷式オイルクーラー" = air-cooled oil coolers ahead of the left and right front tyres | [REV] WIKI-JA (note to the packaging section) | M |

1.2 Toyota's parts data (EPC sheets 151790B, 151791A; LPN list "engine oil cooler")
| PNC | Part no. | Name | Side | Notes |
|---|---|---|---|---|
| 15700C | 15700-45010 | Cooler Assy, Oil W/Bracket, RH | passenger (right on LHD) | LPN 6.7 lb; MSRP $1,960; brackets RH No.1-No.4 (15781C/D, 15782A/B) |
| 15700D | 15700-45030 | Cooler Assy, Oil W/Bracket, LH | driver (left on LHD) | LPN 7.1 lb; MSRP $9,345; brackets LH No.1-No.4 (15781E/F, 15782C/D) |
| 17931 | 17931-45010 | Shroud, Hot Air, No.1 | drawn with the RH cooler | tall narrow duct |
| 17932 | 17932-45010 | Shroud, Hot Air, No.2 | drawn with the LH cooler | wide box duct, $1,383 |
| 15768 | 15768-45010 | Pipe, Oil Cooler, No.1 | twin-cooler car | a PAIR of long parallel pipes crossing to the LH cooler (hoses 15776C, 15778C) |
| 15768 | 15768-45020 + seal 15786-45010 | Pipe, Oil Cooler, No.1 | single-cooler car | one pipe; option text "ENGINE OIL COOLER-WATER COOLED+AIR COOLED(1-RADIATOR)" |
| 15710 | 15710-45060 | Cooler Assy, Oil | V-bank | stacked-plate liquid cooler (7 plates drawn) in the vee under the long cast cover 15721, beside the PCV case 12213 (sheet 151791A) |

Reading of sheet 151790B [REV-EPC M]: the RH cooler (15700C) is connected straight to the engine-side pipes through
hoses 15779B and 15777N; the LH cooler (15700D) hangs off the long cross pipe pair 15768. The inset "シングルオイルクー
ラー Single Oil Cooler" replaces the pipe pair by a single pipe and has no LH cooler. Hence:
- SINGLE-cooler car = one air-cooled cooler, in the RIGHT front corner (15700C).
- TWIN-cooler car = RH cooler plus a second cooler in the LEFT front corner (15700D), fed across the nose by 15768.
- Neither cooler sits behind the central lower intake: that opening feeds the ENGINE AIR. Sheet 522344A shows the
  central intake grille 52829 and frame 52811 opening into "Duct Sub-Assy, Cool Air Intake" 53207 (a multi-vane box
  duct, 8 bolts) which splits into the air-cleaner inlets 17751/17752 rising into the two air boxes 17701/17702 (sheet
  176969B). [REV-EPC H for the duct chain]
- The left front corner also holds the A/C condenser and its fan (section 2), which is why the single-cooler car
  uses the right corner.

Which cars are "twin": not stated anywhere found. Both US supplements list both capacities; the US parts catalogue
carries both pipe variants; the Japanese equipment list has no oil-cooler line (http://web.archive.org/web/20150314103951/http://lexus.jp:80/models/lfa/equipmentlist/pdf/equipment_lfa.pdf)
and the configurator data files have no oil-cooler option. Most likely a destination (hot-climate) or late-build
specification [EST L]. Model the SINGLE (right-hand) cooler as the default and make the left cooler a switchable variant.

1.3 Modelling data (all [EST L-M] unless tagged)
| Item | Shape / size | Position (frame) | Material / finish |
|---|---|---|---|
| RH air-cooled oil cooler 15700C | tall narrow plate-fin core with a vertical side tank carrying two banjo/flange ports (top and bottom, same side), brackets top (2) and bottom (2); core ~160 W x 300 H x 50 D [EST from the drawing proportions (~1:2 W:H) and 3.0 kg shipping weight] | centre ~(x -640, y +640, z 330); face normal pointing forward and slightly outboard, toward the right side intake (exterior-front.md: opening y +612...+790, z 205-480, x -900...-760); core just behind the intake mesh [EST M position from WIKI-JA + EPC] | aluminium, black-painted fins, silver tanks |
| Hot-air shroud No.1 17931 | tall narrow duct box hugging the back of the RH core, open at its rear-outboard side; ~180 W x 330 H x 120 D | directly behind the RH core, x ~ -600...-480 | black PP |
| Hot-air exit | the shroud dumps into the front wheel well through a rectangular opening in the lower front of the fender liner 53875/53876 (the "A VIEW" of sheet 536628 shows such a cut-out at the liner's lower front) [EST L] | x ~ -470, z ~ 250 | - |
| LH cooler 15700D (twin cars only) | squarer core ~250 W x 300 H x 50 D with its own frame and four brackets [EST L] | mirror position y -640, sharing the left corner with the condenser (cooler outboard/behind, condenser ahead) [EST L] | as RH |
| Hot-air shroud No.2 17932 | wide box duct with a lip, ~300 W x 330 H x 150 D | behind the LH cooler | black PP |
| Oil lines | engine to RH cooler: two rubber hoses with steel ends (15779, 15777); RH-LH crossover (twin): two Ø ~16 steel pipes running transversely just behind the front bumper beam at z ~ 250 [EST L] | x ~ -700 | steel pipe, black rubber hose |
| V-bank liquid cooler 15710 | stack of 7 rectangular plates ~250 x 90 x 70 with two studs, under a cast cover 15721 (~450 x 160) that also forms the coolant passage; "wrapped in thermally conductive sheets" [OFF LINT-TF2] | in the vee of the engine, under the surge tank, x ~ +150...+600, y 0, z ~ 550 [EST L] | aluminium; not visible when assembled |

Answer to question 1: TWO air-cooled cooler positions exist, one ahead of each front wheel (not one central core);
the standard/most cars have ONE (right-front), "twin oil cooler" cars add the left-front one. The single core behind
the central lower intake in exterior-front.md is wrong (that intake is the engine air intake).

======================================================================
## 2. A/C condenser, condenser fan, HVAC unit and ducts
======================================================================

2.1 Condenser and its fan (EPC 87B731A "Cooler Piping", LPN "heating air conditioning cooler piping")
| PNC | Part no. | Name | Facts |
|---|---|---|---|
| 88460 | 88460-77030 | Condenser Assy, Cooler | LPN 6.8 lb; with the receiver-dryer 88474 (Dryer, Cooler 88474-17010) as a vertical tube on one side tank |
| 88590 | 88590-77020 | Blower Assy, W/Shroud | LPN 18.8 lb (8.5 kg); = shroud frame + 7-blade fan + motor 87105F (Fan Sub-Assy, Blower 87105-77010) + "Computer, Cooling Fan" 89257C (89257-26020) |
| 88711 / 88712 / 88706A,B / 88707B | | discharge hose, suction hose, liquid tubes A/B, suction tube B | run from the compressor 88310 (front of the engine, left-bank side) and from the evaporator (through the dash) to the condenser |

- The locator view on 87B731A draws the refrigerant lines from the car's LEFT front corner (inboard of the left side
  intake, ahead of the left front wheel) up into the bay [REV-EPC M]. So the condenser + its fan sit in the LEFT front
  corner, mirror-opposite the RH oil cooler.
- 88590-77020 is therefore the CONDENSER fan, not a radiator fan. The radiator fans are the two "Fan Assy, W/Motor"
  16360-45010 (PNC 16360A, one per rear radiator, with motor 16363 and controller 89257B) [REV-EPC H]. powertrain.md's
  "one 88590 per radiator" is wrong.
- Model [EST L]: condenser core ~300 W x 400 H x 16 D (tall, from the drawing proportions ~1:1.4 and 3 kg), centre
  (x -680, y -620, z 340), face forward behind the left side-intake mesh; fan shroud directly behind it (x ~ -640)
  with a 7-blade fan Ø ~260, motor hub to the rear; hot air exits into the left wheel well like the oil cooler.
  Colours: condenser black fins/silver tanks; shroud black PP; fan black.
- Ambient-temperature sensor 88790B: small clip-on sensor in the left half of the front bumper, just left of the
  lower central intake, z ~ 250 [REV-EPC 87B712, M].

2.2 HVAC module (EPC 87B679B "Cooler Unit", 87B687A / 87B712 "Control & Air Duct", 87B622A "Water Piping")
| Item | Part (PNC) | Description | Position [EST M unless noted] |
|---|---|---|---|
| Heater/evaporator unit | 87050 "Radiator Assy, Air Conditioner" 87050-77020 (contains evaporator, heater core, blend/mode doors, actuators, harness 82210K) | wide, deep plastic housing ~520 W x 300 H x 260 D, evaporator core drawn removable at the unit's left face (evaporator ~260 x 230 x 40 with expansion-valve block and three O-ring sizes 10.3/15.6/18.2 OD) | centred on the car under the dash, behind the CFRP dash panel 55101: x ~ +950...+1200, y -260...+260, z ~ 400-700 |
| Blower | 87130D "Blower Assy" (87130-30811 until 01/2011, 87130-77020 from 01/2011) | squirrel-cage fan scroll ~300 W x 220 H x 220 D with recirc door; cabin filter "Element, Air Refiner" 87139D in a tray 88899L below it | passenger side of the HVAC unit: LHD y ~ +250...+550, under the glovebox; RHD mirrors [EST M] |
| A/C amplifier (HVAC ECU) | 88650C "Amplifier Sub-Assy, Air Conditioner" 88650-77010 | box ~150 x 100 x 30 clipped to the blower case | under the glovebox, y ~ +400 |
| Drain | 88539J "Hose, Drain Cooler" | vertical hose from the unit floor out through the floor/tunnel | x ~ +1100, y ~ +100, exits under the car |
| Heater pipe | 87208 "Pipe Sub-Assy, Heater Water" + hose 87245 | steel pipe from the water-inlet housing 16320 at the back of the engine up and along the left side of the bay to the dash grommet 87128 | grommet in the dash panel left of centre, z ~ 750 [REV-EPC locator M] |
| Defroster | 55950G "Nozzle Assy, Defroster" + side ducts 55971C (L) / 55972C (R) | long slot duct across the windscreen base, side ducts curving to the door-glass outlets | top of the dash at the windscreen base, full width |
| Face-vent ducts | 55843A (No.1), 55844 (twin centre outlets), 55845A (No.3) | rectangular ducts from the unit to the centre registers and the two end registers | inside the instrument panel |
| Foot ducts | 87201 / 87201B / 87201F "Duct, Heater To Register" | short down-turned ducts left, right, and a third | below the HVAC unit to each footwell |
| Cabin sensor | 88625C + aspirator hose 88669D | in the lower dash left of the console | x ~ +1250, y ~ -200, z ~ 450 |

The HVAC module is not visible when assembled; for the X-ray view model it as the box group above.

======================================================================
## 3. Rear radiators, fans, shrouds, air guides and the long coolant pipes
======================================================================

3.1 Parts and topology (EPC 164377A sheet 5/7, 164378B sheet 6/7 = RH, 164379B sheet 7/7 = LH; LPN "radiator water outlet")
| PNC | Part no. | Name | Qty / side | Notes |
|---|---|---|---|---|
| 16400V / 16400W | 16400-45190 / -45200 | Radiator Assy RH / LH | 1 each | LPN 11.9 / 11.8 lb; aluminium core with top and bottom tanks; foam seals ("N03", not serviced separately) on all four sides; drain cock 16400B at the bottom tank, air-bleed cock 16417 + nipple at the top tank |
| 16360A | 16360-45010 | Fan Assy, W/Motor | x2 | 7-blade fan in a round ring on a rectangular shroud whose top carries three rectangular flap openings (pressure-relief louvres); motor 16363; fan controller 89257B screwed to the shroud; LPN 7.4 lb |
| 16811 / 16821 | 16811-45010 / 16821... | Shroud, Upper RH / LH | 1 each | curved duct with an oval mouth that bolts to the shoulder-scoop mesh "Grille, Radiator Side" 53112 (RH) / 53113 (LH) in the quarter panel |
| 16831A / 16835 | 16831... | Shroud, Lower RH / LH | 1 each | tall plenum flaring downward, its rear frame matching the radiator support |
| 16841A / 16845A | 16841... | Shroud, Rear RH / LH | 1 each | moulded duct behind the fan |
| 16593A / 16595A | 16593-45010 ... | Guide, Radiator Air, No.1 RH / LH | 1 each | curved deflector plate below/behind the fan, turning the fan air to the rear grille |
| 53210B / 53220 | 53210-77010 / 53220-77010 | Support Assy, Radiator RH / LH | 1 each | tall rectangular frame (two uprights, top and bottom rails) that carries the core |
| 53016B / 53018B | 53016-77010 ... | Rod Sub-Assy, Radiator Brace | 1 each | short strut from the frame top to the body |
| 53028B / 53029B | 53028-77010 ... | Support Sub-Assy, Radiator, Lower | 1 each | lower mounting bracket |
| 16582 / 16583 | | Bracket, Radiator No.1 / No.2 | x4 each | top and bottom pin brackets on rubber cushions 90480-40021 (4 per radiator) |
| 16578 / 16579 | 16578-45010 / 16579-45010 | Pipe, Radiator No.2 / No.3 | 1 each | the two long underfloor aluminium pipes |
| 16577 | 16577-45010 | Pipe, Radiator | 1 | vertical down-pipe from the engine water outlet 16304 (front-lower engine) to the start of 16578 |
| 16560 / 16580 | | Pipe Assy, Radiator To Reserve Tank No.1 / No.2 | 1 each | rear crossover pipes linking the two radiators and the reserve-tank line |
| 16551 / 16552 | | Hose, Sub-Radiator No.1 / No.2 | | hoses to the LH radiator (Toyota treats it as the "sub-radiator") |
| 87009 / 87009A | 87009-77010 / -77020 | Hose Set, Water No.1 / No.2 | x12 / x8 | reflective heat-protection half-shells over hose joints near the exhaust |
| 16331A | 90916-03146 | Thermostat (WAX 83-96) | x2 | twin thermostats in the water-inlet housing 16320 (sheet 164376B) |

Air path (EPC + LINT-TF2 + TPI p.48) [REV-EPC/OFF H for the sequence]: shoulder scoop on top of the rear haunch (mesh
53112/53113) -> upper shroud (90-degree bend downward) -> lower shroud plenum -> radiator core -> fan (PULLER, on the
downstream face) -> rear shroud and air guide No.1 -> out through the large rear-corner mesh "Grille, Radiator,
Lower" 53127/53128 (section 4). OM77021U p.79: the "electric cooling fan motors" sit behind the radiator grilles.

3.2 Geometry (corrections to powertrain.md / chassis.md)
| Item | Value | Tag | Conf. |
|---|---|---|---|
| Attitude | UPRIGHT: both sheets draw the core with vertical side members, tanks at top and bottom, cushions top and bottom, a vertical rectangular support frame and a brace rod to the body. The "inclined 45-60 deg" in powertrain.md has no source (it was an EST L) and is withdrawn | [REV-EPC] | M-H |
| Plan orientation | face roughly transverse (air flows rearward through it, fed from the plenum ahead of it), toed ~10-20 deg so that the outboard edge lies further aft, following the body corner [EST L: the RH and LH sheets draw the cores at visibly different angles, which only happens if they are not parallel to the centre plane; the exact angle cannot be read from sketches] | [EST] | L |
| Core size | ~330 W x 420 H x 36 D; overall with tanks ~360 W x 520 H [EST L: portrait proportions ~1:1.3 in the sheets; fits the space between the transaxle/silencer (|y| < ~350) and the body side (|y| ~ 930), and between the luggage floor and the rear-beam level; 5.4 kg shipping weight is typical of a ~0.14 m2 aluminium core] | [EST] | L |
| Centre | x ~ +3200, y ~ +/-690, z ~ 560 [EST L: behind the rear tyre (tyre rear edge x ~ 2955 = 2605 + 350), ahead of the outlet mesh (side wrap x 3223-3423, rear face ~x 3480-3540), centred over the mesh's y-range (-835...-470) and a little above its z-range (440-766) because the air enters from above] | [EST] | L |
| Fan | one per radiator, 7 blades, Ø ~280 (blade tip), shroud ~330 x 400 with three top louvre flaps; immediately behind the core, x ~ +3260 [EST L from the drawing (fan ring ~0.7-0.8 of the core width) and 3.4 kg] | [REV-EPC]/[EST] | M (count), L (size) |
| Air guide No.1 | curved plate ~300 x 250 below/behind the fan, sloping down-rearward to the bottom edge of the outlet mesh (z ~ 440) | [EST] | L |
| Upper shroud | curved duct, oval inlet ~250 x 80 at the scoop mesh (exterior-side-rear.md: scoop mouth x 2039-2399, z ~950-1014), turning down through ~90 deg; outlet ~300 x 200 into the lower plenum at z ~ 820 | [EST] | L |
| Shroud/guide material | black PP/PA mouldings | [EST] | M |

3.3 Route of the long coolant pipes 16578 / 16579
| Evidence | Reading |
|---|---|
| EPC 164377A | Two long pipes with the SAME shape: a long straight front run parallel to the car axis, then a single S-shaped dog-leg (rise) about two-thirds of the way back, then a shorter straight rear run to the radiators. 16578 starts at the vertical pipe 16577 that drops from the engine water outlet 16304 (front-lower engine) = HOT feed; 16579 ends at hose 16576 on the water-inlet / thermostat housing 16320 (rear-lower engine, by the water pump) = COLD return. The two runs are drawn laterally apart (not side by side) [REV-EPC M] |
| LFA-servicing-3 (from below, front pipe removed) | a heat-sleeved pipe/hose leaves the engine on each side behind the front wheels and turns rearward into the inner face of each SILL (left and right), where a silver aluminium pipe continues aft along the sill [MEAS photo M] |
| LINT-TF2 | "large light-weight aluminum plumbing" [OFF] |

Model [MEAS/EST M for the route, L for the numbers]:
- Hot feed 16578 on one side and cold return 16579 on the other (which side is which is not readable; take the feed on
  the RIGHT, the side of the engine water outlet in sheet 164331C, and the return on the LEFT [EST L]).
- Each: Ø ~38 x 1.5 aluminium tube, natural/silver, in black foam sleeve where it passes hot parts.
- Path: engine outlet/inlet at (x ~ +150, |y| ~ 250, z ~ 250) -> outboard and rearward behind the front wheel to
  (x ~ +600, |y| ~ 600, z ~ 170) -> straight along the inner face of the sill, inside the side under-cover cavity,
  (x +600...+2000, |y| ~ 640, z ~ 170) -> dog-leg rise at x ~ +2000...+2250 (behind the seats, where the floor steps up
  to the rear subframe) to z ~ 330 -> straight aft (x +2250...+3050, |y| ~ 600, z ~ 330) -> rubber hose to the radiator
  bottom/top tank at x ~ +3150. Total ~3.1 m each; LINT-TF2's "~2.5 m" is the straight length.
- Rear crossover pipes 16560/16580 (Ø ~25) cross the car behind the transaxle at z ~ 450 joining the two radiators and
  the reserve-tank line [EST L].

3.4 Coolant reserve tank 16470 (sheet 164376B; JP OM p.238/242)
- "Tank Assy, Radiator Reserve" 16470-45050: translucent white PP box ~220 x 120 x 150 with mounting flanges, at the
  REAR of the engine bay on the car's LEFT, high, next to the brake-fluid reservoir and the bonnet-vent mesh
  (JP OM p.238 item 3, p.242 photo) [OFF photo, M]; position ~(x +600, y -520, z 700) [EST L].
- The cap is NOT on the tank: a separate "Neck, Filler" 16897 with the cap 16475 (yellow in the manual) is bracketed
  below it and carries the LOW/FULL marks [OFF JP OM p.242 + REV-EPC] H.

======================================================================
## 4. Rear-corner openings: radiator outlets, heat ports, fog lamps
======================================================================

4.1 What each part is (EPC 522607A + LPN "rear bumper bumper stay"; OM77021U p.79; JP OM p.7, p.222)
| PNC | Part no. | Toyota name | What it is on the car | Tag |
|---|---|---|---|---|
| 53127C / 53128D | 53127-77010 / 53128-77010 | Grille, Radiator, Lower RH / LH ($485) | the LARGE trapezoid black hexagonal mesh under each tail lamp, wrapping round the corner = the RADIATOR AIR OUTLET; the mesh has a cut-out for the heat-port bezel in its upper inner area | [REV-EPC] H |
| 52108B / 52109C | 52106-77010 / 52107-77010 | Extension Sub-Assy, Rear Bumper Side RH / LH ($12.1k) | the SMALL black-framed trapezoid inside each mesh = a short box duct = the HEAT-TUNNEL "heat port" (LINT-TF2 "twin heat ports below the tail lamps"). OM77021U p.79 calls it the "bezel in the radiator grille" that gets hot (yellow in illustration S201-09); the JP OM calls it "ラジエーターグリルの排熱孔" | [REV-EPC]+[OFF] H |
| 53103B / 53104B | 53103-77010 / 53104-77010 | Grille Sub-Assy, Radiator, Lower RH / LH ($2.4k) | the LOWER BAND diamond mesh across the rear between the corner and the exhaust surround, with an aperture for the lamp | [REV-EPC] H |
| 81481L / 81482H | 81481-77010 / 81482-77010 | Cover, Fog Lamp RH / LH ($206) | the small black bezel framing the rectangular lamp in each lower-band aperture (present on all cars) | [REV-EPC] H |
| (lamp) | W/O rear fog: back-up lamps 81670 (RH) / 81680 (LH); W/ rear fog: lamp assemblies 81480A (RH) / 81490C (LH) | | the lamp behind each bezel | [REV-EPC] H |
| 52108C | 52108-77010 | Extension Sub-Assy, Rear Bumper, Center ($11.3k, 7.9 lb) | the exhaust surround (three round holes) | [REV-EPC] H |

So: the small trapezoid is a VENT (heat-tunnel outlet), not a fog lamp and not a reflector. The rear fog lamp(s)
sit in the LOWER band: on cars "W/ LAMP RR FOG" the lower-band lamp units are the 81480/81490 assemblies; the JP manual's
rear pictorial index (p.7) points "リヤフォグランプ" at the lower-band lamp on the car's RIGHT. US cars (no rear fog) have
two clear back-up lamps there (exterior-side-rear.md: y +/-411...+/-564, z 332-383). [OFF JP OM p.7 + REV-EPC] H for the
band position, M for the RH-only reading (a single rear fog on the right suits right-hand drive in Japan; whether
LHD European cars have it on the left, or both lamps combine fog + reversing, is not documented - Gaps).

4.2 Modelling data (positions from exterior-side-rear.md section 4.2 [MEAS-OFF M], shapes from EPC)
| Part | Outline (rear view, left side; right mirrored) | Depth / construction | Finish |
|---|---|---|---|
| Radiator outlet mesh 53128 | top z ~760 from y -835 to -470; inner edge slanting to (-620, 470); bottom z 440-470; outer edge wraps the corner onto the side (x 3223-3423) | 3-D hexagonal mesh ~6-8 thick, cells ~40 x 20, set ~20-40 behind the opening; behind it (x ~ +3300...+3450) the fan, rear shroud and air guide | satin black resin |
| Heat-port bezel 52107 | trapezoid ~90 W x 95 H at y -646...-556, z 618-715 | short box duct ~90 x 95 x ~120 deep with a coarse grid face, connected forward to the heat-tunnel duct that runs along the underbody spine | black (heat-resistant composite) [EST] |
| Lower band mesh 53104 | z ~290-370 from |y| ~930 to the exhaust surround (|y| ~190) | flat diamond mesh panel with a rectangular lamp aperture | satin black |
| Lamp bezel 81482 | rectangular ring ~160 x 60 around the lamp at y -564...-411, z 332-383 | thin frame | black |

4.3 Heat-tunnel route (for the X-ray view) [OFF LINT-TF2 for existence; EST L for geometry]
The tunnel starts at the front of the chassis (under the engine), follows the central spine above the flat undertray
(the centre-tunnel cavity that holds the torque tube and the exhaust pipes, lined with crinkled aluminium foil - see
LFA-servicing-3), and at the rear splits left and right around the transaxle into two ducts ~90 x 95 that end at the
bezels 52106/52107. Model as a hollow channel x +700...+2100 (the tunnel) plus two ducts x +2100...+3480 climbing from
z ~ 250 to z ~ 665 at |y| ~ 600.

======================================================================
## 5. Underbody panels
======================================================================

5.1 Toyota's breakdown (EPC 512076C "Suspension Crossmember & Under Cover 2/2", 512075 sheet 1/2, 583981C "Floor Pan",
583982B "Floor Insulator"; LPN groups of the same names) [REV-EPC H for names/counts, M for shapes]
| PNC (drawing) | Part no. | Toyota name | What / where | Weight / price (LPN) |
|---|---|---|---|---|
| 51441D (locator 1) | 51410-77010 | Cover Assy, Engine Under | the FRONT UNDERTRAY: one large panel from the bumper lower edge to just behind the front axle, between and ahead of the front wheels; raised/angled front edge under the bumper lip, three round service holes and a rectangular access hatch in the middle, flanged sides | 18.7 lb; $18,131 |
| 51442E (locator 2) | 51442-77010 | Cover, Engine Under, No.2 | small panel behind it under the clutch / front-counter-gear housing, with a raised triangular front section and two square openings | $1,625 |
| 51441C (locator 3) | 51453-77010 | Cover, Engine Under, RH | right SIDE FLOOR cover: long panel, a narrow strip along the sill at the front that widens into a broad trapezoid "ramp" at the rear, kicking up toward the rear wheel / diffuser | 20.8 lb; $11,306 |
| 51442C (locator 4) | 51454-77010 | Cover, Engine Under, LH | mirror of the above | $11,306 |
| 51445 / 51446B | 51487-77010 / 51488-77010 | Bracket, Engine Under Cover / No.2 | narrow strip riveted (4 x 69348-77080 blind rivets each) along the outer edge of each side cover = the sill-side lip | $207 |
| 51455B / 51456B | 51455-77010 / 51456-77010 | Bracket, Engine Under Cover, Rear RH / LH | tall tapered posts supporting the rear ends of the side covers from the body | $712 |
| 51449D / 51459A | 51449-77010 / 51459-77010 | Bracket, Engine Under Cover Air Guide RH / LH | triangular air-guide brackets at the side covers (brake / underbody air guides) | $1,983 |
| 58426C | 58426-77010 | (under-cover fastener) | x34 on the two side covers (17 per side) | |
| 58426N | 58426-77030 | "Protector, Engine Sub Cover" (fastener) | x20 on the front undertray + No.2 cover | |
| 52526D | 52526-53020 | Retainer, Front Bumper, Lower | x6, undertray-to-bumper clips | |
| 58225G | 58225-77010 | Plate, Floor Panel Front End | flat plate with an X-lattice of triangular cut-outs, 4 bolts (90119-10556), closing the tunnel from below at its front | |
| 58217B | 58217-77010 | Plate, Front Floor | second X-lattice plate further aft under the tunnel, 4 bolts | |
| 57543C / 57545C | 57543-77010 / 57545-77010 | Brace, Center Floor No.1 / No.2 | flat brace plates under the tunnel | $355 / $699 |
| 51297A / 51298 | 51297-77010 / 51298-77010 | Reinforcement, Rear Suspension Member, Lower (RH / LH) | rear UNDER BRACES: one long transverse bar + one diagonal bar with a triangular gusset, under the rear subframe | $699 each |
| 57696C / 57698A | 57696-77010 / 57698-77010 | Guide, Fuel Tank Crossmember LH / RH | moulded plates under the saddle tank ahead of the rear subframe | |
| 51477 (NBR only) | 51477-77010 x2 | Plate, Engine Under Cover Side | Nürburgring Package side plates on the front undertray | |

TPI-Handling p.45 [OFF]: "アンダーブレース" placed by a new CAE method + Nürburgring running for "極めて高いねじり、曲げ剛性"; p.48:
"床下を可能な限り平滑にする" (underside as smooth as possible) + rear diffuser. Edmunds (car on a lift, 2011): "a full carbon belly
pan that's held on with like a jillion Torx-head fasteners", "a brittle-looking carbon sill extension all around", four
jack points marked by squares of grip tape on the carbon frame rails [REV H]
(https://web.archive.org/web/20110518092812/http://blogs.insideline.com/straightline/2011/04/2012-lexus-lfa-suspension-walkaround.html).

5.2 Modelling outline (plan view, z = underside height) [EST M-L from EPC shapes + LFA-servicing-2/-3 + body dimensions]
| Panel | Outline (x, |y|) | z (underside) | Notes |
|---|---|---|---|
| Front undertray 51410 | front edge follows the bumper lip: (-900, 0) -> (-880, 400) -> (-760, 700) -> (-560, 760); sides inboard of the wheels: (-450, 600) -> (+350, 560); rear edge (+420, 0...560) | 118 at the front lip, flat 120-125 back to x +420 | access hatch ~300 x 200 centred (x -200, 0) over the sump drain area; three Ø ~50 holes at (x +100, y 0 / +/-150); ~20 fasteners round the edge at ~150 pitch + 6 clips to the bumper |
| No.2 cover 51442 | x +420...+900, |y| < 300, raised triangular front section | 125 | under the bell-housing / counter gear |
| Side floor covers 51453/51454 | inner edge = tunnel edge: |y| 370 at x +450 narrowing to |y| 180 at x +1200 and staying 180 to +2100; outer edge = sill, |y| ~880; front x ~ +450 (behind the front wheel arch), rear x ~ +2350 where the "ramp" kicks up ~8-10 deg toward the rear subframe | 115-120 (flat), rising to ~160 at x +2350 | ~17 fasteners each (edges ~150 pitch); the Ø ~45 round holes seen in LFA-servicing-3 are jacking/lift points and drain holes; corner pucks = the four reinforced jack points |
| Tunnel closing plates 58225 / 58217 + braces 57543/57545 | between the side covers, x +900...+2100, |y| < 180, in two X-lattice plates (each ~600 x 340, 4 bolts) and two flat braces | 125-130 | from below these read as the "X-braced centre tunnel" |
| Rear under braces 51297/51298 | transverse bar at x ~ +2300, |y| < 600; diagonal bar from (+2300, -500) to (+2700, +250) with a gusset | ~150 | silver extruded aluminium, visible in LFA-servicing-2 at the rear of the floor |
| Diffuser (CFRP, exposed weave, clear-coated) | starts near the rear axle (x ~ +2650) and rises to the trailing edge at x ~ +3480; trailing edge ~1,280 wide; 6 vertical members (outer fences |y| ~760-800, strakes |y| ~470, the two legs of the exhaust surround |y| ~90) - geometry per exterior-side-rear.md section 16 / supplement-2.md | channel roof ~120 at x 2650 rising to ~250 under the exhaust surround (kick-up ~8-10 deg) [EST L - TPI p.48 has the official diffuser figure, not viewable here] | |
Colour/finish: all under covers are black composite (CFRP per Edmunds "carbon belly pan"; resin-rich, satin black, weave only faintly visible);
fasteners silver Torx; plates and braces satin aluminium.

5.3 Heat insulators (EPC 583982B; all aluminium-faced, crinkled silver foil over insulation, body side, i.e. visible
only with the covers off - LFA-servicing-3 shows the tunnel fully lined) [REV-EPC H names; EST M shapes]
| PNC | Part no. | Name | Shape / place |
|---|---|---|---|
| 58156 | 58156-77010 | Insulator, Front Floor Heat, No.4 | long U-channel (~1.4 m) lining the tunnel over the exhaust pipes, x ~ +700...+2100 |
| 58151 / 58152A / 58154 / 58155 | 58151/58152/58154/58155-77010 | Insulator, Front Floor Heat No.1, No.1 Lower, No.2 Lower, No.3 ($6,147) | front tunnel and footwell-side shields round the catalysts and down-pipes, x ~ +450...+900 |
| 58221 / 58223 | 58221/58223-77010 | Insulator, Center Floor Heat No.1 / No.2 | moulded shields at the rear end of the tunnel and round the front of the transaxle, x ~ +2000...+2400 |
| 58327F / 58328D | 58327/58328-77010 | Insulator, Main Muffler Heat RH / LH | curved side shields either end of the titanium silencer |
| 58329G | 58329-77010 | Insulator, Main Muffler Heat, Rear Upper | large moulded top shield over the silencer, under the luggage floor |
| 58322J | 58322-77010 | Insulator, Rear Floor Heat, Lower | deep tub-shaped shield (luggage-floor underside) |
| 58398K / 58399J | 58398/58399-77010 | Cover, Floor Under No.1 / No.2 | small covers under the floor |
The "silver ribbed heat shield over the titanium muffler" seen from below in the brochure and in LFA-servicing-13 is the
lower face of this muffler shield set (58327/58328/58329) plus the silencer's own dimpled shell [MEAS photo M].

======================================================================
## 6. Exhaust
======================================================================

6.1 Parts (EPC 176919A + LPN "exhaust pipe") [REV-EPC H]
| PNC | Part no. | Name | Notes |
|---|---|---|---|
| 17410 | 17410-45200 | Pipe Assy, Exhaust, Front | ONE assembly = both bank pipes from the manifold flanges back to the silencer, including both catalysts and the twin sub-mufflers; LPN 59.1 lb (26.8 kg); $38,794 |
| 17430 | 17430-45260 | Pipe Assy, Exhaust, Tail | the transverse titanium main silencer with the three tail pipes |
| 17230E | 17230-45010 | Actuator Assy, W/Bracket | VACUUM diaphragm actuator for the silencer bypass valve, with return spring 17338 ("Spring, Air Control") |
| 25729A | 25729-45010 | Tank, Vacuum Surge W/Bracket | vacuum reservoir for the actuator, 3 bolts to the body near the silencer |
| 17341W / 17342P / 17343J | 17341-45040 ($2,130) / 17342-45030 / 17343-45030 | Hose, Air No.1 / No.2 / No.3 | No.1 = the long vacuum line from the engine forward to the tank at the rear, clipped along the underbody (5 clips 82711) |
| 17451 / 17452 / 17453 | 17451-45030 / 17452-45010 ($625) / 17453-45010 ($498) | Gasket / Clamp / Clamp No.2 | V-band-type clamped joints where the front pipe meets each manifold collector |
| 17565A | 17566-45020 | Support, Exhaust Pipe No.4 | x2 rubber hangers on the front pipe (with brackets 17507 x2) |
| 17565 | 17566-64010 | Support, Exhaust Pipe No.5 | x2 rubber hangers at the silencer ends (brackets 17508A x2) |
| 17506A | 17506-45050 | Bracket Sub-Assy, Exhaust Pipe No.1 Support | front support near the joints |
| 17511A/17512/17513/17513A/17514/17514A/17551/17552 | | Insulators, Exhaust Pipe (upper/lower) and Heat No.1/No.2 | pressed-steel/aluminium shields over the catalysts and along the pipe pair |
| 89467B x2 / 89465 x2 | 89467-77010 / 89465-77010 | A/F sensor / O2 sensor | A/F in each manifold collector, O2 after each catalyst (sheet 84B760) |

6.2 Sub-mufflers: they exist, inside 17410. Lexus International: "After passing through the catalytic converters, the dual
exhausts flow through twin sub-mufflers and then meet at the rear of the vehicle in a multi-stage titanium silencer
positioned behind the rear-mounted gearbox" [OFF LINT-TF H]. The EPC lists no separate sub-muffler part because they are
welded into the front-pipe assembly; the drawing shows each of the two parallel pipes with an enlarged inline section about
40 % of the way back [REV-EPC M]. So "front pipe + tail silencer" in the EPC and "twin sub-mufflers" in the press text agree.

6.3 Geometry for modelling [frame; MEAS/EST as tagged]
| Element | Shape / size | Position | Tag |
|---|---|---|---|
| Manifold outlets / V-band joints | two round flanges Ø ~90 just outboard of the clutch housing, facing down-rearward | x ~ +550, y ~ +/-280, z ~ 230 | [MEAS LFA-servicing-3 (front pipe removed): the flanges flank the bell-housing; scale from the ~330 mm wide housing] M |
| Catalysts (2) | round cans Ø ~120-130 x ~250 with conical ends and ribbed heat shields, one per bank, angled inward toward the tunnel | x +600...+950, |y| 150-280, z 200-260 | [REV-EPC]/[EST] M position, L size |
| Tunnel pipes (2) | Ø ~60 steel (stainless) pipes side by side, ~110 apart, directly under the torque tube inside the tunnel | x +950...+2050, y +/-55, z ~230 (+/-40) | [OFF stacking (global.toyota); EST height] M |
| Sub-mufflers (2) | inline cylinders Ø ~100 x ~350, one on each tunnel pipe | x ~ +1200...+1560 | [OFF existence; EST from EPC proportions] L |
| Rear run | pipes pass under / beside the transaxle and rise behind it in an S-bend to two flanges at the silencer inlets | x +2050...+2750, z 230 -> ~320 | [OFF T75 img62 + EPC] M |
| Main silencer 17430 | transverse barrel, oval section ~260 (x) x ~200 (z), ~760 long (y), two inlets on its front-lower face, bypass valve inside driven by the actuator under its right half; titanium, dull grey with gold/blue heat tint; hung on 2 rubber hangers at its ends | centre (x ~ +2950, y 0, z ~ 340), between the two radiators | [OFF location "behind the rear-mounted gearbox"; EST size L] |
| Valve actuator 17230E | round diaphragm pot Ø ~65 x 50 on a bracket, rod to the valve lever | under the right half of the silencer, x ~ +2900, y ~ +200, z ~ 260 | [REV-EPC]/[EST] L |
| Vacuum tank 25729A | box ~150 x 100 x 80 with bracket | on the body near the silencer, x ~ +2850, y ~ +350, z ~ 400 | [EST] L |
| Tail pipes + tips | three short pipes from the silencer rear face, ending in three round tips in an inverted triangle | tip plane x ~ +3500 | [OFF layout] H |
Valve logic [OFF LINT-TF]: closed at <= 3,000 rpm (flow through several chambers), open above 3,000 rpm (single chamber,
straight out). Vacuum applied = valve CLOSED is Toyota's usual logic for such valves [EST M]; animate the lever 0 -> ~70 deg.

6.4 Tips and surround (resolving the conflicting values)
Measurement on the official studio rear view T_6825 (3000 x 2400; https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6825.jpg)
[MEAS M]: scale at the lower-band plane from the two back-up lamps (outer edges 798 px apart on the 2000-px rendering for
1,128 mm, inner edges 576 px for 822 mm -> 1.41-1.43 mm/px):
- upper tip centres 98 px apart -> 139 mm -> y = +/-70 (confirms exterior-side-rear.md; powertrain.md's "~125 apart" is low);
- lower tip 65 px below the upper pair -> 92 mm lower (both earlier files agree on ~90-92);
- the upper tip centres are level with the back-up-lamp centres (lamp z 332-383 per exterior-side-rear.md -> 357), so
  upper z ~ 355-378 and lower z ~ 263-286; adopt upper z 365, lower z 273 (+/-15). powertrain.md's 330 / 240 (scaled from
  a show plate assumed to be 520 mm) is ~35 mm too low;
- the bright outer ring of each tip spans ~72-75 px -> OD ~100-105 (the gap between the two upper rings is only ~23 px =
  33 mm); the dark inner tube is ~80-85. So 85-90 (powertrain.md) is the inner tube, 92-97 (exterior-side-rear.md) is
  slightly small; model outer ring OD 102, inner tube 82, ring set ~30-40 inside the surround openings.
- Surround 52108 "Extension Sub-Assy, Rear Bumper, Center" (7.9 lb, $11,256): an inverted rounded-triangle cup ~330 wide
  at the top tapering to ~40 at the bottom, with THREE round openings (EPC 522607A). On T_6825 and LFA-servicing-13 it is
  smooth dark grey with a satin sheen and NO visible weave, unlike the exposed-weave CFRP diffuser around it [MEAS M]. Call
  it dark-grey satin (gunmetal) painted; the substrate (heat-resistant composite or metal) is not documented [gap].
  powertrain.md's "dark CFRP venturi shroud" is not supported by any source.

======================================================================
## 7. Engine-bay furniture (and the rear-mounted ancillaries)
======================================================================

Orientation check used below: in a FRONT view the car's right is on the image left. The JP owner's manual engine-room
map (M77001J p.238, photo O43-086 with yellow highlights) shows items 1 (oil filler cap), 2 (oil level gauge) and 5 (fuse
box) on the image LEFT = car's RIGHT, and items 3 (coolant reserve tank) and 4 (brake-fluid reservoir) on the image RIGHT
= car's LEFT, all in the rear half of the bay [OFF H]. Toyota's EPC locator 84B786A (top view, nose at the bottom) puts
the engine-room relay block "A" at the right rear of the bay [REV-EPC H]. The LHD/RHD-independent layout is confirmed by
LFA-servicing-48 (brake reservoir + ECB block at the car's left) [MEAS M]: none of these move for right-hand drive except
the pedal-box master cylinder / stroke simulator, which sits at the driver's footwell.

| Item | Part (PNC) | Shape / size | Position (frame) | Finish | Tag / conf. |
|---|---|---|---|---|---|
| Dry-sump oil tank ("Separator Assy, Oil") | 12270-45011 (12270F), LPN 21.2 lb, $35,244 | tall slab-sided aluminium tank, "vertically long shape and specially designed baffle plate", internal cyclone separator; EPC 151789A: upright box ~2.5:1 height:width, top front chamfered back, flat sides with bosses, flanged pipe ports low on the side (feed 15707 down to the pump) and on the back (scavenge return 15767), cap 12180 on a short neck at the top, dipstick 15301 in a tube from the top, level sensor 89491 vertical from the top, two bracket lugs | box ~200 W (y) x 130 D (x) x 380 H, top ~z 790; at x ~ +520...+650, y ~ +420...+560, z ~ 410-790 (right rear of the bay, inboard of the fuse box, behind the right bank) | natural cast/welded aluminium, black filler cap (yellow in the manual's highlight) | [OFF OM77029U p.35 shape words; JP OM p.238-239 side] H side, [REV-EPC]/[EST] L size |
| Oil filler / dipstick | 12180 cap, 15301 gauge | cap ~Ø50 with T-grip; dipstick loop handle | top of the tank, z ~800 | black / yellow loop | [OFF JP OM p.239 photo] |
| Engine-room fuse & relay box | integral with harness 82111 (box shown in 84B786A, cover 82662A "Cover, Relay Block, Upper, No.1") | upright box with one chamfered corner (the lid drawing on JP OM p.262 is a rectangle ~2.6:1 with the top-right corner cut at 45 deg), ~270 x 105 x 150 | right rear corner of the bay against the inner fender, lid facing up/inboard: x ~ +330...+600, y ~ +600...+680, z ~ 560-760 | black PP, latching lid | [OFF JP OM p.238/260/262; REV-EPC] H side, L size |
| Coolant reserve tank | 16470-45050 + remote filler neck 16897 / cap 16475 | translucent white box ~220 x 120 x 150 with flanges; the cap sits on a separate neck lower down carrying LOW/FULL marks | left rear of the bay by the cowl: tank ~(x +620, y -600, z 720); neck ~(x +560, y -540, z 640) | translucent white PP, yellow-highlighted cap | [OFF JP OM p.238/242; REV-EPC 164376B] M |
| Brake-fluid reservoir | 47220-77010 (47220D) on bracket 47233 | translucent reservoir ~140 x 90 x 80 with a large round cap, MAX/MIN lines; hoses 47234/47235 down to the master cylinder and 44571/44572 to the brake actuator | left rear of the bay near the cowl, top z ~800: ~(x +560, y -430, z 740) | translucent white, black/yellow cap | [OFF JP OM p.243 photo; REV-EPC 477378] M |
| ECB brake actuator | 44050-77010 "Actuator Assy, Brake" (PNC 44510) | silver aluminium hydraulic block ~150 x 120 x 100 with ~8 steel brake lines and a black connector | below/ahead of the reservoir, left rear of the bay: ~(x +520, y -520, z 560) | satin aluminium + black | [REV-EPC brake-tube sheets; MEAS LFA-servicing-48] M-L |
| Brake booster pump / accumulator | 47070-77010 "Pump Assy, Brake Booster" on rubber bushes 47965 | black cylinder ~Ø90 x 170 (motor + pump + accumulator) standing upright, yellow warning label | beside the actuator: ~(x +600, y -620, z 560) | black | [MEAS LFA-servicing-48 (the black canister with a yellow label next to the reservoir)] M |
| Stroke simulator + master cylinder | 47270-77010 (47270C) + master cylinder (PNC 78030) | small cylinder ~Ø40 x 130 on the dash; tandem master cylinder ~Ø25 x 150 with pushrod | on the dash panel in front of the DRIVER's pedals (LHD left, RHD right): ~(x +720, y -420, z 520) | cast aluminium | [REV-EPC 477378/477384] M |
| Horns (3) | 86510 high, 86510B extra-high, 86520 low (all 0.9 lb) | three black disc/spiral horns Ø ~85 x 45; 86520 + 86510B paired on one bracket, 86510 alone; 3 bolts | behind the upper front fascia on the hood-lock support frame 53208, left of the centre line: pair ~(x -820, y -150, z 470), single ~(x -790, y -320, z 430) | black | [REV-EPC 864445 locator] M position, L numbers |
| Secondary-air pumps (2) | 17600D / 17600E ("Pump Assy, Air" per bank) + air switching valves 25710 / 25720D bolted to each head, outlets 17622A/B, hoses 17341X-17343K | electric blower: motor can Ø ~100 x 150 on a cast housing with bracket; valves are small cast blocks with two ports | one per bank; position not shown on any locator. Model low in the front corners of the bay beside each air box, ~(x -450, y +/-430, z 300) | black motor, silver housing | [REV-EPC 176973D] H existence, L position |
| Air-injection drivers (2) | 89581A "Driver, Air Injection Control" | small boxes ~90 x 60 x 30 on brackets 89879 | EPC 84B722 draws one high at the right cowl and one low near the left front-wheel arch rear | black | [REV-EPC] L |
| "Balance-shaft" housing | 11517-45010 "Housing, Balanceshaft, No.1" + gear 13603 + idler 13613, chain 13507 | cast bracket ~200 x 150 at the rear-lower end of the block carrying the gear/chain drive from the crank to the oil and water pumps; in this engine the "balance shaft" parts are the pump drive (they are listed under the oil-pump and water-pump groups) | rear-lower end of the engine, x ~ +580, y ~0, z ~ 250; hidden | raw cast aluminium | [REV-EPC 164314C] M |
| Water pump + oil pump stacks | 16020-45050 "Pump Assy, Water" (multi-stage pump body with a centrifugal water section), 15100-45030 "Pump Assy, Oil" | long pump bodies bolted along the lower sides of the block at its rear end ("heavy objects such as the oil pump on both sides of the lower back end of the engine") | x ~ +250...+600, y ~ +/-200, z ~ 200-300 | raw aluminium | [OFF OM77029U p.34; REV-EPC 151786A/164314C] M |
| Windscreen-washer jar | 85330 jar + pump 85310C (+ headlamp-cleaner pump 85280B / jar 85350 where fitted), cover 85667C, remote filler neck 85301 + cap 85332 | tall narrow jar ~300 H x 150 W x 110 D (~3 L) with a rounded cover panel; long hose 85372 forward along the car to the bonnet-side nozzles | NOT in the engine bay: ahead of the LEFT rear wheel inside the rear quarter, filled through the FUEL-FILLER door (JP OM p.245: open the fuel lid, then the washer cap); ~(x +2050, y -760, z 450) | translucent white jar, black cover | [OFF JP OM p.245; REV WIKI-JA; REV-EPC 852541B] H location, L size |
| Transaxle oil cooler | (transaxle group) | tall core in its own duct | ahead of the RIGHT rear wheel, fed by the slot behind the right door | aluminium | [OFF T75; REV WIKI-JA] - already in powertrain.md |
| Battery | 28800-45090 "S75D31R", 12 V, 56 Ah (5 HR) per OM77021U p.112; LPN 50.7 lb | JIS D31 box 306 x 173 x 225 (to terminal tops); lever-type quick-release negative terminal; battery hose 28885 (vent); carrier tray 74410 + J-bolts + clamp bar 74453 | luggage room, LEFT side, under a removable cover, long axis transverse, clamp bar along its rear edge; ~(x +2550, y -420, z 630 centre) | black case, red/black terminal covers | [OFF JP OM p.246 "ラゲージルーム内左側"; OM77021U p.98] H side; [EST] L position (see supplement-1.md section 11) |

Notes for the X-ray view:
- The two black conical "trumpets" (mouth Ø ~70) on short stalks at the rear corners of the bay (LFA-servicing-48; the right
  one has a braided-steel hose under it) are not identified in any source read; candidates are the cowl-side inlets of
  the intake "sound channels" (LINT-TF: "one at the upper cowl opening") or vents. Model them as seen [MEAS M, function L].
- The bonnet vents are a symmetric RH/LH pair ("Grille Assy, Radiator" 53100 RH / 53110 LH, EPC 533347C) that let engine-bay
  heat out; OM77021U p.79 marks both as hot (illustration S201-10L shows one over each bank, toward the rear of the bonnet).

======================================================================
## 8. Control-unit and electrical-centre locations
======================================================================

Sources: EPC "Switch & Relay & Computer" 84B783 (dash), 84B889 (rear), 84B786A (engine-room R/B), 84B777 (switches),
84B760 (engine sensors); "Electronic Fuel Injection" 84B722; "Abs & Vsc" 84B717; "Air Bag" 84B710; "Wiring & Clamp"
827304A; LPN lists of the same groups [REV-EPC]; JP OM p.260-261 fuse-box photos [OFF]. Positions are [EST L-M] read
from Toyota's locator sketches; sizes [EST L].
| Unit | Part no. (PNC) | Position | Size / look | Conf. |
|---|---|---|---|---|
| Engine ECUs (TWO: main + sub) | 89660-77010/-77011 (89660) and 89660-77020/-77021/-77022 (89660A); 3 date variants (12/2010-11/2011, from 12/2011) | front of the engine bay, low, side by side either side of the centre line ahead of the engine (front view 827304A shows two boxes in front of the timing cover; 84B722 shows both at the front of the bay): ~(x -520, y -/+120, z 420) | each ~160 x 130 x 45 aluminium case, connectors on the upper/rear face; 2.3 lb | M |
| Engine-room relay/fuse block | (82111 harness; cover 82662A) | right rear of the bay | see section 7 | H |
| Transmission (ASG) ECU | 89535-77020 (89530C), $43,852, 2.1 lb | rear compartment, low centre (behind the rear bulkhead over the transaxle): ~(x +2550, y +100, z 620) | ~180 x 140 x 40 | M |
| ASG pump-motor driver | 89551-77010 (89551A), $10,697 | rear, high, on two brackets 89539E/Q at the rear bulkhead / hatch-frame top: ~(x +2250, y 0, z 950) | ~150 x 120 x 50 finned | L-M |
| ASG hydraulic power unit | 31360-77010 (31360F), $57,502 | on its own 3-cushion bracket 31361 by the transaxle (rear), with the shift/select actuator 33960 ($38,863) bolted on the transaxle and the long clutch tube 31407C ($22,505) running forward along the tunnel to the clutch slave | pump: box reservoir with cap on top of a motor/pump block ~220 x 160 x 200 | M (rear), L (exact) |
| Transaxle oil-pump motor controller | G1167-77010 | rear compartment, low, left of centre: ~(x +2600, y -200, z 560) | ~120 x 90 x 30 | L |
| EPB actuator | 46300-77010 "Actuator Assy, Parking Brake W/Bracket" ($9,468) | motor + gear cable-puller box with two cables to separate mechanical parking calipers 4651A/4652A on the rear discs; mounted under the rear floor ahead of the rear axle: ~(x +2250, y +150, z 200) | ~250 x 110 x 90 | M (type), L (place) |
| EPB ECU | 89050-77010 ($7,039) | rear compartment left of centre: ~(x +2500, y -250, z 650) | ~130 x 100 x 35 | L |
| Active-spoiler ECU | 89750-77010 (not fitted with the fixed NBR wing) | rear compartment, right, low: ~(x +2900, y +450, z 650) | ~140 x 100 x 35 | L |
| Radiator-fan controllers | 89257-26020 x2 (89257B) | on each rear fan shroud (164378B/164379B) | ~90 x 60 x 30 finned | H |
| Condenser-fan controller | 89257-26020 (89257C) | on the condenser fan shroud, left front corner | same | M |
| Rear relay block | (harness 82161) with relays 85941/85912/85927/85916N, 89535A, 89551B, 28371 | rear compartment, right side (JP OM p.261: the luggage-room fuse box is behind a cover on the right side trim) | ~250 x 120 x 90 | M |
| Brake control power supply (ECB back-up) | 89680-33010 (+ cover F1971-77020) | rear compartment, upper right: ~(x +2400, y +500, z 800) | ~150 x 110 x 60 | L |
| Skid-control (VSC/ABS) ECU | 89540-77010/-77011 | inside the cabin, low at the front left (driver-side kick-panel area) per 84B717: ~(x +900, y -650, z 300) | ~150 x 110 x 35 | L |
| Yaw-rate sensors (2) | 89183A / 89183B | on the tunnel under the console between the seats | small | M |
| Airbag ECU | 89170-77020 (to 05/2012) / -77080 (from 06/2012) | on the centre tunnel between the seats, under the console: ~(x +1400, y 0, z 330) | ~150 x 90 x 50 | M |
| Front airbag (crash) sensors | 89173A RH / 89174A LH | on the front structure behind the fascia, either side: ~(x -800, y +/-450, z 450) | small | M |
| Network gateway | 89111-77010 | under the dash, driver (left) side near the column, low | ~120 x 90 x 30 | M |
| EPS ECU | 89650-77020 | on top of the steering-column support under the dash | ~140 x 100 x 35 | M |
| Junction blocks | 82730-77040/-77050 driver side (82730A), 82730-77020 passenger side (82730D) | left and right kick panels below the dash (the JP OM's driver- and passenger-footwell fuse boxes) | ~200 x 120 x 70 each, upright | H |
| A/C amplifier | 88650-77010 | on the blower case under the glovebox (passenger side) | ~150 x 100 x 30 | M |
| Battery current sensor | 28850-38010 | on the battery negative cable, luggage left | small | H |
RHD: the junction blocks keep their "driver side / passenger side" names (so they swap physically), the gateway and EPS
ECU follow the column, the master cylinder/stroke simulator move right; everything else is unchanged [EST M].

======================================================================
## 9. Front cross bracing
======================================================================

| Item | Evidence | Answer |
|---|---|---|
| The bar visible across the open engine bay | EPC 533354C "Front Fender Apron & Dash Panel": 53607A "Brace Sub-Assy, Front Suspension, Upper Center" (53607-0W010), a long tube with a gentle bend and flattened, drilled ends, bolted (2 bolts each, 91552-L1035) to brackets 53692 / 53693 "Bracket, Front Suspension Upper Brace" on the upper apron rails 53705/53706 "Member Sub-Assy, Front Apron To Cowl Side" [REV-EPC H]; TPI-Handling p.46: the performance rod is CFRP, the delta brace is an aluminium extrusion, together they tie "上下左右のメンバー" [OFF H]; photos: dark tube with polished end sleeves passing just in front of the throttle-motor domes (TMS 2009 tms130 per powertrain.md; LFA-servicing-48) [MEAS M] | It is ONE bar, the CFRP PERFORMANCE ROD = EPC 53607A (Toyota's parts name "front suspension upper centre brace"); chassis.md's separate "performance rod at z 450-650" and powertrain.md's "strut-tower brace" are the same part |
| Geometry | towers: front damper top pillow balls at (x +80, |y| 585, z 650) (chassis.md); domes front face x ~ -100 | CFRP tube Ø ~32 (black twill, clear-coated), ~1,150 long, bowed forward in plan; polished-aluminium end fittings Ø ~40 x ~80 with flattened tabs; ends at ~(x +20, y +/-560, z 740) on the apron-rail brackets, middle ~(x -130, y 0, z 760) [EST L from photos + EPC] |
| Strut-to-cowl braces | 53683 / 53684 "Bracket, Front Suspension Upper To Cowl Brace" RH / LH ($1,081 LH) | the upper apron rails run from the suspension-top area back to the cowl/dash; the brackets join them. No separate cowl brace bar is listed - the rails ARE the strut-to-cowl members [REV-EPC M] |
| Delta brace (aluminium extrusion) | TPI p.46 (name + material only; figure not viewable); EPC 512075: 51204-77010 "Brace, Front Side Member To Suspension Crossmember" (PNC 51214) and 51215 reinforcements x2; LFA-servicing-3 shows flat diagonal bars forming an X/triangle at the FRONT of the aluminium subframe between the front crossmember and the rack crossmember | most likely the triangulated flat-bar brace under the front of the subframe, tying the subframe's front cross member to the front side members: ~x -600...-250, |y| < 450, z ~ 150, flat extrusions ~60 x 8 [EST L-M] |
| Steering-column brace | TPI p.40: "カウル to ブレース" - a brace from the cowl to the column support in the column's vibration direction; the motor-reaction side is carried on an aluminium steering-support bracket on the dash panel | inside the cabin; belongs to the cockpit brief |

======================================================================
## 10. Front and rear crash structures
======================================================================

10.1 Front (EPC 522344A + LPN "front bumper bumper stay") 
| Layer (front to rear) | Part | Material / evidence | Size / position [EST L-M unless noted] |
|---|---|---|---|
| Fascia | 52119 "Cover, Front Bumper" (paint req.) | painted composite | nose at x -940 |
| Energy absorber | 52611-77010 "Absorber, Front Bumper Energy" (1 lb, $324) | moulded foam/resin block with ribs and pockets, full width of the beam | ~1,100 x 120 x 70, x -930...-870, z 270-390 |
| Bumper beam | 52131-77010 "Reinforcement, Front Bumper" (20.5 lb shipping, $1,349) with two upright brackets on top for the upper centre retainer 52521 | material NOT published; a straight closed-section beam; the ~9 kg shipping weight suits an aluminium extrusion (~4.5 kg/m) rather than CFRP [EST M]; official-sources.md's "aluminium" is an inference | ~1,150 long (y +/-575), section ~100 H x 60 D, front face x ~ -870, centre z ~330 |
| Crash boxes (2) | 52011-77010 RH / 52012-77010 LH "Arm Sub-Assy, Front Bumper" (6.5 lb shipping each, $204) | CFRP: Lexus UK "That at the front is made of CFRP" [OFF H]; Toyota Industries 3D-woven "3D-CFRP" crash box with fibres through the thickness, 1.5x through-thickness energy absorption [REV MONOist H]; EPC draws a long rectangular tube with a mid-height web and a 4-bolt rear flange (bolts 52217 "Bolt, Body Mounting" x4) | ~310 long x 110 H x 90 W, x -810...-500, y +/-420, z 280-390; rear flange on the front side members 57110/57120 |
| Front frame above | 53208-77010 "Support Sub-Assy, Hood Lock" ($1,840) | ladder frame (upper bar with latch, lower bar, three posts) closing the nose above the beam | x ~ -800, z 420-680 |
| Towing eye | screw-in eye into the LEFT end of the beam/box behind the cover at (x -930, y -420, z 330) (exterior-front.md) | consistent with the box at y -420 | |

10.2 Rear (EPC 522607A + LPN "rear bumper bumper stay")
| Layer | Part | Material / evidence | Size / position |
|---|---|---|---|
| Fascia | 52159 cover + 52151 upper extension + side/centre extensions | painted composite | tail x ~3565 |
| Beam with crash stubs | 52023-77010 "Reinforcement Sub-Assy, Rear Bumper" (16.2 lb shipping, $1,409): EPC draws a straight closed box-section beam whose ends turn forward as short box stubs, each bolted with 2 bolts + nuts (90105-08264 / 94151-80841) to the body's rear frame 61660 | extruded aluminium: Lexus UK "that at the rear from extruded aluminium" [OFF H]; the crash boxes are integral with this sub-assembly (no separate crash-box part number exists) [REV-EPC M] | beam ~1,200 long (y +/-600), section ~100 H x 60 D at x ~ +3420...+3480, z ~ 420-520; stubs ~150 long forward to x ~ +3270 |
| "Bracket, Rear Bumper Arm Mounting" RH/LH | 52175-77010 / 52176-77010 (0.5 lb, $23) | small L-brackets that locate the bumper cover's arms on the beam ends - NOT crash boxes (official-sources.md's "crash boxes 52175/52176" is wrong) | at the beam ends |
| Towing-eye bosses | 51965-77010 RH / 51966-77010 LH "Retainer, Rear Hook" | brackets at the beam ends; the screw-in eye goes through the cap at (y +560, z ~470) | |
| Bumper bar plate | 52179-77010 "Plate, Rear Bumper Bar" ($2,226) | curved plate under the exhaust surround | x ~3480, z ~200 |

======================================================================
## Resolved contradictions
======================================================================
(Only those touching this assignment; the packaging, exterior-surface and badge/plaque conflicts belong to
supplement-1.md, supplement-2.md and supplement-4.md. No other file was edited.)

| # | Conflict | Correct value | Evidence | Wrong / incomplete value is in |
|---|---|---|---|---|
| 1 | Front crash structure: CFRP crash boxes vs "aluminium bumper beam 52131 on crash arms 52011/52012" | Both parts exist and do different jobs: the crash boxes ARE the "Arm Sub-Assy, Front Bumper" 52011/52012 and are 3D-woven CFRP; the beam 52131 in front of them is a separate closed-section beam whose material is not published (aluminium extrusion likely from its ~9 kg shipping weight) | Lexus UK 2009 release ("That at the front is made of CFRP; that at the rear from extruded aluminium"); MONOist (Toyota Industries 3D-CFRP crash box); EPC 522344A; LPN weights | official-sources.md states the beam is aluminium as fact (it is an inference) and calls the CFRP boxes "crash arms"; exterior-front.md / chassis.md are right about the boxes |
| 2 | Front air-cooled oil cooler: one core behind the central intake vs one ahead of each front wheel | Two POSITIONS, one ahead of each front wheel; single-cooler cars carry only the RIGHT one (15700-45010), "twin oil cooler" cars add the LEFT one (15700-45030). The central intake feeds the engine air boxes via duct 53207 | EPC 151790B (single-cooler inset), LPN option text "(1-RADIATOR)" on pipe 15768-45020, OM77021U p.56/p.110, WIKI-JA note, EPC 522344A/176969B duct chain | exterior-front.md (single central core); powertrain.md (two coolers on every car) |
| 3 | Engine oil capacity 13.5/14.5 vs 16/17 L | Both are official and measure different things: TOTAL oil in the engine 13.5 L (single cooler) / 14.5 L (twin) [OM77021U p.110, OM77029U p.50, "not the amount of oil required for an oil change"]; oil-CHANGE reference amount 16.0 / 17.0 L [OM77006U p.360, "Amount of oil required for an oil change (reference)"]. Twin cooler = +1.0 L in both | OM texts quoted | powertrain.md's "~16/~17 L" from a forum sheet is the oil-change figure, not total capacity |
| 4 | Radiator fans: 88590-77020 "Blower assy w/shroud" one per radiator vs 16360-45010 x2 | Radiator fans = "Fan Assy, W/Motor" 16360-45010 x2 (one per rear radiator, puller, 7 blades, controller 89257B each). 88590-77020 is the A/C CONDENSER fan in the left front corner (EPC group "Heating & Air Conditioning - Cooler Piping", sheet 87B731A) | EPC 164378B/164379B, 87B731A; LPN | powertrain.md |
| 5 | Radiator geometry: inclined 45-60 deg, centre (3200, +/-620, 480) vs "two upright cores" | Upright cores, face roughly transverse (air flows rearward), toed ~10-20 deg [EST]; centre ~(3200, +/-690, 560) [EST L]; fed from the shoulder scoops by upper shroud -> lower plenum; fans behind | EPC 164378B/164379B (vertical side members, top/bottom tanks, vertical support frame, brace rod) | powertrain.md (45-60 deg tilt had no source) |
| 6 | Rear-corner openings | Large trapezoid hexagonal mesh = radiator outlet "Grille, Radiator, Lower" 53127/53128; small black-framed trapezoid = heat-tunnel / exhaust-heat outlet duct "Extension Sub-Assy, Rear Bumper Side" 52106/52107 (OM "bezels in the radiator grilles", hot; LINT-TF2 "twin heat ports below the tail lamps"); lower band mesh = 53103/53104; rear fog lamp(s) are in the LOWER band (fog-lamp cars use lamp units 81480/81490 in the apertures that hold the back-up lamps 81670/81680 on US cars; "Cover, Fog Lamp" 81481/81482 are the bezels round those lamps) | EPC 522607A, OM77021U p.79 (illustration), JP OM p.7, p.222, LINT-TF2 | powertrain.md (calls the large meshes the heat ports and the bezel a reflector); exterior-side-rear.md (bezel "or fog lamp") |
| 7 | Exhaust tips: Ø 85-90 vs 92-97; centres +/-62 at z 330 / 240 vs +/-70 at z 378 / 286 | Upper pair y +/-70; vertical step 92; upper z ~365, lower z ~273 (+/-15); bright outer ring OD ~100-105 (model 102), dark inner tube ~80-85 | T_6825 measured against the back-up lamps (1.41-1.43 mm/px), section 6.4 | powertrain.md (spacing, heights, Ø); exterior-side-rear.md (Ø slightly small; heights ~13 mm high) |
| 8 | Exhaust surround: "dark satin metallic" cup vs "dark CFRP venturi shroud" | Dark-grey satin, no visible weave; substrate unpublished (part 52108-77010 "Extension Sub-Assy, Rear Bumper, Center") | T_6825, LFA-servicing-13, EPC | powertrain.md (CFRP unsupported) |
| 9 | Exhaust bypass actuator: vacuum or electric | VACUUM: "Actuator Assy, W/Bracket" 17230-45010 with spring 17338, "Tank, Vacuum Surge W/Bracket" 25729-45010 and a long vacuum line "Hose, Air, No.1" 17341-45040 from the engine | EPC 176919A + LPN | powertrain.md ("not published") |
| 10 | Sub-mufflers exist? | Yes: "twin sub-mufflers" after the catalysts (LINT-TF), welded into the front-pipe assembly 17410-45200 (26.8 kg) - hence no separate EPC number | LINT-TF; EPC 176919A | none wrong; clarifies official-sources.md's "front pipe + tail silencer only" |
| 11 | Front cross bar: CFRP strut-tower brace at x ~-150, z ~760 vs CFRP performance rod x -350...+200, z 450-650 | One bar: EPC 53607A "Brace Sub-Assy, Front Suspension, Upper Center" = the CFRP performance rod, Ø ~32 tube with polished Al ends, bowed forward, ends ~(+20, +/-560, 740), middle ~(-130, 0, 760). The aluminium-extrusion "delta brace" is a separate, low brace under the front of the subframe | EPC 533354C, TPI-Handling p.46, photos | chassis.md (height range, and implies the rod is low) |
| 12 | Front-fender vents: none vs "vertical exit slot behind the wheel (seal 53882)" | No vent: 53882 is "Seal, Front Fender Main" ($7.43), a long seal strip at the fender's rear edge; the vertical line in the drawing is that flange | LPN "hood front fender" group; EPC 533347C | official-sources.md |
| 13 | Bonnet vents: symmetric pair vs "one forward-left of centre, one rear-centre" | Symmetric RH/LH pair ("Grille Assy, Radiator" 53100 RH / 53110 LH); the staggered look is the EPC perspective | LPN names; OM77021U p.79 illustration S201-10L | official-sources.md (exact x/y: see supplement-2.md) |
| 14 | Tunnel exhaust pipes: z 220-320 vs z ~190; torque tube above | Two Ø ~60 pipes side by side (y +/-55) at z ~230 +/-40 directly under the torque tube | stacking [OFF global.toyota]; floor-cover underside z ~125 + shield + pipe radius -> >= ~190; tube bottom (axis ~385-425 minus ~52) -> <= ~330 | both files give plausible bounds; use 230 |
| 15 | Battery 48 Ah vs 56 Ah; position | S75D31R, 12 V, 56 Ah (5 HR) per OM77021U p.112; 48 Ah is the alternative rating Lexus UK quotes (the 2012 brochure prints both, per supplement-2.md); in the luggage room on the LEFT under a cover (JP OM p.246) | OM texts | powertrain.md (48 Ah, centred "over the back axle" with no side); see also supplement-1.md section 11 |
| 16 | Rear crash boxes 52175/52176 | 52175/52176 are 0.5-lb "Bracket, Rear Bumper Arm Mounting"; the extruded-aluminium crash function is in the beam sub-assembly 52023 (forward-turned box ends) | EPC 522607A, LPN | official-sources.md |
| 17 | Minimum ground clearance (underbody) | Standard car 110 mm (US supplement "Minimum Ground Clearance") / 115 mm (JP/EU "minimum running ground clearance") - different definitions; NEW: Nürburgring Package 100 mm (OM77029U p.48, "minimum ground clearance is lowered", p.36) | OM77021U p.108, OM77029U p.48 | for the standard car see supplement-2.md section 4 |

======================================================================
## Part list
======================================================================
(New entries, or corrections (marked CORR) to entries in the other files. Ids kebab-case; zone: exterior / interior /
engine-bay / underbody / chassis.)

| id | name | category | zone | visible assembled | description | key facts |
|---|---|---|---|---|---|---|
| oil-cooler-air-rh | Air-cooled oil cooler, right | cooling | engine-bay | no (through mesh) | Plate-fin cooler ahead of the right front wheel that cools the hot crankcase scavenge oil. Fitted to every car. | 15700-45010; ~160x300x50; behind the right side intake |
| oil-cooler-air-lh | Air-cooled oil cooler, left (twin-cooler cars) | cooling | engine-bay | no | Second cooler ahead of the left front wheel on "twin oil cooler" cars; adds 1.0 L of oil. | 15700-45030; fed across the nose by pipe pair 15768-45010 |
| oil-cooler-hot-air-shrouds | Oil-cooler hot-air shrouds | cooling | engine-bay | no | Ducts behind the coolers that carry the heated air away into the wheel wells. | 17931 (RH), 17932 (LH) |
| oil-cooler-lines | Oil-cooler hoses and pipes | cooling | engine-bay | no | Steel/rubber lines between the engine scavenge circuit and the front coolers. | 15777/15779 hoses, 15768 pipe(s) |
| oil-cooler-vbank | V-bank liquid oil cooler | cooling | engine-bay | no | Stacked-plate oil-to-coolant cooler inside the vee under a cast cover. | 15710-45060 (7 plates) + cover 15721 |
| ac-condenser | A/C condenser with receiver-dryer | HVAC | engine-bay | no | Refrigerant condenser in the left front corner, behind the left side intake. | 88460-77030 + dryer 88474 |
| ac-condenser-fan | Condenser fan with shroud | HVAC | engine-bay | no | Electric puller fan and shroud behind the condenser, with its own controller. | 88590-77020 (8.5 kg ship), motor 87105, controller 89257-26020 |
| ac-refrigerant-lines | Refrigerant lines | HVAC | engine-bay | no | Discharge, suction and liquid lines linking compressor, condenser and evaporator. | 88711, 88712, 88706 A/B, 88707 |
| hvac-unit | Heater/evaporator unit | HVAC | interior | no | Central climate box under the dash holding the evaporator, heater core and doors. | 87050-77020; ~520x300x260 |
| hvac-blower | Blower with cabin filter | HVAC | interior | no | Squirrel-cage fan module on the passenger side that feeds the HVAC unit. | 87130-30811 / -77020; filter 87139 |
| hvac-ducts | Defroster, face and foot ducts | HVAC | interior | no | Ducts from the unit to the windscreen slot, side windows, registers and footwells. | 55950, 55971/55972, 55843-55845, 87201 x3 |
| heater-pipe | Heater water pipe | HVAC | engine-bay | partly | Steel pipe from the engine water inlet to the heater core through the dash. | 87208 + hose 87245 |
| ac-amplifier | A/C amplifier (climate ECU) | electrical | interior | no | Controls the climate system; clipped to the blower case. | 88650-77010 |
| radiator-fan (CORR) | Radiator fan with shroud (x2) | cooling | chassis | through mesh | 7-blade electric puller fan behind each rear radiator. | 16360-45010 x2, motor 16363, controller 89257B |
| radiator-ducting | Radiator upper shroud and lower plenum (x2) | cooling | chassis | no | Ducts that bring shoulder-scoop air down to the face of each rear radiator. | 16811/16821 upper, 16831/16835 lower |
| radiator-rear-shroud-guide | Rear shroud and air guide No.1 (x2) | cooling | chassis | no | Mouldings behind each fan that turn the hot air out through the rear-corner mesh. | 16841/16845, 16593/16595 |
| radiator-support | Radiator support frame and brace (x2) | cooling | chassis | no | Rectangular frame on rubber cushions that holds each upright radiator. | 53210/53220, brace rod 53016, lower support 53028 |
| radiators (CORR) | Rear radiators (x2) | cooling | chassis | through mesh | Two UPRIGHT radiators in the rear corners. | 16400-45190 RH / -45200 LH; core ~330x420x36 [EST] |
| coolant-pipes-long | Long coolant pipes (x2) | cooling | underbody | no | Aluminium feed and return pipes along the sills from the engine to the rear radiators. | 16578 (feed), 16579 (return); Ø ~38; ~3.1 m |
| coolant-crossover | Rear coolant crossover pipes | cooling | chassis | no | Pipes behind the transaxle joining the two radiators and the reserve-tank line. | 16560, 16580 |
| coolant-reserve-tank | Coolant reserve tank with remote filler | cooling | engine-bay | yes | Translucent tank at the left rear of the bay; cap on a separate neck. | 16470-45050, neck 16897, cap 16475 |
| water-inlet-thermostats | Water inlet housing with twin thermostats | cooling | engine-bay | no | Housing at the back of the engine with two wax thermostats feeding the pump. | 16320; thermostats 90916-03146 x2 |
| heat-port-ducts | Rear heat-port ducts (x2) | cooling | exterior | yes | Small trapezoid ducts inside the rear radiator meshes that vent the underbody heat tunnel. | 52106/52107; ~90x95; get hot |
| radiator-outlet-mesh (CORR) | Rear radiator outlet meshes (x2) | cooling | exterior | yes | Large hexagonal meshes under the tail lamps through which the radiator air leaves. | 53127/53128 "Grille, Radiator, Lower" |
| rear-lower-band-mesh | Rear lower band meshes (x2) | body | exterior | yes | Diamond mesh strip above the diffuser carrying the lower lamps. | 53103/53104 |
| rear-fog-lamp | Rear fog lamp (JP/EU) | lighting | exterior | yes | Fog lamp in the right lower-band aperture on fog-lamp markets (back-up lamp there on US cars). | lamp unit 81480 (RH) / 81490 (LH) |
| heat-tunnel | Underbody heat tunnel | cooling | underbody | no | Full-length channel along the spine that scavenges exhaust heat and exits at the heat ports. | LINT-TF2 |
| front-undertray | Front undertray | aero | underbody | from below | Large flat panel from the bumper lip to behind the front axle with an access hatch. | 51410-77010; ~20 fasteners |
| undertray-no2 | Under cover No.2 | aero | underbody | from below | Small panel under the clutch / counter-gear housing. | 51442-77010 |
| side-floor-covers | Side floor under covers (x2) | aero | underbody | from below | Long flat covers between tunnel and sills that kick up at the rear. | 51453 RH / 51454 LH; 17 fasteners each |
| tunnel-x-plates | Tunnel closing X-plates and braces | structure | underbody | from below | Lattice plates and flat braces that close and stiffen the centre tunnel from below. | 58225, 58217, 57543, 57545 |
| rear-under-braces | Rear under braces | structure | underbody | from below | Transverse and diagonal bars under the rear subframe. | 51297, 51298 |
| floor-heat-insulators | Floor and tunnel heat insulators | thermal | underbody | no | Foil-faced shields lining the tunnel and floor above the exhaust. | 58151-58156, 58221, 58223 |
| muffler-heat-shields | Main-muffler heat shields | thermal | underbody | from below | Shields round and above the titanium silencer. | 58327, 58328, 58329, 58322 |
| exhaust-front-pipe | Exhaust front pipe with catalysts and sub-mufflers | exhaust | underbody | no | Twin pipes from the manifolds to the silencer with one catalyst and one sub-muffler per bank. | 17410-45200; 26.8 kg ship |
| exhaust-vband-clamps | Manifold joint clamps | exhaust | underbody | no | Clamped flange joints between each manifold and the front pipe. | 17452, 17453, gaskets 17451 |
| main-silencer (CORR) | Titanium main silencer with tail pipes | exhaust | underbody | partly | Transverse multi-chamber silencer behind the transaxle with a bypass valve and three tips. | 17430-45260; ~760x260x200 [EST] |
| exhaust-valve-actuator | Silencer bypass-valve actuator | exhaust | underbody | no | Vacuum diaphragm that opens the silencer bypass above 3,000 rpm. | 17230-45010, spring 17338 |
| exhaust-vacuum-tank | Vacuum surge tank and line | exhaust | underbody | no | Reservoir and long line that supply vacuum to the valve actuator. | 25729-45010; hose 17341-45040 |
| exhaust-hangers | Exhaust hangers (x4) | exhaust | underbody | no | Rubber isolators holding the front pipe and silencer. | 17566-45020 x2, 17566-64010 x2 |
| exhaust-surround (CORR) | Exhaust surround | body | exterior | yes | Dark-grey satin cup with three round openings around the tips. | 52108-77010; ~330 wide at top |
| dry-sump-tank (CORR) | Dry-sump oil tank / separator | lubrication | engine-bay | partly | Tall baffled tank with cyclone separator at the right rear of the bay. | 12270-45011; ~200x130x380 [EST] |
| engine-fuse-box | Engine-room fuse and relay box | electrical | engine-bay | yes | Main under-bonnet fuse/relay block against the right inner fender. | harness 82111, lid 82662A; contains "D/C CUT" fuse |
| brake-reservoir | Brake-fluid reservoir | brakes | engine-bay | yes | Remote reservoir at the left rear of the bay feeding master cylinder and actuator. | 47220-77010 |
| ecb-actuator | ECB brake actuator | brakes | engine-bay | partly | Hydraulic block of the electronically controlled brake system. | 44050-77010 |
| brake-booster-pump | Brake booster pump with accumulator | brakes | engine-bay | yes | Electric pump that supplies brake pressure (no vacuum booster). | 47070-77010 |
| stroke-simulator | Brake stroke simulator and master cylinder | brakes | interior | no | Pedal-feel simulator and master cylinder on the dash at the driver's pedals. | 47270-77010 |
| horns | Horns (x3) | electrical | engine-bay | no | High, extra-high and low-pitched horns behind the front fascia. | 86510-77010, 86510-77020, 86520-77010 |
| secondary-air-pumps | Secondary-air pumps and switching valves (x2) | emissions | engine-bay | no | Electric pumps and head-mounted valves that inject air for cold-start emissions. | 17600 x2, valves 25710 / 25720 |
| pump-drive-housing | Pump-drive ("balance-shaft") housing | engine | engine-bay | no | Rear gear/chain drive from the crank to the oil and water pumps. | 11517-45010, gear 13603 |
| washer-jar | Washer jar and pumps | electrical | chassis | no | Washer reservoir ahead of the left rear wheel, filled through the fuel-filler door. | 85330, pump 85310, filler 85301 |
| battery (CORR) | Battery and tray | electrical | interior (luggage) | under cover | 12 V battery on the left of the luggage room. | S75D31R 56 Ah (5 HR); 306x173x225; tray 74410 |
| engine-ecus | Engine ECUs (x2) | electrical | engine-bay | no | Main and sub engine computers at the front of the bay. | 89660 + 89660A |
| tcm | Transmission ECU | electrical | interior (luggage) | no | Controls the ASG; in the rear compartment. | 89535-77020 |
| asg-pump-driver | ASG pump-motor driver | electrical | interior (luggage) | no | Power driver for the ASG hydraulic pump motor. | 89551-77010 |
| asg-hydraulic-unit | ASG hydraulic power unit and actuator | transmission | chassis | no | Electro-hydraulic pump with reservoir plus shift/select actuator on the transaxle; clutch line to the front. | 31360-77010, 33960-77010, tube 31407 |
| epb-actuator | Electric parking-brake actuator | brakes | underbody | no | Motor cable-puller that applies the separate rear parking calipers. | 46300-77010; calipers 4651A/4652A |
| rear-ecus | Rear ECUs (EPB, spoiler, oil-pump controller, ECB power supply) | electrical | interior (luggage) | no | Control units grouped in the rear compartment. | 89050, 89750, G1167, 89680 |
| rear-relay-block | Rear relay/fuse block | electrical | interior (luggage) | under cover | Luggage-room fuse/relay block behind the right side trim. | harness 82161 |
| cabin-ecus | Cabin ECUs (airbag, skid, gateway, EPS) and junction blocks | electrical | interior | no | Computers and junction blocks under the dash and on the tunnel. | 89170, 89540, 89111, 89650, 82730 x2 |
| performance-rod (CORR) | Front performance rod | structure | engine-bay | yes | CFRP tube across the bay tying the two front suspension tops. | 53607-0W010; Ø ~32; Al end fittings |
| delta-brace | Delta brace | structure | underbody | from below | Aluminium-extrusion brace tying the front subframe to the side members. | TPI p.46; likely 51204-77010 [EST] |
| apron-rails | Upper apron-to-cowl members (x2) | structure | engine-bay | partly | Aluminium rails from the nose frame over the suspension tops to the cowl. | 53705 / 53706; brackets 53683/53684, 53692/53693 |
| front-crash-boxes (CORR) | Front crash boxes (x2) | structure | chassis | X-ray | 3D-woven CFRP tubes behind the bumper beam that crush in a frontal impact. | 52011 / 52012; ~310 long, y +/-420 |
| front-bumper-beam (CORR) | Front bumper beam | structure | chassis | X-ray | Closed-section beam ahead of the crash boxes; material unpublished. | 52131-77010; ~1,150 long |
| front-energy-absorber | Front energy absorber | structure | chassis | X-ray | Moulded absorber in front of the bumper beam. | 52611-77010 |
| hood-lock-support | Nose frame (hood-lock support) | structure | chassis | partly | Ladder frame at the nose carrying the bonnet latch and horns. | 53208-77010 |
| rear-bumper-beam (CORR) | Rear bumper beam with crash stubs | structure | chassis | X-ray | Extruded-aluminium beam whose forward-turned ends act as crash boxes. | 52023-77010; ~1,200 long; z ~420-520 |

======================================================================
## Reference images
======================================================================
| URL | Shows | View | Resolution | Measurement use |
|---|---|---|---|---|
| https://epc.partsbooster.com/schemas/toyota/b988cc38c4aba8f9ee29123c0dcf04b2.png | EPC 151790B: both air-cooled oil coolers, hot-air shrouds, twin pipe pair, "Single Oil Cooler" inset | iso | 1592x1099 | topology, shapes |
| https://epc.partsbooster.com/schemas/toyota/076ac14c249b295fcfae13a2c61d0dda.png | EPC 151789A: dry-sump tank 12270, dipstick, level sensor, oil pipes | iso | 1592x1099 | tank shape |
| https://epc.partsbooster.com/schemas/toyota/a55c480fa145c23cd47fb249f8fe0e92.png | EPC 164377A: long coolant pipes 16578/16579, radiators RH/LH, crossover pipes | iso | 1592x1099 | pipe topology |
| https://epc.partsbooster.com/schemas/toyota/27450baae3050c480ebc647eef960149.png | EPC 164378B: RH radiator, fan, shrouds, air guide, support frame | iso exploded | 1592x1099 | radiator stack |
| https://epc.partsbooster.com/schemas/toyota/80f37b7f0ad45b0790e5b6e4a6d514f3.png | EPC 164379B: LH radiator set | iso exploded | 1592x1099 | radiator stack |
| https://epc.partsbooster.com/schemas/toyota/f63fbbc2104eff0ad5c97da339f26c56.png | EPC 87B731A: condenser, condenser fan 88590, refrigerant lines + locator (left front) | iso + locator | 1592x1099 | condenser side |
| https://epc.partsbooster.com/schemas/toyota/9708b430f326425130896fd76370fc40.png | EPC 87B679B: HVAC unit, evaporator, blower, filter, amplifier | iso | 1592x1099 | HVAC boxes |
| https://epc.partsbooster.com/schemas/toyota/cf96ac869b35d1cb72b89ad7552e7d0f.png | EPC 176919A: front pipe with catalysts, silencer, vacuum actuator and tank, hangers | iso | 1592x1099 | exhaust layout |
| https://epc.partsbooster.com/schemas/toyota/3af756108d8f6fdcfb71f8bb6150ee37.png | EPC 512076C: front undertray, cover No.2, side floor covers + locator | iso + locator | 1592x1099 | panel outlines |
| https://epc.partsbooster.com/schemas/toyota/32625af7603ce9133c0c9623577a733f.png | EPC 583981C: floor pan, X-lattice tunnel plates, rear frame 61660 | iso | 1592x1099 | tunnel plates |
| https://epc.partsbooster.com/schemas/toyota/edffc7ff53250da988cfd952886c361c.png | EPC 583982B: floor and muffler heat insulators | iso | 1592x1099 | shields |
| https://epc.partsbooster.com/schemas/toyota/f2492097f85186a5e40ede9002631973.png | EPC 522607A: rear bumper, radiator meshes, heat-port ducts, lamp bezels, W/ and W/O rear-fog lamp units, rear beam | iso | 1592x1099 | rear openings, beam |
| https://epc.partsbooster.com/schemas/toyota/a4b15be9c663c120e11e0e7861d6b97e.png | EPC 522344A: front bumper, absorber, beam 52131, CFRP crash boxes 52011/52012, intake duct 53207 | iso | 1592x1099 | front crash stack |
| https://epc.partsbooster.com/schemas/toyota/e9359dcfea509a63d6496a3a5b8e951c.png | EPC 533354C: nose frame, apron rails, performance rod 53607, dash panel | iso | 1592x1099 | bracing |
| https://epc.partsbooster.com/schemas/toyota/9acfa0d90f80684af0d203ec58bb5882.png | EPC 84B722: two engine ECUs, engine-room R/B, sensors (locator) | locator | 1592x1099 | ECU places |
| https://epc.partsbooster.com/schemas/toyota/ffea20dbb98d30caa1ee0104f95a2c8d.png | EPC 84B889: rear ECUs, rear R/B, fan controllers (locator) | locator | 1592x1099 | rear ECU places |
| https://epc.partsbooster.com/schemas/toyota/311c0ba473217b94c33598af7b18b756.png | EPC 84B786A: engine-room R/B position (top view) and layout | top + plan | 1592x1099 | fuse-box side |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2014/03/LFA-servicing-3-scaled.jpg | underbody from below, front pipe removed: manifold flanges, sump, subframe, X-brace, side covers, tunnel foil, coolant pipes into the sills | from below, looking forward | 2560x1709 | layout (perspective) |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2014/03/LFA-servicing-2-scaled.jpg | underbody oblique with front undertray off: subframe, rack, sump, heat-wrapped pipes, side covers, rear X-brace | oblique from below | 2560x1709 | qualitative |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2014/03/LFA-servicing-13-scaled.jpg | rear 3/4 on a lift: radiator mesh with heat-port bezel, lower band, back-up lamp, tips, diffuser, silver muffler shield | rear 3/4 low | 2560x1709 | qualitative |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2014/03/LFA-servicing-48-scaled.jpg | engine bay: performance rod, throttle domes, builder plate, brake reservoir, ECB block, booster pump, cowl trumpets | 3/4 from the front | 2560x1709 | qualitative |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6825.jpg | official rear view: tips, surround, meshes, bezels, lamps | rear elevation | 3000x2400 | GOOD for rear-face measurement |
| https://manual.lexus.jp/pdf/lfa/LFA_OM_JP_M77001J_1_1012.pdf (p.7, 238-246, 260-262) | rear fog position; engine-room map; reserve tank, reservoir, washer filler, battery, fuse boxes | photos with highlights | PDF | side/location of furniture |
| https://assets.sia.toyota.com/publications/en/om-s/OM77021U/pdf/11LFA_OM77021U_101207.pdf (p.79) | hot bonnet grilles, radiator-grille bezels and tips highlighted | rear 3/4 + front 3/4 | PDF | identification |
| https://upload.wikimedia.org/wikipedia/commons/3/3d/Lexus_LFA_006.JPG | rear 3/4 from above: left radiator mesh and bezel | rear 3/4 high | 1280x720 | qualitative |

======================================================================
## Gaps and estimates
======================================================================
- TPI-Handling (Toyota press book) figures for the performance rod / delta brace (p.46), under braces (p.45), full-flat
  underbody and rear diffuser (p.48) could not be viewed (PDF only on web.archive.org; text read). They would fix the
  delta-brace shape, the brace layout and the diffuser kick-up. Next step: open p.45-48 in a browser.
- Which cars have the twin air-cooled oil cooler: not stated in any source (both supplements list both capacities; no
  configurator or JP equipment option). [EST L] destination/hot-climate fit.
- Oil-cooler, condenser and radiator core sizes, radiator toe angle and exact centres: [EST L] from EPC proportions and
  shipping weights; no dimensioned source.
- Which long coolant pipe (16578 feed / 16579 return) runs along which sill: not readable; feed-on-right is [EST L].
- Main-silencer dimensions, valve position and the vacuum tank place: [EST L].
- Secondary-air pump locations, EPB actuator location, skid-control ECU location: only Toyota locator sketches or nothing; [EST L].
- Exhaust surround substrate (composite vs metal) and the rear-beam / front-beam materials: not published.
- Rear fog lamp on LHD European cars: left, right or both lower-band lamps, and whether those units combine fog and
  reversing functions, not documented (JP manual shows the right-hand lamp).
- Identity of the two black conical "trumpets" at the rear corners of the engine bay: not found.
- Heat-tunnel geometry between the tunnel and the rear heat ports: [EST L].
- LPN "Item Weight" values are shipping weights (packaging included); used only as size hints.
- Not re-verified here: the 2012 brochure scan (lfa-registry.com) - its TLS certificate has expired and it could not be
  fetched in this session; brochure facts above are quoted via supplement-2.md / exterior-side-rear.md.
