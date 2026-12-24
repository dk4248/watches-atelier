# LEXUS LFA (LFA10, 2010-2012): SUPPLEMENT 1 - MASTER PACKAGE HARD POINTS (cowl, engine, seats, tank, transaxle in ONE frame)

STATUS: complete for Assignment 1 (2026-10-25). Section 12 is the single master hard-point set.

## Conventions
- mm, kg, degrees. Vehicle frame (OEM body grid): origin on the ground, on the car's centre plane, directly below the
  FRONT axle centreline; +X REARWARD (rear axle x = +2605, nose x = -940, tail x = +3565), +Y to the driver's RIGHT,
  +Z UP; kerb weight, standard ride height. LHD car described; RHD notes where relevant.
- Tags: [OFF] Lexus/Toyota (site, release, press book, owner's manual, EPC artwork); [REV] journalist/encyclopedia/
  auction/forum/parts reseller; [MEAS] measured from an image or derived (arithmetic shown); [EST] engineering
  estimate (basis stated). Confidence H/M/L.
- This file answers the 11 package questions of Assignment 1 and resolves the cross-file contradictions that touch
  them. It does NOT edit the other briefs; where a brief holds a wrong value it is named in "Resolved contradictions".

## Sources (primary first)
| Key | Source | URL |
|---|---|---|
| SUPP | [OFF] Lexus LFA Owner's Manual Supplement OM77021U (USA/Canada, 128 pp, file code 101207). p.21 seat ranges, p.23 steering ranges, p.38 torque tube / front counter gear figure, p.98-99 battery under a cover in the luggage area, p.100 clearance angles, p.108 dimension drawing S401-01 (VECTOR artwork), p.112 battery S75D31R 12V-56AH | https://assets.sia.toyota.com/publications/en/om-s/OM77021U/pdf/11LFA_OM77021U_101207.pdf |
| S401 | [OFF] the p.108 drawing itself, read as vector paths (pdftocairo -svg to stdout, parsed in memory; nothing saved). Side view: front-axle extension line u = 131.38 pt, rear axle 269.87 pt, ground line v = 406.53 pt -> 18.810 mm/pt (wheelbase). Front view: centre line u = 106.8 pt, ground v = 301.79 pt, same scale (roof check 64.79 pt x 18.81 = 1,219 mm vs 1,220 official) | (PDF page 110 of SUPP) |
| TMC09J | [OFF] Toyota release (JP) 21 Oct 2009: occupants "at the centre between the front and rear axles and close to the left-right centre", "driving position near the vehicle centre of gravity"; oil and water pumps placed at the REAR of the engine; transmission and fuel tank AHEAD of the rear axle; radiators and fans BEHIND it; 'front-midship' | https://global.toyota/jp/detail/1304060 |
| TPI | [OFF] Toyota "Press Information 2009 LEXUS LFA" (A3 press book), only chapter p.31-48 "Handling" is archived: Ø360 steering wheel, 28 mm flat bottom, rack 4-point rigid mount, 4 powertrain mounts (2 engine, 2 transaxle) figure. The packaging chapters (p.6-8 運動性能パッケージング, p.9-10 空間パッケージング, p.11-12 動力性能パッケージング) are NOT archived (CDX checked 2026-10-25) | https://web.archive.org/web/20100705010039/http://www2.toyota.co.jp:80/jp/tech/new_cars/lexus/lfa/pdf/p31_p48.pdf ; index listing the chapters: https://web.archive.org/web/20091024035800/http://www2.toyota.co.jp:80/jp/tech/new_cars/lexus/lfa/index.html |
| T75-DT | [OFF] Toyota 75-year history, drivetrain item 1-13: side-view drivetrain figure (supplement_img62.jpg, 455 x 131), mount layout plan figure (supplement_img64.jpg, 336 x 146) | https://www.toyota.co.jp/jpn/company/history/75years/data/automotive_business/products_technology/technology_development/drive_train/details_window.html#supplement113 |
| EPC | [OFF artwork via REV mirror] Toyota EPC sheets (Megazip/partsbooster PNGs), US LFA10L: Cowl Panel & Windshield Glass (illus. 552558A) 7a75a18eabe90adc7aef0aef111ce0b7; Front Fender Apron & Dash Panel (533354C) e9359dcfea509a63d6496a3a5b8e951c; others named in the sections | https://epc.partsbooster.com/schemas/toyota/<hash>.png (index: https://www.megazip.net/parts/lexus/diagrams/lfa/lfa10-lfa10l_fcrafa-us-1lrgue-asg-6f-usa) |
| LUK-PH | [OFF] Lexus UK press photos: T_6827 true plan view (2560 x 2048), T_6824 front (raised camera), TPC-2015-light-2 side; LFA-servicing-3 front underbody (TMG Cologne 2014) | https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6827-scaled.jpg ; .../2011/10/T_6824-scaled.jpg ; .../2015/05/Lexus-LFA-TPC-2015-light-2-scaled.jpg ; .../2014/03/LFA-servicing-3-scaled.jpg |
| CW09 | [REV] Car Watch, Tokyo Motor Show 2009 report: tms143/144 captioned "LFAのパワートレーンのカットモデル。トランスミッションがリア（写真では右側）にある" (LFA powertrain cut model, transmission at the rear); the separate "LFAをモチーフとした1/1オブジェ ... ミラノサローネに出品されたもの" (1:1 objet shown at the Milan Salone) is a different exhibit | https://car.watch.impress.co.jp/docs/event_repo/2009tokyo/323349.html ; image https://asset.watch.impress.co.jp/img/car/docs/323/349/tms143.jpg |
| COM | [REV photos, CC] Wikimedia Commons: "Lexus LFA Cut-away Frame.jpg" (Kovach, TMS 2009); "Cutaway of the Lexus LFA (4274869983)" and "Lexus LFA cutaway (4274866865)" (Jay Clark, NAIAS Jan 2010); "Lexus LFA 000.JPG" (Crystallised Wind acrylic objet, TMS 2009); "Lexus LF-A Crystallised Wind.jpg" (Goodwood 2009); "Lexus LFA bare chassis front 2011 Tokyo Motor Show.jpg"; "Lexus LFA engine bay, without bodywork.jpg" | https://commons.wikimedia.org/wiki/Category:Lexus_LFA_vehicle_cutaways ; https://commons.wikimedia.org/wiki/Category:Lexus_LFA_Crystallised_Wind |

## 1. Windscreen base, cowl, bonnet rear edge, A-pillar foot (official drawing S401-01 + side photos)

### 1.1 Method
The p.108 drawing S401-01 of SUPP is vector artwork, so its lines were read as coordinates (not pixels). Mapping:
side view x = (u - 131.38) x 18.810, z = (406.53 - v) x 18.810; front view y = (u - 106.8) x 18.810,
z = (301.79 - v) x 18.810 (u, v in PDF points). Checks: wheelbase 138.49 pt = 2,605 (definition); front overhang
49.58 pt = 933 (official 930-940); length 238.75 pt = 4,491 (official 4,495-4,505: the drawing is the 4,495 mm
variant, -0.3 %); roof 1,218-1,219 (official 1,220); width arrows 100.4 pt = 1,889 (official 1,895). The wheel circles
are drawn with r = 18.45 pt = 347 mm (= the unloaded 265/35R20 radius 346.8) centred 17.69 pt = 333 mm above the ground
line, i.e. the artist drew a loaded tyre that dips 14 mm into the ground: **wheel-centre height 333 [MEAS-OFF] H**.
Accuracy of a single drawn feature +/-10-15 mm (styling artwork fitted to the dimension lines).

### 1.2 What the drawing shows near the cowl (line identification)
| Drawing line | Frame coordinates | Identification |
|---|---|---|
| Side view top silhouette | z = 684 (x -700), 722 (-600), 754 (-500), 778 (-400), 797 (-300), 814 (-200), 829 (-100), **842 (0)**, 853 (100), 862 (200), 870 (300), **873 (340)**, 877 (400), 880 (450), 882 (500), **889 (520) slope break**, 901 (550), 921 (600), 961 (700), 1002 (800), 1042 (900), 1079 (1000), 1115 (1100), 1150 (1200), **1170 (1260)**, 1181 (1300), 1201 (1400), 1218 (1618-1781) | ahead of x ~500 = bonnet / fender crown (see 5); x 520-1260 = windscreen centre line; behind = roof |
| Front view, horizontal line at the base of the glass | (y 0, **z 873**) -> (+/-481, 876) -> (+/-624, 879) -> (+/-691, 882), then turning down outboard | base of the windscreen glass (= bonnet rear edge height, see 1.3) |
| Front view, glass top edge | (0, **1172**) -> (+/-294, 1165) -> (+/-548, 1148) | windscreen header (glass top) |
| Front view, glass side edge | (+/-547, 1148) -> (+/-605, 1045) -> (+/-649, 953) -> (+/-673, 883) | windscreen side edge / A-pillar inner line |
| Front view, A-pillar outer edge | (+/-490, 1195) -> (+/-591, 1135) -> (+/-675, 1001) -> (+/-725, 915) -> (+/-757, 853) | A-pillar outer skin edge |
| Front view, bonnet side shut lines (2 parallel lines = the gap) | rear end (+/-616...634, 876) -> (+/-532, 784) -> (+/-414, 641) -> front end (+/-363...376, 596...654) | bonnet / fender joint |
| Front view, bonnet vents | outline y +/-232...379, z 821-855; outer lip line (+/-415, 872) -> (+/-213, 816) | the two bonnet heat-outlet vents |
| Front view, bonnet leading edge / bumper top | (0, 636) -> (+/-465, 695); bumper top lip (0, 615) -> (+/-378, 608) | slot between bumper and bonnet = engine air intake |
| Side view line 50.34 | (658, 887) -> (698, 883) -> (762, 852) | A-pillar foot fillet from the glass lower corner to the door/DLO front corner |
| Side view line 50.30 (lower part) | (-195, 785) -> (265, 850) -> (503, 875) -> (561, 881) -> (657, 886), then up the A-pillar (847, 954) -> (1236, 1118) -> roof rail (1766, 1196) | fender shoulder line, glass base seen from the side (x 503-657, near level) and A-pillar / roof-rail outer edge |
| Side view door front shut line | (773, 222) -> (733, 387) -> (722, 602) -> (734, 770) -> (765, 852) | door leading edge (agrees with exterior-side-rear 3.4) |

### 1.3 Answers (centre line unless stated)
| Point | x | y | z | Tag / reasoning | Conf. |
|---|---|---|---|---|---|
| Bonnet rear edge, centre line | **+340** | 0 | **~870** | x: plan photo T_6827, row y_img 921: white bonnet ends at x_img 1791 -> x = -940 + (2407-1791)/0.481 = 340 (exterior-front.md mapping) [MEAS]; it moves back to x 346 at y -144, 359 at y -246, 384 at y -348, 421 at y -450, 477 at y -552 (the edge is concave rearward in plan). z: the silhouette at x 340 is 873 and the bonnet surface at the vents (x -115...+136, y +/-300) lies on the silhouette (see 5), so the edge is 860-875 [MEAS-OFF] | x H, z M |
| Bonnet rear corners | +480...+500 | +/-625...640 | ~876 | plan (exterior-front 7.3) + front-view end of the shut lines (+/-616...634, 876) [MEAS-OFF] | M |
| Cowl (black louvre + seal) | +340 ... ~+470 | full width between the A-pillar feet | ~850-873 (a shallow channel) | EPC 552558A: bonnet-to-cowl seal 55722C, black louvre "cowl top ventilator" 55781E (one-piece, arched in plan, with a mesh panel = HVAC fresh-air inlet), two inlet boxes 55810F/55813B under it, steel/Al "cowl top panel" 55711 carrying the glass. Plan photo: luminance 0-3 (pure black) from x 359 to ~446, dark 446-521 on the centre line [MEAS]; front photo T_6824 shows only a thin black band (wiper + frit) between bonnet and glass, i.e. the louvre lies in a channel slightly below the bonnet and glass edges | M |
| **Windscreen glass lower edge, centre line** | **+480 +/-25** | 0 | **873 +/-10** | z: front-view base line (0, 873) [MEAS-OFF H]. x: the centre-line glass in side view is the straight line z = 901 + 0.40 (x - 550) (x 550-800, slope 21.8-22.3 deg); it reaches 873 at x = 480 [MEAS-OFF]; the silhouette break (crown 882 -> glass 889) at x 500-520 confirms it. The cowl channel (x 340-480) fills the gap to the bonnet | M-H |
| Windscreen lower corners | **+658** | +/-673 | 883-887 | front view (673, 883) + side line 50.34 start (658, 887) [MEAS-OFF] | M-H |
| Windscreen base curve in plan | (480, 0) -> (~520, +/-300) -> (~590, +/-500) -> (658, +/-673) | | 873 -> 876 -> 879 -> 885 | side-view projection of the base line runs x 503 -> 657 at z 875 -> 886 (line 50.30) [MEAS-OFF]; intermediate points interpolated (circular arc, R ~ 1,700 in plan) [EST] | M |
| Windscreen header (glass top), centre | **+1270 +/-20** | 0 | **1172** | front-view header z 1172 meets the centre-line silhouette at x 1260 [MEAS-OFF]; plan photo T_6827: white roof ends / dark glass begins at x 1278 on the centre line (1288 at y -287, 1320 at y -450, 1352 at y -573) [MEAS] | M-H |
| Windscreen header corners | ~+1340 | +/-548 | 1148 | front view (548, 1148); side line 50.33 (1285, 1177) -> (1344, 1155) [MEAS-OFF] | M |
| A-pillar foot, outer skin = DLO / door front-top corner | **+762** | +/-757 | **852** | side line 50.34 end (762, 852) = door line (765, 852) + front-view A-pillar outer edge end (757, 853) [MEAS-OFF] | H |
| Fixed front quarter-light ("vent window") | between the A-pillar (x 760-1250) and the divider bar | | 852-1090 | see exterior-side-rear 3.4 (agrees) | H |

Windscreen size and rake (derived): centre-line slant length sqrt(780^2 + 297^2) = 835; chord angle atan(297/780) =
**20.8 deg** above horizontal; local slope 22 deg (x 550-900), 20-19 deg (x 900-1200), 17 deg at the header blend.
Chord width 1,346 at the base corners, 1,096 at the header corners [MEAS-OFF]. The EPC lists the glass as 56101-77010
"*IRCL, T=4.76, GREEN" with a 2,883 mm adhesive dam (official-sources.md 11.2); perimeter of the outline above
(2 x 1,096/2 ... ) ~ 1,096 + 1,346 + 2 x 290 (side edges) + curvature allowance = ~3,000, consistent [MEAS].

Why the old values differ: exterior-front.md's (+340, 800) put the GLASS base at the bonnet's rear edge (the dark band
behind the white bonnet in the plan photo is the cowl louvre, not glass) and estimated z from an assumed bonnet line.
exterior-side-rear.md's (520, 890) is the silhouette slope break, which is where the glass emerges above the bonnet
crown, ~40 mm behind and ~16 mm above the true glass base. interior-cabin.md's (660, 923) is a stale value. chassis.md's
'windscreen base z ~900' is an estimate. The four A-pillar values are different points: 658 = glass lower corner,
680 = exterior-front's photo estimate of the same corner (+/-130 mm uncertainty noted there), 762 = outer pillar foot /
door corner, 850 = chassis.md's guess at the structural pillar base (not a skin point).

RHD: the outline is identical (the wiper park position and pivot mirror). The louvre's mesh panel (HVAC fresh-air
inlet) sits at one end of the centre section in the EPC artwork; which side it is on in the car was not determined
from the oblique view [gap].


## 2. Dash panel (firewall) from the EPC sheets

### 2.1 What the two EPC sheets show [OFF artwork, read 2026-10-25] H for content, no dimensions on the sheets
| Sheet | Parts that matter for the package |
|---|---|
| Cowl Panel & Windshield Glass (552558A) | windscreen 56111 with moulding 56117D and mirror-mount pad 56115A; **cowl top panel 55711** = an arched member (concave rearward in plan, ends turned up into the A-pillar feet) on which the glass lower edge is bonded; **cowl top ventilator louvre 55781E** = one black plastic louvre spanning between the A-pillar feet, with a mesh-covered fresh-air inlet in one end of its centre section; two fresh-air inlet boxes 55810F / 55813B under the louvre; side brackets 55717C / 55718C; cowl side panel 55841C; hood-to-cowl seal 55722C; small fins 53868F / 53869C at the outer ends (the "front pillar fin" of the OM that shields the parked wiper tip) |
| Front Fender Apron & Dash Panel (533354C) | **dash panel 55101** (one large panel drawn as a box: a near-vertical front wall with large round pass-through holes, a wide top flange that runs across the car under the cowl, and side walls that become the footwell sides); dash insulator 55210 on its cabin side; two **upper side rails 53705E / 53706D** (extrusions) running forward from brackets 53728A / 53729A bolted to the dash panel's upper corners down to the front crash frame; a curved brace 53607A between rail and apron; the bolted front end frame 53208A (rectangular ladder: the bumper-beam carrier); crash members 53831E / 53833C; under-dash ducts 55231A / 55232A and duct 55218B; bracket 53822F |

The sheets give topology, not coordinates: the dash panel's top flange is the member the cowl top panel 55711 sits
on, and the upper side rails end at the dash panel's top corners. Positions therefore come from the glass base
(section 1) and the engine envelope (section 3) [MEAS/EST].

### 2.2 Dash panel position (LHD; the panel itself is symmetric)
| Feature | x | y | z | Tag / basis | Conf. |
|---|---|---|---|---|---|
| Cowl top panel (glass support flange), centre | +470 ... +520 | 0 | 840-860 | 15-25 mm under the glass base (480, 873) [EST from glass + urethane bead + flange] | M |
| Dash panel top flange (joins the cowl top panel) | **+520 ... +570** | +/-700 | 780-840 | must clear the surge-tank cover rear end (x ~+510, z ~815, section 3) and lie under the cowl [EST] | M-L |
| Dash panel upper wall (behind the surge tank / heads) | +540 ... +600 | +/-650 | 450-800 | near vertical, slight rearward lean [EST from 533354C shape] | L |
| Footwell boxes / toe boards (both sides of the engine recess) | **toe boards ~+330 ... +450**, footwell side walls back to the dash top line | |y| 250-620 | 160-450 | the footwells reach forward beside the rear half of the engine (pedals section 8); the exhaust collectors / catalysts beside the bell housing must stay inboard (|y| <= 300) - see the clearance warning in 8.2 [EST L] | L |
| Central engine recess / tunnel mouth of the dash panel | back to ~+720 | +/-250 (recess), +/-180 (tunnel) | 150-480 | the block rear (+520...635) and the front counter-gear housing (+635...+1,005) sit in it [EST] | L-M |
| Upper side-rail rear brackets (53728A/53729A) | +480 ... +560 | +/-560 ... 620 | 700-780 | top corners of the dash panel, under the bonnet rear corners [EST] | L |

Relative to the windscreen base: the dash panel top is ~40-90 mm behind and ~30-90 mm below the glass lower edge on
the centre line; relative to the front axle the panel spans ~+330 (footwell toe boards, outboard) ... +520-570 (top,
under the cowl) ... ~+720 (back of the central engine recess). chassis.md's "+700 ... +900" puts the whole bulkhead
behind the A-pillar foot (762) and the footwells far behind the H-point chain of section 6-8; the bodyless TMS 2011
car shows the footwell running forward of the door aperture.


## 3. Engine longitudinal position and crank height

### 3.1 What the official texts actually say
- Production car [OFF TMC09J]: "フロントミッドシップ" (front-midship); "エンジンやトランスミッションなどの重量物をホイールベース
  内側に配置" (heavy items such as engine and transmission placed inside the wheelbase); "オイルポンプやウォーターポンプなどの
  エンジン補機類をエンジン後方に配置" (oil pump, water pump and other engine auxiliaries placed at the REAR of the engine).
  https://global.toyota/jp/detail/1304060 H
- The sentence "mounted in front of the passenger compartment but behind the front-axle centerline" comes from the
  2008 LF-A ROADSTER concept release and a 2007 Automobile Magazine piece on the LF-A concept (search results:
  https://www.motorauthority.com/news/1025574_lexus-lf-a-roadster-concept-stars-at-detroit ;
  https://money.cnn.com/galleries/2007/autos/0701/gallery.detroit5/5.html) [REV]. It is sister-model wording and must
  not be read as "the crank pulley is behind the axle" for the production car.
- So "behind the front axle" holds for the engine's MASS (inside the wheelbase), not necessarily for its front face.

### 3.2 Evidence for the longitudinal position
| Evidence | What it shows | Tag |
|---|---|---|
| LFA-servicing-3 (front underbody, undertray off) | the ribbed silver dry-sump pan sits between the front tyres; its front end is at the front crossmember / steering rack, which lies at or just ahead of the wheel-centre line (rack at image y ~780, tyre centres at ~755, front of car at the bottom of the frame); behind the pan come the round clutch/counter-gear housing face and the two catalyst flanges, then the foil-covered tunnel | [MEAS M-L, OFF photo] |
| T75 drivetrain side figure (supplement_img62, 455 x 131 px) | orthographic layout engine - clutch - front counter gear - torque tube - transaxle - exhaust under the tube. Measured (px): engine front x 10; block / bell-housing joint ~120; counter-gear housing 120-175; torque tube 175-327 (outline rows 74-89, OD 15.5 px, axis row 81.5); transaxle case 327-~432; round differential cover centre (410, 91); exhaust pipe band rows 96-116; engine top row 16-18 (surge tank), sump bottom row ~117 | [MEAS-OFF M for proportions] |
| Scale of that figure | two independent estimates agree: 6.69 mm/px from powertrain.md (2,880 mm engine-front to transaxle-rear on the TMS 2009 cut model) and 6.8 mm/px from the 85 mm counter-gear offset (tube axis row 81.5 vs crank axis row 94, 12.5 px; offset 85 mm per WIKI-JA, unverified). Used: **6.8 mm/px +/-6 %** (bell-housing outline rows 70-118 is centred on row 94 = crank axis, which confirms the crank row; bell OD 48 px = 326 mm, plausible round a 240 mm clutch) | [MEAS L-M] |
| Anchor | differential centre = rear axle line x 2,605 (SUPP p.39: transmission and differential "integrated and placed near the rear axle") | [OFF] |
| TMS 2009 wire-frame cut model (tms143, Kovach photo; see 4) | the accessory end of the V10 projects ahead of the front tyre centre; the cylinder banks and the bell housing are behind it | [REV photo M qualitative] |
| Bodyless TMS 2011 car, Toyota Automobile Museum cut car | surge-tank cover rear edge tucked against the cowl; air boxes ahead of the engine over the front crash frame | [REV photos, qualitative] |

### 3.3 Result: engine and front drivetrain in the frame (y = 0 unless stated)
| Item | x | z | Arithmetic / tag | Conf. |
|---|---|---|---|---|
| **Crank-pulley (damper) front face** | **-115 (range -250 ... -20)** | crank axis | 2,605 - (410-10) x 6.8 = -115 [MEAS L]; underbody photo (pan front just behind the rack, rack at or slightly ahead of the axle, front cover + pulley ~100-130 ahead of the pan) gives about -100 ... -200 [MEAS L]; the TMS 2009 cut model (tms143) puts it 130-400 ahead depending on the unknown camera distance (perspective) [MEAS L]. -> the pulley face is ~0.1 m AHEAD of the front axle; the block is behind it | M (sign), L (value) |
| Front cover face (timing chains/gears) | -80 | | pulley ~35 thick [EST] | L |
| Cylinders 1/2 (bank-offset pair), bore axes | ~ +5 | | front cover + wall + half bore ~85 [EST] | L |
| Cylinders 9/10 | ~ +420 | | 4 x ~100 pitch + ~20 bank offset (powertrain.md assumptions) [EST] | L |
| Block rear face / flywheel / bell-housing joint | **+520 ... +635** | | block end ~ cyl 9/10 + 100; figure px 120 -> 2,605 - 290 x 6.8 = 633 (includes the bell flange) [MEAS L] | L |
| Engine centre of mass | ~ +230 | ~ 420 | mid-block, ~120 above the crank [EST] | L |
| **Crank axis height** | | **300 +/-20** | packaging: figure engine height sump -> surge-tank top = 100 px = 680 mm, crank 77 px (524 mm) below the top and 23 px (156 mm) above the sump. Bonnet underside over the tank is <= ~835 (outer 853-873 at x 100-340 minus ~20-35 for the CFRP sandwich, section 5) -> cover top <= ~820 -> crank <= ~296; sump bottom must stay >= ~140 (undertray 120-135 + clearance) -> crank >= ~296. Both limits meet at 296-300 [MEAS-OFF + EST] | M |
| Surge-tank cover (top) | **+90 ... +500** | **815-820** (top), falling to ~760 at the edges | figure px 40-100 at the top rows -> 2,605 - 370 x 6.8 = 89 ... 2,605 - 310 x 6.8 = 497 [MEAS L] | L-M |
| Dry-sump pan bottom | -40 ... +520 | 144 | [MEAS L] | L |
| Front counter-gear housing (bell + gear case, "front transmission" RB10) | **+635 ... +1,005** | 140-470 (input = crank 300, output 385) | px 120-175 -> 633 ... 2,605 - 235 x 6.8 = 1,007 [MEAS L] | L |

powertrain.md's crank 340 puts the cover top at ~870, i.e. 15-30 mm INTO the bonnet skin and the cowl; chassis.md's 300
is the value that fits. powertrain.md's pulley face -125 agrees with this result within its uncertainty. Its tms143
value (-230) used the tyre-plane scale for centre-plane parts; with the centre plane ~0.8 m further from the camera
the true offset is larger (130-400 mm ahead, depending on the unknown camera distance), so that photo cannot place
the engine better than +/-150 mm and is not used for x.
RHD: identical.


## 4. The Tokyo 2009 wire-frame display: production car or art piece?

**Answer: they are two different exhibits. The wire-frame display is NOT the Sou Fujimoto art piece.**

| Exhibit | What it is | Evidence | Tag |
|---|---|---|---|
| "Lexus L-finesse - crystallised wind -" (Sou Fujimoto installation, Milan Design Week, Museo della Permanente, 22-26 Apr 2009) | a SOLID, transparent ACRYLIC sculpture "based on the full-size Lexus LF-A super sports concept car" - no mechanical parts inside, wheels moulded in acrylic | Lexus UK release 8 Apr 2009 https://media.lexus.co.uk/clearly-l-finesse/ ; Commons category "Lexus LFA Crystallised Wind" (Goodwood FOS 2009 photos; "Lexus LFA 000.JPG" / "0000.JPG", TMS 2009, captioned "Lexus Crystallised Wind (Crystalic objet of Lexus LFA)") https://commons.wikimedia.org/wiki/Category:Lexus_LFA_Crystallised_Wind ; Car Watch: "LFAをモチーフとした1/1オブジェ ... ミラノサローネに出品されたもの" | [OFF + REV] H |
| TMS 2009 "LFA powertrain cut model" (Lexus booth wall display; shown again at NAIAS Detroit, Jan 2010) | a white steel-rod WIRE-FRAME of the body (transverse rings + longitudinal rods) carrying real hardware in position: V10 with "LEXUS" cam covers and ten throttle bells (surge tank and air boxes removed), stainless headers and catalysts, tunnel pipes, black torque tube, rear transaxle with shift actuator, rear subframe and multi-link suspension, the titanium silencer with three tail pipes, Bridgestone tyres on BBS wheels | Car Watch caption of tms143: "LFAのパワートレーンのカットモデル。トランスミッションがリア（写真では右側）にある" https://car.watch.impress.co.jp/docs/event_repo/2009tokyo/323349.html ; Commons "Lexus LFA Cut-away Frame.jpg" (Kovach, 24 Oct 2009) and the NAIAS 2010 photos "Cutaway of the Lexus LFA (4274869983)", "Lexus LFA cutaway (4274866865)" (Jay Clark) | [REV] H |

Consequences:
- The cut model is an official PRODUCTION-car display (shown at the production reveal, with production parts). It
  is valid as a layout and X-ray reference. 3d-assets.md section 6.1 and its verification note wrongly identify it
  with the Fujimoto acrylic piece (and therefore with the LF-A concept, wheelbase 2,581).
- It is still a display, photographed in perspective: tms143 is taken from below a wall-mounted exhibit, the near
  tyres are ~0.8 m closer than the centre-plane powertrain, and the wire body is an artistic rendering. Its x
  positions are good to about +/-150 mm only (section 3.2). powertrain.md's x positions scaled from it are therefore
  production geometry with a large tolerance, not concept geometry; section 3.3 replaces them.
- The 2025 battery-electric "Lexus LFA Concept" is unrelated to both exhibits (not used anywhere here).


## 5. Bonnet centre-line height vs the surge-tank cover

### 5.1 Bonnet centre line (outer surface) [MEAS-OFF from S401-01 + plan photo]
In the official side view the top silhouette ahead of the windscreen is the highest point of the nose across the
width. The front view of the same drawing shows the two bonnet vent openings (y +/-232...379) spanning z 821 (front
edge, x ~ -115) to 855 (rear edge, x ~ +136); the silhouette at those x is 826 and 856: the bonnet surface at
|y| ~300 lies ON the silhouette. The bonnet centre line (transverse crown) cannot be higher than the silhouette, so it
equals it within 0-10 mm. The bonnet leading edge at the centre is at z 636 in the front view (silhouette 639 at x -791).

| x | -830 (leading edge) | -700 | -600 | -500 | -400 | -300 | -200 | -100 | 0 | +100 | +200 | +300 | +340 (rear edge) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| z bonnet centre line (outer) | 636 | 684 | 722 | 754 | 778 | 797 | 814 | 829 | **842** | 853 | 862 | 870 | **873** |
| z bonnet underside (inner skin, EST) | ~615 | ~660 | ~698 | ~728 | ~752 | ~770 | ~787 | ~802 | ~815 | ~826 | ~835 | ~843 | ~846 |

Underside = outer minus ~25-28 mm (CFRP RTM outer skin + inner frame with ribs, OM fig. O43-008 shows a ribbed inner
panel) [EST L]. Transverse section: nearly flat over |y| < 300, rolling down ~20-40 mm to the side shut lines
(rear corners at (+480...500, +/-625...640, ~876)); the vents are 10-15 deep recesses [MEAS L].

So exterior-front.md's centre line (680 / 735 / 760 / 785 at x -500 / -200 / 0 / +200) is 40-80 mm too LOW; it was an
estimate anchored to a windscreen base at (+340, 800), which section 1 shows to be the bonnet's rear edge at z ~870.

### 5.2 Surge-tank cover vs bonnet and cowl
| Region | Bonnet / cowl limit (underside) | Surge-tank cover top | Clearance |
|---|---|---|---|
| x +90 ... +200 | 824-835 | 815 (front facet lower, ~790 at the leading edge) | 10-35 |
| x +200 ... +340 | 835-846 | 815-820 | 15-30 |
| x +340 ... +480 (under the cowl louvre / glass base) | louvre underside ~840; cowl top panel 840-860 | 815-820 | 20-40 |
| x +480 ... +500 (rear end of the cover) | dash panel top flange starts ~+520 | 800-815 | ~20 to the dash |

With the crank at z 300 the cover top is 815-820 and everything fits with 10-40 mm gaps (normal for a production
engine bay). powertrain.md's numbers (crank 340, cover top ~870 over x +60...+700) put the cover through the bonnet
(by ~30-60 mm), through the cowl and 200 mm into the dash/IP zone: its x range must also shrink to ~+90...+500.


## 6. Driver H-point, seat rails, cushion front edge

### 6.1 Evidence
| Evidence | Reading | Tag |
|---|---|---|
| Official text | occupants placed "at the centre between the front and rear axles" (前後車軸間の中心) and the driving position "near the vehicle centre of gravity" -> occupant mass centre ~x 1,300 | [OFF] TMC09J H (wording), M (as a number) |
| Lexus UK press photo T_6841 (LHD car on track, near-side elevation, helmeted driver; 2560 px "-scaled" file) | 1-D projective mapping along the car fitted to the wheel centres (u 1490 front, 465 rear) and the tyre sizes: x = 2.409 (1490-u) / (1 - 5.07e-5 (1490-u)). Checked on the fuel-filler door (maps to 2,140-2,394 vs official drawing 2,140-2,370), the door front edge (734 vs 722-773) and the DLO edges at row 900 (1,056 and 1,996 vs ~1,060 and ~2,030). **Helmet spans x ~1,340-1,534 -> head centre x 1,440 +/-50** [MEAS M] | https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6841-scaled.jpg |
| Head-to-H-point offset | for a 20-25 deg back angle the head centre sits 50-200 mm behind the H-point (torso 550 x sin 22 deg ~ 205, minus the forward neck/head offset; less for a driver leaning forward) [EST] | [EST] |
| Plan photo T_6827 | windscreen glass ends (roof begins) at x 1,278 on the centre line (1,288 at y -287, 1,320 at y -450, 1,352 at y -573): the driver's eyes sit just behind the header, consistent with a head at ~1,440 | [MEAS M] |
| Door aperture | door rear shut line: x 2,019 at the belt (z 900), 1,949 at z 591, 1,869 at z 451, 1,750 at z 331 (exterior-side-rear 3.4). The backrest/head-restraint must stay inside the B-post (x <= ~1,950 at z ~1,000) | [MEAS-OFF] |
| EPC "Front Seat & Seat Track" (718955J) | seat 71100S = cushion 71110S + back 71430S on a CFRP back frame 71013S, cushion frame 71610F on a POWER seat track 72010 (two rails with motors, drawn ~as long as the cushion), belt guide 71861/71813A, side shields 71811D/71873; headrest 71910A | [OFF artwork] H |
| EPC "Floor Pan & Lower Back Panel" (583981C) | one-piece floor 58110 with centre tunnel, footrest 58192 (pierced plate at the left front), pedal/footrest brackets 55141A/55142A, seat-rail nut plates 58117E/58119 on the floor either side of the tunnel; the floor's rear upstand carries the fuel-pump access holes (round covers 58331C x2, rectangular 58332C) | [OFF artwork] H |
| Seat adjustment | slide 202, height 42, cushion-front height 24 (SUPP p.21) | [OFF] H |

### 6.2 Result (LHD driver; passenger mirrored to +y)
| Point | x | y | z | Basis | Conf. |
|---|---|---|---|---|---|
| **Driver H-point, design (mid-slide, mid-height)** | **1,350 +/-80** | **-360** | **290 +/-30** | head 1,440 - ~90 (T_6841) and the official mid-wheelbase seating (1,302 + ~50); z = carpet ~160 + H30 ~130 (low sports seating; floor 58110 sits on a flat undertray ~120-140) | M |
| H-point slide range (202) | 1,249 ... 1,451 | | 290 ... 332 (height +42) | SUPP p.21 [OFF range, EST position] | M |
| Head centre (design driver) | ~1,440 | -360 | ~990 | T_6841 [MEAS] | M |
| Eye point (design) | ~1,380 | -360 | ~950 | head - 60 [EST] | L-M |
| Seat cushion front edge (knee roll) | **~950** (mid-slide; 849 ... 1,051) | -360 | ~300-320 | H-point - 400 (cushion depth 500, H-point ~100 ahead of the back surface) [EST] | L-M |
| Seat back surface at H-point level | ~1,450 | -360 | 290 | [EST] | L |
| Head-restraint top | ~1,670 (1,570 ... 1,770) | -360 | ~1,010 | backrest + restraint 820 long at 22-24 deg [EST]; stays ~250 inside the B-post | L-M |
| Seat rails (power track 72010), two per seat | x ~1,080 ... 1,560 (rails ~480 long incl. slide travel) | rails at y -360 +/-190 (inner -170, outer -550) | top of rail ~200, on nut plates in the floor | [EST from 718955J proportions + H-point] | L |
| Cushion top at mid-depth | ~1,150 | -360 | ~250 (unoccupied) | interior-cabin 2.2 [EST] | L |

Relative to the door: the H-point is ~585 behind the door's front shut line at the belt (x 762-773) and ~400 ahead
of the door's rear shut line at H-point height (x ~1,750 at z 330); the head-restraint top is ~350 ahead of the
B-post (x ~2,030 at z 1,000). interior-cockpit.md's H-point 1,790 would put the head at ~1,900, behind the side glass
at the B-post, which T_6841 contradicts: it is ~440 too far back (and its whole cockpit hard-point set with it).


## 7. Lateral seat position (720 mm?) and the driver centreline

| Question | Finding | Tag |
|---|---|---|
| Is "720 mm seat-to-seat" in a Toyota/Lexus source? | NOT found. The Japanese Toyota release (global.toyota/jp/detail/1304060, searched for 720 / 座席 / シート / 着座) says only "乗員を前後車軸間の中心及び左右中央寄りに配置" (occupants placed at the centre between the axles and close to the left-right centre) and credits the "torque tube over exhaust two-storey structure" for the narrower tunnel. The 720 mm figure appears in Japanese Wikipedia (line: "左右の座席の距離を720 mmまで縮めて配置") WITHOUT a reference; Car Graphic / Motor-Fan originals were not reachable online | [OFF] text; [REV L] for 720 |
| Plan photo T_6827 (through the windscreen) | the steering-wheel grips (red leather) appear at y -532...-450 and -226...-206 -> wheel centre y ~ -350 +/-20; a red patch on the passenger side (seat/carpet seen through the glass) is centred at y +375 (+263...+487) [MEAS M-L] | https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6827-scaled.jpg |
| Packaging check | console/tunnel at cushion level ~200 wide (+/-100) + 10 gap + half cushion 250 = 360 -> 720 is feasible; 880 (y -440) would leave a ~90 mm gap between cushion and console and push the outer bolster to |y| ~690, into the door-trim / high-sill zone (inner trim at |y| ~700-740), which no photo shows | [EST] |

**Result: seat and driver centrelines y = -360 (driver, LHD) / +360 (passenger), i.e. 720 apart [MEAS M + REV L];
steering wheel, meter cluster and pedals share y = -360.** interior-cockpit.md's -440 came from front photos whose
depth scaling over-reads lateral offsets of cabin parts seen through the screen; identity.md / chassis.md's -330
is within tolerance but has no evidence behind it. RHD: +360 for the driver.


## 8. Steering wheel, column angle, heel point, pedals

### 8.1 Official ergonomic drawings
- SUPP p.21 (seat ranges) and p.23 (steering ranges) are VECTOR line drawings without a length scale. p.23 shows the
  column in side view with the wheel, paddles and the tilt fulcrum far forward; two lines radiate from the fulcrum
  (u 101.4, v 339.1 pt) to the wheel at **15.0 deg and 17.6 deg** above horizontal - their difference is exactly the
  official 2.6 deg tilt range, so they are the column axis at the lowest and highest positions.
  **Column axis = 16.3 deg above horizontal at mid-tilt (15.0 ... 17.6)** [MEAS-OFF M; assumes the figure is a true
  side view with the car level]. The wheel plane, perpendicular to the column, is **16.3 deg from vertical, top
  leaning forward**. Fulcrum-to-wheel distance in the figure ~205 pt (no scale; "a significant distance away").
- No official H-point, AHP or pedal drawing was found (OM77021U, OM77006U; press-book packaging chapters not archived).

### 8.2 Hard points (LHD; mirror y for RHD)
| Point | x | y | z | Basis | Conf. |
|---|---|---|---|---|---|
| Steering-wheel centre (hub face, mid tilt/telescope) | **~960** | -360 | **~690** | H-point (1,350, 290) + typical low-sports-car offsets (390 forward, 400 up) [EST]; the wheel top (x ~910, z ~860) then sits ~170 below the screen and clear of the header sight-line | L-M |
| Wheel rim | Ø360, flat bottom cut 28 mm | | | TPI p.39-40 [OFF] H | H |
| Column axis direction | (-0.960, 0, -0.281) from the wheel forward-down (16.3 deg) | | | SUPP p.23 [MEAS-OFF] | M |
| Telescopic / tilt | 40 mm along the axis / 2.6 deg about a fulcrum ~0.6 m ahead | | | SUPP p.23 [OFF]; fulcrum distance [EST] | M |
| Accelerator heel point (AHP, on the heel stopper of the floor mat) | **~500 +/-100** | -320 | ~175 | H-point - L53 ~850 (low seat, H30 ~120) [EST]; heel stopper confirmed by SUPP p.22 | L |
| Accelerator pad (organ type assumed) | ~400 | -280 | 200-330 | [EST] | L |
| Brake pad (2-pedal car) | ~420 | -420 | ~300 | [EST] | L |
| Footrest (58192, pierced plate) | ~420 | -560 | 180-330 | EPC 583981C [OFF part, EST position] | L |
| Toe board / footwell front | ~330-400 | -160 ... -620 | 160-420 | [EST] | L |

Consistency warning (not resolved by any source): with the engine of section 3, the footwells (x 330-700, |y| 160-620)
flank the rear half of the V10 and the two catalysts beside the bell housing. In the model keep the left exhaust
collector/catalyst inside |y| <= 300 for x > 350 and give the footwell an inboard wall at |y| ~240 (the dash panel's
central recess, EPC 533354C) - this is how front-mid cars of this type are packaged. If the builder prefers more
clearance, move the pedals back (AHP up to x ~620) before moving the seat.

interior-cockpit.md (wheel centre 1,340 / 750, meter 1,120, AHP 890, pedals 760, wheel 22 deg) is consistently ~380-440
mm too far back and 6 deg too steep; interior-cabin.md (heel 450, toe board ~300) agrees with this section.


## 9. Rear bulkhead, partition glass, luggage floor, 73 L fuel tank

### 9.1 What the EPC sheets show [OFF artwork] H for topology
| Sheet | Content |
|---|---|
| Fuel Tank & Tube 1/3 (772915E) | **tank 77001A = a SADDLE tank**: two deep legs joined by a bridge, the bridge arching over a central channel (for the torque tube / transaxle nose); two pump-and-gauge modules (main 77010 with sender, sub 77024A with jet-pump hoses), each in its own round opening on top of one leg, held by lock rings 77144 and gaskets 77169A; pumps No.1 23220C and No.2 23220D; filler inlet 77214/77201 rising to the LEFT side (cap 77310A, inlet hose 77213E); a saddle-shaped tank protector 77606 under it (bolted with 6 clips 77512) |
| Fuel Tank & Tube 2/3 (772913A) | the tank outline in plan (dashed) with the two pump openings and a small central opening; vapour / fuel lines 77241, 77262 running forward along the car; canister 77740 and a second canister 77701W at the side; filler vent 77263/77269A |
| Floor Pan & Lower Back Panel (583981C) | the cabin floor 58110 rises at the rear into an upstand whose top carries the two round pump access holes (covers 58331C x2) and one rectangular hole (58332C): the tank sits directly behind and under that upstand; behind it the rear floor/luggage pan 58301A with the lower back panel 58307 and the rear end frame 61660A |
| Room Separator & Glass (650950B) | **separation (partition) glass 68515**: a single wide, roughly rectangular pane with rounded upper corners, weatherstrips 64814D at both sides, 3 stoppers 68525; upper and lower trim surrounds held by clips 62124F/G; the key sketch puts it directly behind the seats under the rear hatch glass |
| Package Tray Panel & Luggage Mat (642700E) | trim 64717A = a vertical panel with a large window opening (the partition surround), luggage side trims 64710A / 64720A, rear trims 64716G / 64330, luggage floor board 64701 and two-piece mat 65351, luggage net 64230C |

### 9.2 Positions [EST from the constraints; no official coordinates exist]
| Item | x | y | z | Basis | Conf. |
|---|---|---|---|---|---|
| Cabin rear wall (floor 58110 upstand, CFRP), lower part | **1,680 ... 1,740** | +/-650 | 160-520 | >= ~100 behind the seat back at the rearmost slide (H 1,451 + ~120 + shell) [EST]; interior-cabin.md's 1,880 +/-60 is the top of the bulkhead, not its base | L-M |
| Shelf over the tank (pump access covers 58331C x2 at y ~ +/-260, 58332C) | 1,740 ... 1,960 | +/-650 | 520-560 | [EST] | L |
| **Partition glass 68515** | lower edge x ~1,950 (z ~600) -> upper edge x ~2,130 (z ~1,070), leaning back ~21 deg | width ~1,050 (y +/-525) | 600-1,070 | under the roof/hatch joint (x 2,220-2,230, z ~1,175) and above the shelf [EST] | L |
| **73 L saddle tank** | **1,760 ... 2,200** (440 long) | legs at |y| 110-430 (each ~320 wide); bridge |y| < 110 | legs z 165-520; bridge underside ~450 (clears the tube top 437) | volume check: 2 legs x 0.44 x 0.32 x 0.355 m = 100 L gross; minus fillets, bridge cut-out and ~15 % ullage/shape loss -> ~73 L [EST]. Official: "ahead of the rear axle" [OFF TMC09J]; pump holes behind the cabin wall [OFF EPC] | L-M |
| Tank protector 77606 | under the legs | | 150-170 | [EST] | L |
| Filler neck | from the left leg, rearward-up to the filler door (x 2,140-2,370, z 730-862, y -930) | | | exterior-side-rear 3.4 [MEAS-OFF] | M |
| Luggage-compartment floor (board 64701) | **2,000 ... 2,850** | +/-520 | **~600 +/-60** | above the transaxle case top (~470) and silencer; under the hatch glass (z 1,175 at x 2,230 -> 955 at 3,150) [EST] | L |
| Luggage-area rear wall (lower back panel 58307 / rear frame 61660A) | ~2,850 ... 2,950 | +/-550 | 300-900 | ahead of the rear radiators/fans (behind the rear wheels, x ~2,950-3,400) [EST] | L |

The tank is entirely ahead of the transaxle's differential and overlaps only the transaxle's front 160 mm in x
(2,041-2,200), where the legs pass either side of the narrow gear case (|y| < ~170). powertrain.md's tank x 1,700-2,400
is too long and too far forward for a cabin whose seat backs reach ~1,570-1,600 at the bottom; the overlap with the
cockpit brief's seats (1,689-1,891) disappears once the seats move forward to 1,249-1,451 (section 6).


## 10. Transaxle case extent, torque tube axis and diameter

| Item | x | y | z | Basis | Conf. |
|---|---|---|---|---|---|
| Intermediate case 376C0 (bell-shaped casting at the tube's front, bolted to the counter-gear housing; 4 bolts below) | ~1,007 ... 1,090 | 0 | axis 385 | EPC 370757 (sheet viewed): input shaft 376B2 (splined), sleeve 376B3, case 376C0, tube 376A0 with a 10-12-bolt front flange and an 8-bolt rear flange (bolts 91552-81035 x8) [OFF]; x from section 3 [MEAS L] | L |
| **Torque tube 376A0** | **~1,007 ... 2,041** (~1,030 long) | 0 | **axis 385 +/-20** | crank 300 + 85 counter-gear offset; figure: tube axis 12.5 px x 6.8 = 85 above the crank row [MEAS L] | M |
| Tube OD | **~105** (flanges ~170) | | | 15.5 px x 6.8 [MEAS L]; Aisin TMS 2009 display shows a plain black cylinder, about 1/3 of the counter-gear bell height [REV photo] | L-M |
| Input shaft (inside the tube, "rubber insulators with integrated bearings", SUPP p.38) | same as the tube | 0 | 385 | Ø ~35-45 [EST]; spins at crank/1.259 (opposite sense to the crank with one external mesh [EST]) | M (existence) |
| Exhaust pipes in the tunnel (2, side by side) | ~700 ... 2,000 | +/-45 | **axes ~220, bottoms ~190** | figure pipe band rows 96-116 -> 12 px below the crank [MEAS L]; "two-storey" stack [OFF] | L-M |
| **Transaxle case (RB60M)** | **~2,041 ... ~2,755** | +/-170 (gear case) widening to +/-230 at the differential | **172 ... 470** | figure px 327 -> 2,605 - 83 x 6.8 = 2,041; rear end px ~432 -> 2,755; top row 69 -> 300 + 25 x 6.8 = 470; bottom row ~113 -> 171 [MEAS L] | L-M |
| Differential centre / drive-shaft axis | **2,605** | 0 | **~320** | diff cover centre row 91 vs crank row 94 -> 20 mm above the crank [MEAS L]; drive shafts slope ~1 deg up to the wheel centres (z 333) | M |
| Differential side covers (round, ribbed) | 2,465 ... 2,745 | +/-230 | 180-460 | 41 px Ø -> ~280 [MEAS L] | L |
| ASG actuator / pump unit | on the case's left/top front, x ~2,100-2,350 | | 400-520 | NAIAS 2010 photo [REV, qualitative] | L |

Answer to the question: the gear case lies AHEAD of the rear axle (official: "transmission ... ahead of the rear
axle", TMC09J), with the differential on the axle line and the case ending ~150 mm behind it. powertrain.md's
2,010-2,730 agrees within 30 mm. chassis.md's "centred ~2,450-2,700" and identity.md's "mounted over the rear axle"
(UK release wording) describe the differential, not the whole case. Torque tube: z 385 / OD ~105 replaces both
powertrain.md (z 425 - follows from its crank 340) and chassis.md (z 330 / Ø 90 - guesses). Commons "Lexus LFA
031.JPG" (Aisin booth, TMS 2009) confirms the parts and proportions (counter-gear bell, plain black tube, transaxle
with the differential cover at its rear end) but is an oblique view and was not used for dimensions.


## 11. Battery side, height and capacity

| Item | Finding | Source | Conf. |
|---|---|---|---|
| Side | **LEFT side of the luggage compartment**: "The battery is located on the left-hand side of the luggage compartment." | [OFF] US owner's manual OM77006U, "4-3 Do-it-yourself maintenance - Battery" (PDF page 267) https://assets.sia.toyota.com/publications/en/om-s/OM77006U/pdf/OM77006U.pdf ; JP OM (per interior-cabin.md) agrees | H |
| Access | open the rear hatch, remove the battery cover; terminal cover on +; the negative terminal has a lever-type quick release | [OFF] SUPP p.98-99 | H |
| "Directly over the back axle" | press-kit wording (LUS-KIT, dead link). Compatible with the OM: the luggage compartment itself sits over the rear axle; the battery is at its left side | [OFF] | M |
| **Capacity / type** | **S75D31R, 12V-56AH (5-hour rate)** - US/Canada LFA supplement (Dec 2010) | [OFF] SUPP p.112; EPC 28800-45090 (US catalogue, per official-sources.md) | H |
| 48 Ah | "Battery capacity, voltage and Ampère hour 12V-48AH" in the Lexus UK launch specification, 21 Oct 2009 (pre-production data) | [OFF] https://media.lexus.co.uk/lexus-lfa/ (via /wp-json/wp/v2/posts?slug=lexus-lfa) | H (that it was published), L (for production cars) |
| Chosen | S75D31R. The 48 Ah figure is a 2009 pre-production value (or a different rating basis); no market-specific 48 Ah production battery was found | [EST] | M |
| Size | JIS D31 case 306 L x 173 W x 200 H (225 incl. terminals); R = positive terminal on the right when viewed from the terminal side | JIS D31 standard dimensions [REV general knowledge of the JIS size code] | M |
| Hardware | tray 74410 (pressed tray with a raised boss and slots), hold-down bar 74453A on two J-bolts 74451B, nuts 90179-08038; battery 28800; sensor/cable 28885B; terminal cover 28800D | [OFF] EPC sheets "Battery Carrier" (742992) and "Battery & Battery Cable" (827251) | H |
| Position | x ~2,450 ... 2,760 (long side fore-aft), y -560 ... -385, z ~490 ... 715 (top under the luggage-floor cover) | [EST] beside the transaxle's left differential cover, ahead of the left radiator | L |


## 12. Master hard-point table (the one consistent set)

One set, front to rear, to replace the conflicting values in the other briefs. LHD; y = 0 unless stated; heights at
kerb. Interference was checked pairwise along x (gaps in the last column). Builders should take every value from here
and keep only shapes/details from the other briefs.

| # | Hard point | x | y | z | Gap / check | Conf. |
|---|---|---|---|---|---|---|
| 1 | Nose tip / front bumper face | -940 (US drawing -933) | 0 | ~465 | official overhang 940 (930-940 US) | H |
| 2 | Bonnet leading edge | -830 | 0 | 636 | front-view line | M-H |
| 3 | Air boxes (2) top | -760 ... -280 | +/-30 ... 450 | top must follow the bonnet underside: <= ~640 at x -760 rising to <= ~760 at -280 | bonnet underside 650 ... 775 there; powertrain.md's flat top 720 would cut the bonnet ahead of x ~-560 | L |
| 4 | Crank-pulley face | **-115** (-250 ... -20) | 0 | crank 300 | air boxes end at -280 | L |
| 5 | Front axle / wheel centres | **0** | +/-790 | **333** | drawing circle centre 333 | H |
| 6 | Bonnet centre line | | 0 | **842 at x 0; 862 at 200; 873 at 340** | | M-H |
| 7 | Surge-tank cover top | **+90 ... +500** | +/-250 | **815-820** | 10-35 under the bonnet/cowl | L-M |
| 8 | Bonnet rear edge (centre / corners) | **+340 / +480...500** | 0 / +/-625...640 | ~870 / ~876 | | M |
| 9 | Cowl louvre 55781E | +340 ... +470 | +/-660 | 850-873 (channel) | | M |
| 10 | **Windscreen glass base, centre / corners** | **+480 / +658** | 0 / +/-673 | **873 / 885** | | M-H |
| 11 | Dash panel top / toe board | +520...570 / +330...720 (footwells forward, tunnel recess rear) | +/-700 | 780-840 / 160-450 | behind the surge tank (+500) | L |
| 12 | Block rear / bell joint | +520 ... +635 | 0 | | | L |
| 13 | A-pillar outer foot = DLO / door front-top corner | **+762** | +/-757 | **852** | | H |
| 14 | Front counter-gear housing | +635 ... +1,005 | 0 | 140-470 | | L |
| 15 | Steering-wheel centre (mid adjust); column 16.3 deg | **~960** | -360 | **~690** | | L-M |
| 16 | AHP / pedal pads | ~500 / ~400-420 | -320 / -280, -420 | 175 / 200-330 | footwell beside the engine rear (see 8.2) | L |
| 17 | Torque tube (OD ~105) | **+1,007 ... +2,041** | 0 | **axis 385** | | M |
| 18 | Tunnel exhaust pipes (2) | +700 ... +2,000 | +/-45 | axes 220 | under the tube, 2-storey | L-M |
| 19 | **Windscreen header, centre / corners** | **+1,270 / +1,340** | 0 / +/-548 | **1,172 / 1,148** | plan photo 1,278; drawing 1,260 | M-H |
| 20 | **Driver H-point (mid slide)** | **1,350** (1,249 ... 1,451) | **-360** | **290** (+0...42) | | M |
| 21 | Driver head centre (design) | ~1,440 | -360 | ~990 | roof inner ~1,170 -> ~60 over a helmetless head top | M |
| 22 | Seat cushion front edge (mid) | ~950 | -360 | ~310 | | L-M |
| 23 | Roof crown (outer) | 1,600 ... 1,800 | 0 | 1,218-1,222 | | H |
| 24 | Head-restraint top (mid slide) | ~1,670 | -360 | ~1,010 | B-post at ~2,030 (z 1,000) | L-M |
| 25 | Door rear shut line at belt / at z 330 | 2,019 / 1,750 | | 900 / 331 | | M-H |
| 26 | Cabin rear wall (floor upstand) | 1,680 ... 1,740 | +/-650 | 160-520 | >= 100 behind the rearmost seat back | L-M |
| 27 | **73 L saddle tank** | **1,760 ... 2,200** | legs |y| 110-430 | 165-520 | bridge clears the tube top (437) | L-M |
| 28 | Partition glass 68515 | 1,950 (z 600) -> 2,130 (z 1,070) | +/-525 | 600-1,070 | | L |
| 29 | Roof / hatch-glass joint | 2,220-2,230 | 0 | ~1,175 | | M-H |
| 30 | **Transaxle case** | **2,041 ... 2,755** | +/-170 ... 230 | 172-470 | tank overlaps only its front 160 mm, legs outboard | L-M |
| 31 | Rear axle / differential centre | **2,605** | 0 (wheels +/-785) | diff ~320, wheels 333 | | M-H |
| 32 | Luggage floor | 2,000 ... 2,850 | +/-520 | ~600 | above transaxle (470) | L |
| 33 | Battery S75D31R (left of the luggage area) | 2,450 ... 2,760 | -560 ... -385 | 490 ... 715 | under its own cover | L |
| 34 | Main silencer | ~2,750 ... 3,250 | | ~300-450 | behind the transaxle [OFF wording] | L (powertrain.md) |
| 35 | Rear radiators + fans (2) | ~2,950 ... 3,400 | +/-(450...800) | ~300-650 | behind the rear wheels [OFF] | L |
| 36 | Tail extreme | +3,565 (drawing 3,558) | 0 | ~580 | | H |

Mass check (rough): engine CG ~+230 / 420, driver at mid-wheelbase, tank and transaxle ahead of / on the rear axle,
radiators and silencer behind it -> consistent with the official 48:52 target [EST].


## Resolved contradictions

Only contradictions that touch the package are settled here. "Wrong in" names the brief that holds the value to be
replaced (the other files were NOT edited).

| Topic | Correct value | Evidence | Wrong in |
|---|---|---|---|
| Windscreen base / cowl, centre line | glass lower edge **(480, 873)**; bonnet rear edge (340, ~870); cowl louvre between them; glass corners (658, +/-673, 885) | S401 front + side views (vector), T_6827 plan (white ends at x 340), EPC 552558A (cowl louvre 55781E, cowl top panel 55711) - section 1 | exterior-front.md (+340, 800: that is the bonnet edge, z too low); exterior-side-rear.md (520, 890: silhouette break); interior-cabin.md (660, 923: stale); chassis.md (z ~900 and dash +700...+900) |
| Windscreen header | **(1,270, 1,172)** centre, corners (1,340, +/-548, 1,148) | S401 front-view header line z 1,172 + side silhouette; T_6827 roof/glass boundary x 1,278 | exterior-side-rear.md (1,380, 1,200); exterior-front.md (+1,350, 1,150) x too far back; interior-cabin.md (1,300, 1,171) is closest |
| Windscreen rake | chord **20.8 deg** (base->header); local 22 deg in the lower half, 19-17 deg near the top | S401 silhouette slopes | exterior-front.md 22 +/-2 (local, fine) / chord 19 (wrong base point); exterior-side-rear.md 19.8 (wrong base point) |
| A-pillar base | glass lower corner **x 658** (z 885); outer pillar foot = DLO/door corner **(762, 852)** | S401 side line (658,887)->(762,852) | none wrong as such: exterior-front.md's +680 is the glass corner (+/-130 noted), exterior-side-rear.md's 760 is the outer foot; chassis.md's +850 is a structural guess (not a skin point) |
| Roof peak | flat crown **x 1,600-1,800**, z 1,218-1,222 | S401 silhouette (1,218 from 1,618 to 1,781) | identity.md (1,450-1,650 too early); exterior-front.md (+1,890 too late); interior-cabin.md 1,650-1,750 OK |
| Height over the front axle (nose silhouette at x 0) | **842** (bonnet middle / crown; the vents at y +/-300 lie on the silhouette) | S401 | exterior-front.md (crown ~797 at +96; bonnet 760 at x 0) too low; exterior-side-rear.md 846 (same line, +6 mm ground-line offset) |
| Bonnet centre line | 636 (x -830), 754 (-500), 814 (-200), **842 (0)**, 862 (200), 873 (340) | section 5 | exterior-front.md (680/735/760/785) |
| Bonnet extent | **x -830 ... +340** on the centre line; rear corners +480...500 | T_6827 + S401 | powertrain.md ("bonnet underside over x -820...+850") |
| Bonnet vents | a SYMMETRIC pair, y +/-232...386, x -160...+166, z 821-855 | S401 front view shows both vents mirror-imaged; T_6827 / T_6824 photos show two symmetric vents | official-sources.md's reading of EPC 533347C ("one forward-left of centre, one rear-centre") is a misreading of the oblique artwork |
| Front wheel arch | lip arc r ~410-425 about (0, 333); **top z 742** at x ~0; lip ends (+306, 628) / (-351, 557) | S401 side view | identity.md (top ~716, r 368-393); exterior-front.md (top 705, r 370) |
| Rear wheel arch | lip top **z 732** at x 2,605 (r ~400-413) | S401 | identity.md (700-720) |
| Wheel-centre height | **333** (drawing circle centre; r 347 tyre dipped 14 mm into the ground line) | S401 | identity.md 338, exterior-side-rear.md ~340 (drawing) - within 7 mm; chassis.md / exterior-front.md 335 fine |
| Engine longitudinal position | crank-pulley face **~ -115** (range -250 ... -20): AHEAD of the axle; block and CG behind it (CG ~+230) | T75 figure scaled 6.8 mm/px + underbody photo; "behind the front axle centreline" is LF-A concept/Roadster wording | none strictly wrong (powertrain.md -125 OK); identity.md's "V10 behind the front axle line" is true for the mass only |
| Crank height | **300 +/-20** | packaging between bonnet underside and undertray, T75 proportions | powertrain.md (340) |
| Surge-tank cover | x **+90 ... +500**, top **815-820** | section 3/5 | powertrain.md (+60...+700, top 870) |
| Torque tube | axis **z 385**, OD ~105, x ~1,007-2,041 | crank 300 + 85 offset; T75 figure | powertrain.md (z 425, x 970-2,010), chassis.md (z 330, Ø 90, tunnel to 2,100) |
| Tunnel exhaust pipes | axes ~220, bottoms ~190, y +/-45 | T75 figure | powertrain.md (220-320 band OK); chassis.md (~190 = pipe bottom, OK) |
| Torque-tube contents | an INPUT SHAFT in the tube on "rubber insulators with integrated bearings" (functionally the propeller shaft) | SUPP p.38 text and figure; EPC "Tube Assy, Drive Torque W/Input Shaft" 376A0 | powertrain.md's "propeller shaft on 2-3 bearings" is the same thing under another name - use Toyota's term |
| Transaxle | case **2,041-2,755**, differential on the axle line, gear case AHEAD of it | TMC09J "transmission ... ahead of the rear axle"; T75 figure | chassis.md ("centred 2,450-2,700"); identity.md ("over the rear axle", UK release wording = the differential) |
| Fuel tank vs cabin | tank **1,760-2,200**, z 165-520, legs |y| 110-430; cabin rear wall 1,680-1,740 | EPC 772915E / 583981C topology + seat positions | powertrain.md (1,700-2,400, overlaps the seats of the cockpit brief) |
| Driver H-point | **(1,350, -360, 290)**, slide 1,249-1,451 | T_6841 head at x 1,440; TMC09J mid-wheelbase seating | interior-cockpit.md (1,790, -440, 280; slide 1,689-1,891); identity.md (1,250-1,400, -330, 300) and chassis.md (1,450, +/-330) within tolerance; interior-cabin.md (1,350, -360, 300) matches |
| Seat lateral position | **y +/-360** (720 apart) | section 7 | interior-cockpit.md (-440); identity.md / chassis.md (+/-330) slightly inboard |
| Heel point / pedals | AHP **(~500, -320, 175)**, pads x ~400-420 | H-point - L53 | interior-cockpit.md (890 / 760); interior-cabin.md (450 / ~300) is close |
| Steering wheel | centre **(~960, -360, ~690)**, column 16.3 deg, wheel plane 16.3 deg from vertical, Ø360 | SUPP p.23 vector figure; TPI p.39-40 | interior-cockpit.md (1,340, -440, 750; 22 deg; Ø "not published") |
| Steering-wheel diameter | **Ø360** | TPI p.39-40 [OFF] "Φ360の小径ステアリングホイール" | interior-cockpit.md ("not published") |
| interior-cabin.md "sibling" exterior values | use section 1 / exterior-side-rear.md: cowl/glass base (480, 873), header (1,270, 1,172), door front 722-773, door rear 2,019 at the belt, beltline 854-900 | S401 | interior-cabin.md 1.2 |
| Rear bulkhead | lower wall **1,680-1,740**; shelf 1,740-1,960 at z 520-560; partition glass 1,950 -> 2,130 | section 9 | chassis.md (1,950-2,150 = the partition glass zone, not the wall); interior-cabin.md (1,880 +/-60 = mid-height of the partition) |
| Battery | **left side of the luggage compartment**; **S75D31R 12 V 56 Ah (5 h)** for production (US); 48 Ah was the Oct 2009 UK launch figure | OM77006U p.267 (PDF); SUPP p.112; LUK09 | identity.md / powertrain.md / interior-cabin.md (48 Ah as the production value); powertrain.md (x ~2,600, z ~650 "over the back axle" on the centre line) |
| TMS 2009 wire-frame display | official production POWERTRAIN CUT MODEL, not the Fujimoto "Crystallised Wind" acrylic piece (LF-A-based, no mechanicals) | section 4 | 3d-assets.md 6.1 + verification note; powertrain.md "Fujimoto" contamination worry is unfounded, but its x values carry +/-150 mm perspective error |
| Minimum ground clearance | **115** (EU/JP, lexus.jp "欧州仕様"), **110** (US/Canada SUPP p.100/108) - both official, market-dependent | sources as cited in the briefs | nothing wrong; a model must pick one market (EU car: 115) |
| Front CFRP cross rod | CFRP "performance rod" crossing the bay just ahead of the throttle domes, x ~ -150 ... -50, z ~740-770 (bonnet underside ~795 there); separate aluminium "delta brace" low down | TPI p.46 (names, materials) + bare-chassis photos (position) [MEAS L] | chassis.md box (x -350...+200, z 450-650) is a generic envelope |


## Part list

New entries (not in the other briefs) and CORRECTIONS to existing ids (marked "correction"). Positions refer to
section 12.

| id | name | category | zone | visible when assembled | description | key facts |
|---|---|---|---|---|---|---|
| cowl-top-ventilator-louvre | Cowl louvre with fresh-air inlet | body | exterior | yes | Black plastic louvre between the bonnet's rear edge and the windscreen; it hides the wiper linkage and lets fresh air into the cabin heater. | EPC 55781E; x +340...+470, z 850-873, spans the A-pillar feet; mesh-covered inlet in one end of its centre section. Correction to exterior-front.md "cowl" (it is a louvre panel, ~130 mm deep in plan, not a bare channel) |
| cowl-fresh-air-boxes | Fresh-air inlet boxes (2) | HVAC | engine-bay | no | Plastic boxes under the louvre that lead outside air to the heater unit behind the dash panel. | EPC 55810F, 55813B; under x +380...+500 |
| cowl-top-panel | Cowl top panel (glass support) | body structure | engine-bay | no | Arched member on top of the dash panel that carries the windscreen's lower edge. | EPC 55711; x +470...+520 at the centre, z 840-860; arc follows the glass base (480,0) -> (658, +/-673) |
| dash-panel | Dash panel (firewall) | body structure | engine-bay | X-ray | The CFRP sandwich bulkhead between engine bay and cabin; the steering column, pedals and HVAC mount on it. | correction: top x +520...570 (z 780-840); toe boards in the footwells x ~330-450; central recess for the engine rear and counter-gear housing to x ~720; EPC 55101 + insulator 55210 |
| engine-1lr-gue | 1LR-GUE V10 (position) | engine | engine-bay | yes | Front-mid V10 whose accessory end sits just ahead of the front axle and whose mass sits behind it. | correction: pulley face x ~-115, block rear +520...635, crank z 300, CG ~(+230, 0, 420) |
| surge-tank-cover | Surge-tank top cover (position) | induction | engine-bay | yes | Visible top of the engine under the bonnet. | correction: x +90...+500, top z 815-820 (not 870; not to +700) |
| front-transmission | Front counter-gear unit (position) | drivetrain | engine-bay | X-ray | Bell housing with the clutch and the 1.259 counter gear that lifts the drive 85 mm. | correction: x +635...+1,005, input z 300 / output z 385 |
| torque-tube-intermediate-case | Torque-tube intermediate case | drivetrain | underbody | X-ray | Bell-shaped casting that joins the torque tube to the front counter-gear unit and carries the front of the input shaft. | EPC 376C0-77010 (4 bolts underneath); x ~1,007...1,090; with sleeve 376B3 and splined stub shaft 376B2 |
| torque-tube | Torque tube (position) | drivetrain | underbody | X-ray | Rigid tube tying engine and transaxle together. | correction: x ~1,007...2,041, axis z 385, OD ~105, 8-bolt rear flange (91552-81035 x8), long front bolts 90105-08462 x7 |
| input-shaft | Input shaft inside the torque tube | drivetrain | underbody | no | The fast-spinning shaft that carries torque from the counter gear to the gearbox, on rubber-insulated bearings. | SUPP p.38 (Toyota's name; = the "propeller shaft" of other briefs); speed = crank / 1.259; Ø ~35-45 [EST] |
| transaxle | ASG transaxle RB60M (position) | drivetrain | underbody | X-ray | Six-speed gearbox and Torsen differential behind the cabin, gear case ahead of the rear axle. | correction: case x 2,041...2,755, z 172-470, diff centre (2,605, 0, ~320) |
| fuel-tank | 73 L saddle tank (position and shape) | fuel | underbody | X-ray | Fuel tank behind the cabin wall whose two legs straddle the torque tube / transaxle nose. | correction: x 1,760...2,200; legs |y| 110-430, z 165-520; bridge underside ~450; two pump openings on the legs (main 77010 with sender, sub 77024A); EPC 77001A |
| fuel-tank-protector | Fuel-tank under-protector | fuel | underbody | no | Saddle-shaped shield under the tank against stones and heat. | EPC 77606, 6 clips 77512-35140; z ~150-170 |
| fuel-pump-access-covers | Fuel-pump service covers (3) | body | interior (luggage) | no (under trim) | Covers in the shelf behind the seats that give access to the two in-tank pump modules. | EPC 58331C x2 (round, one per tank leg, y ~ +/-260), 58332C (rectangular); on the floor 58110 rear upstand/shelf, x ~1,740-1,960, z ~520-560 |
| evap-canisters | Charcoal canisters (2) | fuel | underbody | no | Store fuel vapour from the tank until the engine purges it. | EPC 77740 (main), 77701W (second); lines 77241/77262/77264 run forward |
| cabin-rear-wall | Cabin rear wall (floor upstand) | body structure | interior | partly | CFRP wall behind the seats that separates the cabin from the fuel tank. | x 1,680...1,740, z 160-520, part of floor 58110 |
| partition-glass | Partition glass (position) | glazing | interior | yes | Polycarbonate screen behind the seats. | correction: lower edge (1,950, z 600) -> upper edge (2,130, z 1,070), ~1,050 wide, leaning back ~21 deg; EPC 68515 with 3 stoppers 68525 and side weatherstrips 64814D |
| seat-track | Power seat track (per seat) | seats | interior | partly | Motorised rails that slide (202 mm) and raise (42 mm) the seat. | EPC 72010; two rails at y -360 +/-190, x ~1,080...1,560 (mid), top ~z 200 |
| seat-back-frame | CFRP seat-back frame | seats | interior | partly (lower flank) | Carbon shell that forms the backrest and head-restraint structure. | EPC 71013S ($61k part per official-sources), SUPP p.20 "frames made from CFRP" |
| driver-seat | Driver seat (position) | seats | interior | yes | — | correction: H-point (1,350, -360, 290), slide 1,249...1,451; cushion front ~950; head-restraint top ~(1,670, 1,010) |
| steering-column | Steering column (geometry) | steering | interior | partly | Tilt/telescopic column with the paddles fixed to it. | correction: axis 16.3 deg above horizontal (15.0-17.6), wheel plane 16.3 deg from vertical; wheel centre ~(960, -360, 690); telescope 40, tilt 2.6 deg about a far-forward fulcrum |
| battery | 12 V battery (type and place) | electrical | interior (luggage) | under cover | Starting/service battery in the luggage area. | correction: S75D31R, 12 V 56 Ah (5 h), JIS D31 306 x 173 x 225; LEFT side of the luggage compartment, x ~2,450-2,760, y -560...-385, z ~490-715 |
| battery-tray-clamp | Battery tray and hold-down | electrical | interior (luggage) | no | Tray and bar with two J-bolts that hold the battery. | EPC 74410 tray, 74453A bar, 74451B J-bolts x2, nuts 90179-08038 x2 |
| luggage-floor-board | Luggage floor board and mats | interior | interior (luggage) | yes | Floor of the small luggage area under the hatch glass. | EPC 64701 board, 65351 two-piece mat, 64230C net; z ~600, x 2,000-2,850 |
| wire-frame-cut-model | (reference only) TMS 2009 powertrain cut model | reference | — | — | Not a car part: official display used for the X-ray look. | production powertrain in a white wire body (section 4) |


## Reference images

| URL | What it shows | View | Resolution | Measurement use |
|---|---|---|---|---|
| https://assets.sia.toyota.com/publications/en/om-s/OM77021U/pdf/11LFA_OM77021U_101207.pdf (PDF p.110 = printed p.108, drawing S401-01) | official dimensioned side + front + rear views, VECTOR | orthographic | vector (exact) | BEST: read paths with pdftocairo -svg; mappings in section 1.1 |
| same PDF, PDF p.25 (printed p.23) | steering column side view, tilt fulcrum, tilt/telescope ranges, VECTOR | side | vector | column angle 15.0-17.6 deg |
| same PDF, PDF p.23 (printed p.21) and p.40 (printed p.38) | seat adjustment ranges; torque tube / counter gear / crank axis figure | side | vector | topology only (no scale) |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6827-scaled.jpg | true plan view (white US car) | top | 2560 x 2048 | YES: x = -940 + (2407 - u)/0.481, y = (v - 921)/0.4902; bonnet edge 340, header 1,278 |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6841-scaled.jpg | near-side elevation on track, helmeted driver | side (slightly from the front) | 2560 x 2048 | YES with the projective fit of section 6.1 (head x 1,440) |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6824-scaled.jpg | front, raised camera: bonnet rear edge meets the glass with only the wiper band between | front 3/4-high | 2560 x 2048 | qualitative |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6819-scaled.jpg | cabin through the open driver's door from above | high 3/4 | 2560 x 2048 | qualitative (seat inside the door aperture) |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2014/03/LFA-servicing-3-scaled.jpg | front underbody, undertray off: sump between the front wheels, rack, catalysts beside the clutch housing, tunnel | from below | 2560 x 1709 | qualitative/L (engine x) |
| https://www.toyota.co.jp/jpn/company/history/75years/data/automotive_business/products_technology/technology_development/drive_train/images/supplement_img62.jpg | official drivetrain side layout | side (near orthographic) | 455 x 131 | YES for proportions (6.8 mm/px, diff centre at x 2,605) |
| https://www.toyota.co.jp/jpn/company/history/75years/data/automotive_business/products_technology/technology_development/drive_train/images/supplement_img64.jpg | 4-mount layout (2 at the engine, 2 at the transaxle) | plan | 336 x 146 | mount positions, proportions |
| https://epc.partsbooster.com/schemas/toyota/7a75a18eabe90adc7aef0aef111ce0b7.png | EPC Cowl Panel & Windshield Glass | exploded 3/4 | 760 x 1112 | parts/topology |
| https://epc.partsbooster.com/schemas/toyota/e9359dcfea509a63d6496a3a5b8e951c.png | EPC Front Fender Apron & Dash Panel | exploded 3/4 | 1592 x 1099 | dash panel shape |
| https://epc.partsbooster.com/schemas/toyota/43ed82ef6b67e32e799124f02bfd1a93.png ; .../a8eb2697894a929196b6c5e5a0125b29.png | EPC Fuel Tank & Tube 1/3, 2/3: saddle tank shape; plan outline with pump openings | exploded / plan | 1592 x 1099 | tank shape |
| https://epc.partsbooster.com/schemas/toyota/32625af7603ce9133c0c9623577a733f.png | EPC Floor Pan & Lower Back Panel: floor 58110 with tunnel, footrest, pump access holes, rear floor and rear frame | exploded 3/4 | 1592 x 1099 | floor/bulkhead shape |
| https://epc.partsbooster.com/schemas/toyota/ae5451dad6361219d6bc2881ab0baf8f.png | EPC Room Separator & Glass (partition 68515) | exploded + key sketch | 760 x 1112 | partition shape |
| https://epc.partsbooster.com/schemas/toyota/84c89cdcd03256081d8b41044d95b304.png | EPC Front Seat & Seat Track 2/4 (seat, CFRP back frame, power track 72010) | exploded | 1592 x 1099 | seat build-up |
| https://epc.partsbooster.com/schemas/toyota/93ecba61f26efee35a0c385ef08e8fff.png | EPC Propeller Shaft 370757: torque tube 376A0, intermediate case 376C0, stub shaft | exploded | 1592 x 1099 | tube flanges, bolt counts |
| https://epc.partsbooster.com/schemas/toyota/518cb187bfd3df3e9d10be318ccc872f.png ; .../718c363626a568a64eef6f66c6bc4706.png | EPC Battery Carrier; Battery & Cable | exploded | 760 x 1112 | battery hardware |
| https://epc.partsbooster.com/schemas/toyota/da44f28df5fbe94ea514f7f91b259521.png | EPC Package Tray Panel & Luggage Compartment Mat | exploded | 1592 x 1099 | luggage trims |
| https://upload.wikimedia.org/wikipedia/commons/c/c2/Lexus_LFA_engine_bay%2C_without_bodywork.jpg | bodyless car TMS 2011: engine, air boxes, CFRP rod, cowl | front, high | 3456 x 2304 | qualitative |
| https://upload.wikimedia.org/wikipedia/commons/e/e1/Lexus_LFA_bare_chassis_front_2011_Tokyo_Motor_Show.jpg | same car, front-left high 3/4 | 3/4 | 2560 x 1707 | qualitative |
| https://upload.wikimedia.org/wikipedia/commons/5/57/Lexus_LFA_interior.jpg | same car through the door aperture: carbon RECARO bucket (NBR test car), sill, footwell bracket | side 3/4 | 3456 x 2304 | qualitative |
| https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Yamaha_V10_engine_in_a_Lexus_LFA_%2852555420262%29.jpg/1920px-Yamaha_V10_engine_in_a_Lexus_LFA_%2852555420262%29.jpg | bonnet open (Essen 2022): cowl louvre with mesh inlet, surge tank right in front of it, bonnet prop | front-left 3/4 | 6839 x 4568 orig | qualitative (cowl) |
| https://upload.wikimedia.org/wikipedia/commons/b/b1/Lexus_LFA_Cut-away_Frame.jpg ; https://asset.watch.impress.co.jp/img/car/docs/323/349/tms143.jpg | TMS 2009 powertrain cut model (wire body + real hardware) | low 3/4 / low side | 2816 x 1880 / 864 x 575 | X-ray look; x only +/-150 mm |
| https://upload.wikimedia.org/wikipedia/commons/f/ff/Lexus_LFA_000.JPG | Crystallised Wind acrylic objet (NOT a cut model) | 3/4 | 1280 x 680 | identity check only |
| https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Toyota_Automobile_Museum%2C_Nagakute%2C_Aichi_%288554201605%29.jpg/1920px-Toyota_Automobile_Museum%2C_Nagakute%2C_Aichi_%288554201605%29.jpg | bodyless cut car (fixed wing) at the Toyota Automobile Museum | front-left 3/4 | 2560 x 1920 | qualitative |


## Gaps and estimates

Not found (searched or checked, 2026-10-25):
- No official H-point, accelerator heel point, pedal or steering-wheel coordinates. The Toyota press book's packaging
  chapters (p.6-8, 9-10, 11-12) would hold them but only p.31-48 is archived (Wayback CDX checked for every chapter
  file; all.pdf archived only as a 2020 404). Car Graphic / Motor-Fan originals for the 720 mm seat spacing were not
  reachable.
- No published engine dimensions (length, height, bore pitch) for the 1LR-GUE; no official crank height.
- The 85 mm counter-gear offset is from Japanese Wikipedia without a reference; it sets one of the two scale checks
  of the T75 figure.
- The fuel tank, partition, battery and luggage floor have topology from the EPC artwork but no coordinates.
- Which end of the cowl louvre carries the HVAC inlet mesh (the EPC view is oblique; the Essen photo suggests the
  car's left) - not settled.
- The footwell-vs-exhaust clearance (section 8.2) is unresolved by any source.

Estimated (and how):
- Engine x positions: T75 side figure at 6.8 mm/px anchored at the differential = rear axle (+/-6 % scale ->
  +/-100-150 mm at the engine front), cross-checked qualitatively with the underbody photo; pulley face -115 has a
  range of -250 ... -20.
- Crank z 300: squeezed between the bonnet underside (outer surface measured, skin thickness 20-35 mm estimated) and
  the undertray; +/-20.
- H-point x 1,350: from the helmet in T_6841 (+/-50) minus a 50-200 mm head-to-H-point offset; z 290 from an
  assumed carpet height 160 and H30 ~130. Seat rails, cushion edge, head restraint follow from typical bucket-seat
  proportions (interior-cabin.md 2.2).
- Steering-wheel centre from typical low-sports-car offsets to the H-point; only the column ANGLE is official (vector
  figure, assumes a level side view).
- Fuel tank: 440 x 2 x 320 x 355 envelope sized to 73 L with a ~15-25 % shape/ullage allowance; position from the
  seat-back clearance and "ahead of the rear axle".
- Partition glass, cabin rear wall, luggage floor, battery: placed from the EPC topology, the roof/hatch joint (S401)
  and the transaxle top; +/-60-100 mm.
- Dash panel: placed between the surge-tank rear end and the glass base; toe boards from the pedal estimate.
- Bonnet underside = outer surface minus ~25-28 mm.

Method notes (for the verifier): all images were viewed through the WebFetch tool (the harness keeps its own copy;
nothing was saved by this researcher) and measured with PIL in memory; the OM77021U drawings were parsed from the PDF
piped through pdftocairo to stdout. The parsed coordinate list of the p.108 drawing was held in RAM (/dev/shm) during
the session and deleted afterwards.

