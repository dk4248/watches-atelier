# ASTON MARTIN DBS 770 ULTIMATE COUPE - SUPPLEMENT 4: ANIMATION DATA AND REPEATED-FEATURE COUNTS

(Targeted follow-up to identity.md, exterior-front.md, exterior-side-rear.md, chassis.md, powertrain.md,
interior-cockpit.md, interior-cabin.md, official-sources.md. Research date 2026-10-25.)
STATUS: COMPLETE for this run (research and verification only; synthesis/implementation deferred by the owner).

Conventions: mm, kg, degrees, rpm, s. Vehicle frame = OEM body grid: origin on the ground under the FRONT axle
centreline on the car's centre plane; +X rearward (rear axle x = +2805), +Y to the driver's right, +Z up; kerb
ride height. Left-hand drive described; RHD noted. Tags: [OFF] Aston Martin / supplier document (URL),
[REV] review, auction, dealer, forum, third-party catalogue (URL), [MEAS] derived from images or numbers
(arithmetic shown), [EST] engineering estimate (basis stated). Confidence H/M/L. "(DBS SL)" = the fact comes
from a DBS Superleggera source; carried to the 770 only where stated.

## Sources

| # | Source | URL | Notes |
|---|---|---|---|
| G | DBS Superleggera Owner's Guide 20MY, LY73-19A321-AA, Issue 1 (book dated 9 May 2019), 331 pp | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf | LIVE PDF, read by streaming it through pdftotext (no file saved). Page refs "G p.x.y". The only owner's guide for this body; no 770 guide exists (official-sources.md S6a) |
| R1 | 770 Ultimate launch release, 18 Jan 2023 | https://www.astonmartin.com/en/our-world/news/2023/1/18/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martin-s-super-gt-flagship | LIVE |
| R2 | DBS SL launch release, 26 Jun 2018 | https://www.astonmartin.com/en/our-world/news/2018/6/26/introducing-the-new-dbs-superleggera-two-illustrious-names-one-magnificent-super-gt | LIVE |
| SPL | Service Policy Letter SPL-30-1754 "DBS 770 Ultimate" (28 Apr 2023) | https://static.nhtsa.gov/odi/tsbs/2023/MC-10236664-0001.pdf | 770 'new features' = power and battery only |
| EPC | Aston Store (Nicholas Mee) DBS Superleggera parts catalogue | https://www.astonstore.co.uk/product-category/complete-catalogue-new/aston-martin-dbs-superleggea-parts/ | independent reproduction of the OEM EPC, [REV] |

| 770S | DBS 770 Ultimate Specification sheet (PDF, 2023 launch kit) | https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/DBS%20770%20ULTIMATE%20Specification.pdf | LIVE; streamed to text. Steering 13.09:1, 2.27 turns, "Turning Circle 12m", CR 9.2:1, P Zero 265/35 + 305/30 R21 |
| SB | Service Bulletin SB-01-1153 "Bonnet hinge adjustment", Vantage 19MY (31 Oct 2018) | https://static.nhtsa.gov/odi/tsbs/2018/MC-10148365-9999.pdf | sister model; shows door gas strut on the door hinge in the wing cavity |
| DB11B | DB11 V12 service letter (80 A charger "to meet the demand of the radiator cooling fan") | https://static.nhtsa.gov/odi/tsbs/2018/MC-10146086-9999.pdf | sister model, fan singular |
| P1 | Pirelli catalogue pages (no circumference published) | https://www.pirelli.com/tyres/en-gb/car/catalogue/size/305_30-r21/104y ; https://www.pirelli.com/tires/en-us/car/catalog/size/305_30-r21/104y ; https://pirelli.com/global/en-ww/road/super-aston-martin | [OFF tyre maker] |
| T1 | tiresize.com tyre data (revs/mile) | https://tiresize.com/tires/Pirelli/P-Zero-265-35R21.htm ; https://tiresize.com/tires/Pirelli/P-Zero-R-305-30R21.htm ; https://www.tiresize.com/tires/Michelin/Pilot-Sport-4S-305-30R21.htm | [REV] |
| W1 | Wiper-blade retailers (DBS Coupe 2018-2024: 24 in + 24 in, push button) | https://www.windscreenwipers.co.uk/collections/aston-martin-dbs-coupe-2018-to-2024-windscreen-wiper-blades ; https://www.wiperblades.co.uk/collections/aston-martin-dbs-coupe-2018-to-2024-windscreen-wiper-blades | [REV]; direct fetch rate-limited (429), text via search |
| GL | astonmartins.com glossary "swan wing doors" (DB9/VH: 12 deg) | https://astonmartins.com/glossary_term/swan-wing-doors/ | [REV] 403 to fetcher; text via search |

## 1. Rev limit, idle and GT-mode upshift point

| Item | Value | Source / tag |
|---|---|---|
| Maximum engine speed | **7200 rpm** ("Maximum Engine Speed 7200 rpm", Performance table, next to "Maximum Power 533 kW / 715 Bhp at 6500 rpm") | [OFF G p.12.41] H for the DBS SL |
| Idle speed | **650 rpm** ("Idle Speed 650 rpm", Powertrain Specifications) | [OFF G p.12.39] H for the DBS SL |
| GT-mode automatic upshift (Touchtronic/manual mode) | "In Touchtronic mode, gear shifts take place automatically if engine speed exceeds **6800rpm**." (GT Mode paragraph) | [OFF G p.5.11] H |
| Sport-mode auto upshift | "In Touchtronic mode, the transmission will only automatically make a change from 1st into 2nd gear." | [OFF G p.5.12] H |
| Sport+-mode auto upshift | "Gearshifts are not done automatically from 2nd gear onwards in Touchtronic mode, allowing the driver to hold on to individual gears." (so the engine hits the 7200 limiter in 2nd-8th) | [OFF G p.5.12] H |
| Footnote on auto upshift at limits | "upshifts will occur automatically (Drive mode dependant: GT Mode: All Gears. Sport and Sport+: 1st to 2nd gear) if the engine speed rises or lowers to its maximum or minimum operating limits" | [OFF G p.5.7] H |
| Cold-engine rev restriction | below -20 deg C: do not exceed 4000 rpm until the coolant gauge is normal | [OFF G p.5.4] H |
| Quiet Start | hold START/STOP 3 s: bezel flashes red twice; exhaust volume reduced on start (valves held shut) | [OFF G p.5.4] H |
| Review statement "7000 rpm limit" (DBS SL) | Autotrader NZ road test: "keeps surging right up to its 7000rpm limit" | [REV] https://autotrader.co.nz/car-reviews/aston-martin-dbs-superleggera L (a road-tester's reading of the tach, rounded; the tach face is graduated to 8 with a red zone - see interior-cockpit.md) |

Did the 770 calibration change these? The 770 sources list exactly what changed: R1 ("modified air and ignition
pathways", "7% increase in maximum turbo boost pressure", gearbox "unique calibration for faster shifts"; power
770 PS at the SAME 6500 rpm) and SPL-30-1754 (only 'new features': power 760 bhp / 566 kW / 770 PS at 6500 rpm
and the Yuasa 70 Ah battery). Neither mentions a new rev limit or idle. The power peak did not move, so there is
no reason for the limiter to move. Decision: **770 max 7200 rpm, idle 650 rpm, GT-mode Touchtronic auto-upshift
6800 rpm, all carry-over [OFF DBS SL, EST H that they carry over]**. No 770-specific figure exists in any source
found (checked: R1, the 770 spec sheet (chassis.md S1, no rev or idle figure), SPL-30-1754; a web search for a 770
redline/limiter returned none; the owner's-guide index has no 770 guide, official-sources.md S6a).
The 7000 rpm value in powertrain.md is a reviewer's rounded tach reading and should be replaced by 7200;
powertrain.md's idle ~700 [EST] should be replaced by 650 [OFF].

Animation rules (from G):
- Idle 650 rpm warm; cold-start idle raised for catalyst heating (powertrain.md, OFF bulletin) - use ~1000-1200
  for the first 30-60 s [EST L: typical cat-heating idle; not published].
- Limiter 7200 rpm (hard cut: hold 7150-7200 with a small saw-tooth, ~5 Hz [EST L]).
- Auto upshift in Touchtronic: GT 6800 rpm in every gear; Sport 1st->2nd only (at the limiter); Sport+ 1st->2nd
  only; in D (automatic) shift points are calibration maps, not published.
- Tachometer needle/ring: 0-8 x1000 scale with a red zone from 7.2 [EST M; red zone start = max engine speed].

## 2. Firing order, bank naming, cylinder 1

### 2.1 Firing order (settled: OFFICIAL)
"Firing Order 1 - 7 - 5 - 11 - 3 - 9 - 6 - 12 - 2 - 8 - 4 - 10" printed in the Powertrain Specifications box of
the owner's guide, beside "Idle Speed 650 rpm" [OFF G p.12.39] H. This is the source that settles it:
powertrain.md's "[EST M]" tag on the same sequence should become [OFF H]. The 770 changed only boost, ignition
mapping and air path (R1) - a firing order cannot change without a new crankshaft, so it carries over [EST H].

Even 60 deg crank intervals (720/12) [physics, H]. Consequences that fix the numbering (all [MEAS H] from the
order itself):
- Reading every second entry gives 1-5-3-6-2-4 and 7-11-9-12-8-10 = the classic inline-six order on two banks of
  six: cylinders 1-6 are one bank, 7-12 the other, each numbered front to rear.
- Each odd-position cylinder is followed 60 deg later by the cylinder 6 numbers higher (1->7, 5->11, 3->9, 6->12,
  2->8, 4->10): cylinder n and n+6 share a crank pin (side-by-side rods, hence the 21.5 mm bank offset, powertrain.md).
  In a 60 deg vee two rods on one pin reach TDC 60 deg apart, so pin-mates fire 60 deg apart.
- Crank-angle TDC (firing) table, 0-720 deg: 1:0, 7:60, 5:120, 11:180, 3:240, 9:300, 6:360, 12:420, 2:480, 8:540,
  4:600, 10:660. Throw angles: pins 1&6 at 0 deg, 2&5 at 120 deg, 3&4 at 240 deg (six-throw, 120 deg apart, mirror-
  symmetric crank) [MEAS H from the order].

### 2.2 Bank naming (Bank A = RIGHT, Bank B = LEFT)
The owner's guide fuse tables split the engine circuits by bank and by side of the car [OFF G p.12.24-12.26] H:
- "Right Powerhold Fuse Box (C)": HEGO Sensor Bank A, Catalyst Monitor Bank A, Coolant Water pump A, MAF Sensor A,
  Cannister Purge A, Secondary Air Relay A, Fuel Injectors Bank A, Ignitions Coils Bank A, VCT unit A, Compressor
  Valve A, Secondary Air Injector A.
- "Left Powerhold Fuse Box (F)": HEGO Sensor Bank B, Catalyst Monitor Bank B, Coolant water pump Bank B, MAF Bank B,
  Cannister Purge B, Secondary Air Relay B, Fuel Injectors Bank B, Ignitions Coils Bank B, VCT Bank B, Compressor
  Valve B, Secondary Air Injector B, Exhaust Flaps (15 A), Sound regulator.
- "Right Side Engine Fuse Box (D)" has Secondary Air Pump A; "Left Side Engine Fuse Box (E)" has Secondary Air Pump B.
So the powerhold box that feeds a bank's injectors and coils is on that bank's side: **Bank A = right bank (+Y),
Bank B = left bank (-Y)** [OFF G, inference H]. Note "right/left" in the guide are the car's own sides (the
fuse boxes are named the same on LHD and RHD cars; the guide covers both hands of drive).

### 2.3 Cylinder 1 location
Not printed in G. Derivation: Aston Martin's V12 lineage (AM V12 from the Ford/Cosworth Duratec-based engine;
AE31 is a ground-up 2016 design that kept the 89 mm bore family) uses the Ford convention "cylinder 1 = front of
the right bank (Bank 1/A), 1-6 right bank front to rear, 7-12 left bank front to rear". With 2.1 (1-6 one bank,
7-12 the other) and 2.2 (A = right), the consistent reading is: **cylinders 1-6 = Bank A = right bank (+Y) front
to rear; 7-12 = Bank B = left bank (-Y) front to rear; cylinder 1 is the front cylinder of the right bank**
[EST M: numbering pattern H from the official firing order; right-bank assignment M (fuse-box A/B naming plus the
Ford convention); no Aston drawing of the numbering was found]. Because pin-mates 1 and 7 share pin 1 and cylinder
1 is, by the usual convention, the engine's front-most cylinder, the right bank's rod sits ahead of the left bank's
on each pin: the RIGHT bank is the FORWARD bank by 21.5 mm [EST M], matching powertrain.md 3.3.

Modelling positions: keep powertrain.md's bore-centre table (right bank 1..6 at x +40..+555, left bank 7..12 at
x +61.5..+576.5, 103 mm pitch [EST L]); this supplement only upgrades the numbering confidence.

## 3. Tyre dynamic rolling circumference

### 3.1 What Pirelli publishes
- Pirelli does NOT publish a rolling circumference for these sizes on its own pages. Checked: the UK catalogue
  page for 305/30 R21 104Y (https://www.pirelli.com/tyres/en-gb/car/catalogue/size/305_30-r21/104y) and the US
  catalogue/product pages (https://www.pirelli.com/tires/en-us/car/catalog/size/305_30-r21/104y ;
  https://www.pirelli.com/tires/en-us/car/catalog/product/new-p-zero/305_30-r21): they give only size, load index,
  speed symbol, OE marking (Porsche NF0/NF1 shown) and UTQG 220/A/AA - no diameter, rev/km or circumference [OFF
  Pirelli, checked 2026-10-25]. The Aston fitment page (https://pirelli.com/global/en-ww/road/super-aston-martin)
  says only "P Zero ... 265/35 front and 305/30 rear ... developed especially for the Superleggera ... 21" rims".
  The 770 spec sheet says "Pirelli P-Zero, Front 265/35/R21, Rear 305/30/R21, Bespoke Summer Tyres Designed
  Specifically for DBS" [OFF 770 spec sheet, chassis.md S1].
- Load indices (owner's guide): "maximum load rating not less than 825 kg front and 925 kg rear, or a load index
  of 101 (front) and 105 (rear)" [OFF G p.12.17] H. Retail listings of the P Zero sizes give 101Y XL and 104Y XL
  (104 = 900 kg < 925 kg). So the OE rear tyre must be LI >= 105 per the guide; the Aston-marked rear may be a 105
  build or the guide's minimum may simply be stated conservatively. For modelling this does not matter (sidewall
  text "305/30 ZR21 (104Y)" vs "(105Y)" - use 104Y as the commonly listed size, flag L).
- Pressures (cold): 2.6 bar / 38 psi front, 2.8 bar / 42 psi rear [OFF G p.12.17] H (settles the 41 vs 42 psi
  conflict: 42 psi is the guide's own figure; 2.8 bar = 40.6 psi arithmetically, the guide rounds to 42).

### 3.2 Best available figures (manufacturer revs-per-mile data relayed by tiresize.com)
US tyre makers publish "revolutions per mile" measured under load (SAE J1025-style), which is the dynamic
rolling circumference in another unit. tiresize.com relays these:
| Tyre | Revs/mile | Dynamic circumference = 1,609,344 / revs | Dynamic radius | Free OD (listed) | Source |
|---|---|---|---|---|---|
| Pirelli P Zero 265/35R21 101Y XL | 729 | **2,207.6 mm** | 351.4 mm | 28.5 in (724 mm) | [REV] https://tiresize.com/tires/Pirelli/P-Zero-265-35R21.htm M |
| Pirelli P Zero R 305/30R21 104Y XL | 736 | **2,186.6 mm** | 348.0 mm | 28.2 in (716 mm) | [REV] https://tiresize.com/tires/Pirelli/P-Zero-R-305-30R21.htm M (P Zero R, the sister pattern of the same size; same carcass dimensions within ~1 mm) |
| Michelin Pilot Sport 4S 305/30ZR21 104Y (cross-check) | 737 | 2,183.6 mm | 347.5 mm | 28.2 in | [REV] https://www.tiresize.com/tires/Michelin/Pilot-Sport-4S-305-30R21.htm M |

Cross-checks [MEAS]: ETRTO nominal free OD = 21 x 25.4 + 2 x 0.35 x 265 = 718.9 mm (front), 533.4 + 2 x 0.30 x 305
= 716.4 mm (rear); free circumference pi x OD = 2,258.5 / 2,250.6 mm. Ratio dynamic/free = 0.977 front, 0.972 rear,
i.e. the usual ~3.05 x OD rule for radial car tyres (3.05 x 718.9 = 2,192.6; 3.05 x 716.4 = 2,185.0). The two
data sets agree to within 15 mm (front) and 2 mm (rear).

**Chosen values: front 2,208 mm (r_dyn 351.4), rear 2,187 mm (r_dyn 348.0)** [REV-derived M]. The free (static,
unloaded) radii for drawing the tyre are 359.5 front and 358.2 rear (ETRTO nominal) - the drawn tyre is the free
shape; the rolling rate uses the dynamic circumference.

### 3.3 Animation numbers (both axles turn at slightly different rates)
| Quantity | Front | Rear | Arithmetic |
|---|---|---|---|
| Wheel rpm at 100 km/h | **755.0** | **762.2** | 100000/60 / C |
| Wheel rad/s at 100 km/h | 79.06 | 79.82 | x 2 pi / 60 |
| Wheel rpm at Vmax 340 km/h | 2,567 | 2,592 | 340000/60 / C |
| Engine rpm at Vmax (7th, overall 0.823 x 2.93 = 2.4114) | - | **6,249** | 2,592 x 2.4114 |
| Engine rpm at Vmax in 8th (overall 1.8752) | - | 4,860 | Vmax is reached in 7th (in 6th it would need 7,593 > 7,200 limit) |
Road speed per gear on the rear tyre (km/h per 1000 rpm / at the 7,200 limit / at the GT auto-upshift 6,800):
1st 8.96 / 64 / 61; 2nd 13.99 / 101 / 95; 3rd 20.89 / 150 / 142; 4th 26.03 / 187 / 177; 5th 34.10 / 246 / 232;
6th 44.78 / 322 / 304; 7th 54.41 / (drag-limited at 340) ; 8th 69.96 [MEAS from the official ratios G p.12.40].
Gear ratios: 5.000, 3.200, 2.143, 1.720, 1.313, 1.000, 0.823, 0.640, R 3.478, final 2.93 [OFF G p.12.40; 770 sheet
identical].
Rule for the model: rear wheel rpm = engine rpm / (gear x 2.93); vehicle speed = rear wheel rpm x 2.187 m; front
wheel rpm = speed / 2.208 m (front wheels turn 0.95 % slower than the rears). Wheels spin about the hub's local
+/-Y axis; with +X rearward, forward motion is a negative rotation about +Y on both sides (see chassis.md 13).

## 4. Steering lock angles and turning circle

### 4.1 The published figures, side by side
| Source | Ratio | Turns lock-to-lock | Turning circle | URL |
|---|---|---|---|---|
| DBS SL launch release, 26 Jun 2018 (spec attachment) | 13.09:1 | 2.4 | 12.4 m | [OFF] https://www.astonmartin.com/en/our-world/news/2018/6/26/introducing-the-new-dbs-superleggera-two-illustrious-names-one-magnificent-super-gt |
| DBS SL owner's guide 20MY (Aug 2019), "Steering" | (not given) "Electrically assisted, speed sensitive rack and pinion power steering. Column adjustment for reach and tilt." | **2.27** | **12.3 m** | [OFF G p.12.15] |
| 770 Ultimate specification sheet (2023) | 13.09:1 | **2.27** | **"12m"** (whole metres) | [OFF] https://autointernational.com.my/WebNews/Overseas/Year%202023/Mar%2023/Aston%20Martin_Unleashing%20DBS%20770%20Ultimate%20%20-%205%20Mar%2023/DBS%20770%20ULTIMATE%20Specification.pdf |

### 4.2 Reconciliation [MEAS, arithmetic below]
- 2.27 turns is not a 770 change: the SL owner's guide already prints 2.27 turns. The 770 sheet copied it. The
  770's only steering change is the "New solid mounted steering column" (the column's mounting, not the rack).
- 2.27 turns x 360 / 2 = **+/-408.6 deg** at the handwheel; / 13.09 = **31.2 deg mean road-wheel lock**.
- Pure Ackermann, wheelbase 2,805, front track 1,665 (tyre-centre path, kerb-to-kerb):
  12.0 m -> outer 27.87 / inner 37.63 deg (mean 32.75 = 2.38 turns at 13.09);
  12.3 m -> outer 27.14 / inner 36.38 (mean 31.76 = 2.31 turns);
  12.4 m -> outer 26.90 / inner 35.98 (mean 31.44 = 2.29 turns);
  2.4 turns -> mean 33.0 deg -> ~11.8 m.
- So the guide's pair (2.27 turns, 12.3 m) is self-consistent within 0.5 deg of mean lock (the difference is the
  normal non-linearity of the steering-arm geometry); the 2018 release's "2.4 turns" is NOT consistent with its own
  12.4 m (it would give ~11.8 m) and is treated as a copy error (the DB11 launch data is the likely origin [EST L]).
  The 770 sheet's "12m" is 12.3 m rounded to whole metres (the same sheet gives other figures to the mm), not a
  tighter circle: nothing in the 770 chassis changes (same rack ratio, same wheels/offsets, same tracks) could
  shrink it by 0.3-0.4 m.
- **Decision: handwheel lock +/-408.6 deg (2.27 turns) [OFF H]; turning circle 12.3 m kerb-to-kerb [OFF M]; full-lock
  road-wheel angles inner 36.4 deg, outer 27.1 deg [MEAS M]** (pure Ackermann about the rear axle line).
  identity.md's 37.6/27.9 and chassis.md's 38.8/28.6 come from the 12.0 m figure (chassis.md also measured the
  circle to the tyre's outer edge); interior-cockpit.md's +/-409 is right; chassis.md's +/-420 should be +/-409.

### 4.3 Animation table (linear rack 13.09:1, scaled x1.0175 so that full lock lands on 12.3 m; Ackermann split)
| Handwheel deg | Mean road-wheel deg | Outer wheel deg | Inner wheel deg | Kerb circle D (m) |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | straight |
| 45 | 3.50 | 3.43 | 3.56 | 93.6 |
| 90 | 7.00 | 6.74 | 7.25 | 47.8 |
| 180 | 13.99 | 13.00 | 14.98 | 24.9 |
| 270 | 20.99 | 18.83 | 23.15 | 17.4 |
| 360 | 27.98 | 24.30 | 31.67 | 13.6 |
| 408.6 (lock) | 31.76 | 27.14 | 36.38 | 12.3 |
Formula: mean = handwheel / 13.09 x 1.0175; outer/inner from cot(outer) - cot(inner) = 1665/2805 = 0.5936.
The wheels steer about the kingpin (steering axis), not the wheel centre; use chassis.md's UBJ/LBJ points for the
axis. Rack travel at lock: 13.09:1 with a typical ~50 mm/rev pinion -> 2.27 turns x ~50 = ~113 mm total
(+/-57 mm) [EST L], tie rods ahead of the axle (front-steer, chassis.md); EPAS motor on the rack housing (EPC "steering
rack heatshield" places the rack near the exhaust/engine underside).
RHD: identical rack and lock; the column and pinion move to the right.

## 5. Swan-door motion

### 5.1 What is documented
| Item | Fact | Source / tag |
|---|---|---|
| Hinges | each door hangs on an UPPER and a LOWER hinge assembly (L/R pairs) | [REV EPC "Front Door Closure (Coupe)": L/R Upper Door Hinge Assembly, L/R Lower Door Hinge Assembly, Front Door Gas Strut] H |
| Door strut | ONE "Front Door Gas Strut" per door (EPC lists the strut once per side) acting as the door holder/check | [REV EPC] M for the count. Analogue: on the 2018 Vantage the "door gas strut" is released "from its hinge" from inside the front-wing cavity next to the bonnet hinge (SB-01-1153, 31 Oct 2018, https://static.nhtsa.gov/odi/tsbs/2018/MC-10148365-9999.pdf, Fig. 1 key: "3. Door gas strut ... 6. Bonnet hinge ... 8. Door") [OFF, sister model] |
| Frameless glass index drop | "The window automatically lowers a small distance to clear the door seal when a door is opened. When the door is closed, the window automatically lifts against the body frame rubber seals." Distance not given | [OFF G p.3.6] H (behaviour); distance [EST M] 12 mm (industry norm 8-15 mm for frameless coupes) |
| Without power | "the door may require extra effort to open due to the window not dropping down. ... gently press against the top of the window whilst opening the door" | [OFF G p.2.10] H |
| Handle | flush handle: "push at point (A) and grab the emerging door release. Pull the door release to open the door"; front edge = keyless unlock switch, rear edge = lock switch; white LED in each handle on unlock, off after 40 s or on locking | [OFF G p.2.5] H |
| Swan angle | Aston's glossary: "The doors of the DB9 and other VH architecture cars open upwards at an angle of 12 degrees" | [OFF-ish, astonmartins.com is an Aston enthusiast/heritage site, REV] https://astonmartins.com/glossary_term/swan-wing-doors/ (403 to the fetcher; text relayed by search) L for the DBS SL, which is NOT a VH car (DB11 architecture) |
| Max opening angle, rise | not published for DB11/DBS SL/770 (searched: Aston pages, reviews, bulletins) | gap |

### 5.2 Kinematics for the model [MEAS geometry from the frame data + EST angles]
Treat each door as a rigid body rotating about ONE fixed axis through the two hinge pivots.
- Axis position (LH door, mirror y for RH): passes through the lower hinge pivot ~(x +725, y -905, z 390) and the
  upper hinge pivot ~(x +735, y -870, z 760) [EST L: just behind the front shut line (x 667-765, see Resolved
  contradictions) and inboard of the door skin (y +/-891-912), inside the A-pillar/front-wing cavity].
- Axis direction: top leaning INBOARD by alpha (this is what makes the door rise); swan value alpha = 12 deg [EST L,
  DB9 figure carried over]; the small rearward lean of the hinge pillar (~5 deg) adds a slight outward tilt of
  the door's top [EST L].
- Rise of a point at distance d behind the axis after opening by theta: dz = d sin(theta) sin(alpha); outward
  displacement d sin(theta) cos(alpha); fore-aft d (1 - cos theta). [MEAS, rotation about a tilted axis]
- Door rear edge d ~ 1,370 (axis x ~ 730 to rear edge x ~ 2,090-2,105).
- **Max opening angle theta_max = 65 deg [EST L]** (typical long coupe door; the strut's stroke sets it).
  Rear-edge rise at theta_max: 1,370 x sin65 x sin12 = **258 mm** with alpha 12; 1,370 x 0.906 x sin8 = 173 mm with
  alpha 8. Use alpha = 12 / rise ~260 for a visibly "swan" door unless a photo measurement says otherwise.
- Opening sequence for animation: (1) handle pops out (~10 mm, 0.2 s); (2) glass drops 12 mm (0.15 s);
  (3) door swings 0 -> 65 deg in ~1.2 s with ease-out (gas strut damped at the end of travel);
  close in reverse; glass lifts 12 mm after the latch closes.
- Gas strut: one per door, body end on the hinge pillar inside the wing, door end on the upper hinge arm, so it is
  hidden when shut and only glimpsed in the gap when open [EST M from the Vantage SB-01-1153 layout]; length
  ~230 extended / ~170 compressed, body Ø 18, rod Ø 8 [EST L].
- Easy Entry/Exit: when the driver's door opens the steering column moves to aid entry (set in Vehicle Settings),
  cancelled by the column lever or a memory recall [OFF G p.2.7]: animate the column retracting/raising by
  ~40 mm / ~3 deg [EST L].
RHD: doors identical; the emergency key lock barrel is "always in the door handle for the left side door" [OFF G p.2.9].
Volante: same doors; frameless glass identical.

## 6. Bonnet and boot-lid opening geometry

### 6.1 Bonnet (clamshell) - FRONT-hinged, rear edge lifts
| Item | Fact | Source / tag |
|---|---|---|
| Opening action | "Lift on the rear edges of the bonnet and pull upward and lift until fully open. The bonnet is then held open by two gas struts." | [OFF G p.12.9] H. The lift is at the REAR edge, so the hinges are at the FRONT: exterior-front.md (front-hinged, axis x ~ -650, z ~ 640) is right; official-sources.md part list ("hinged at the rear") is wrong |
| Closing | "lower the bonnet until it starts to fall under its own weight. At that point let the bonnet fall to close." (two latches; "Bonnet Latches" 5 A fuse) | [OFF G p.12.9, p.12.25] H |
| Release | button on the driver's end of the instrument panel; two emergency cables, one each side of the IP | [OFF G p.12.9] H |
| Parts | 2 gas struts (EPC "Bonnet Gas Strut"), L/R bonnet hinge assemblies (EPC lists "L/R Bonnet Hinge Assembly" and "Hinge Assembly Hood L/R"), "Adjustable Stop" (rubber buffers the closed bonnet rests on), "Support Bonnet Bumper" | [REV EPC Coupe-Bonnet] H for names |
| Opening angle | not published; **~45 deg** about the front hinge axis [EST L: enough for the rear edge (~1,100 mm from the axis) to clear head height: rise ~1,100 x sin45 = 780 mm] | EST |
| Struts | 2, one each side, lower end on the inner wing/strut-tower top near (x ~ -150, y +/-690, z ~ 700), upper end on the bonnet inner frame ~(x ~ -380, y +/-660) when closed [EST L]; extended length ~500, Ø 20 body / Ø 8 rod | EST L |
| Washer jets | 2 housings x 2 jets on the bonnet's REAR edge, so they lift with it | [OFF G p.12.14] H |
Animation: rotate the whole clamshell (incl. vents, jets, badges? - the wings badge is on the bonnet nose) about
the front hinge axis (x ~ -650, z ~ 640, parallel to Y) by 0 -> 45 deg in ~1.5 s, struts as two-body telescopes
re-aimed each frame between their two end points.

### 6.2 Boot lid (decklid)
| Item | Fact | Source / tag |
|---|---|---|
| Opening | release only: key fob button [3] (press and hold), exterior switch, or the cabin button; "The deck lid catch will release. Lift the lid." - **no powered opening** | [OFF G p.2.7-2.8] H |
| Closing | "Push the deck lid down and make sure that the catch engages. Once the catch engages, it automatically closes. If the deck lid is slammed shut, this is overridden." - **power cinch (soft-close latch) only** | [OFF G p.2.9] H |
| Emergency | luminous emergency release handle inside the boot | [OFF G p.2.10] H |
| Hinges / strut | L/R "Decklid Hinge Assembly" (gooseneck hinges inside the boot, under the rear screen base) + ONE "Decklid Gas Strut" | [REV EPC Coupe-Boot-Lid] H names, M count |
| Hinge location evidence | the fuel-flap emergency release is reached "behind the right side deck lid hinge" after moving the right boot side carpet | [OFF G p.12.49] H |
| Hinge axis | x ~ +3,320 (exterior-side-rear.md), y spans +/-~500, z ~ 1,000 [MEAS other file; EST M] | |
| Opening angle | ~70 deg [EST L] (lid ~480 long from hinge to the Aeroblade lip; rear edge rises ~450) | EST |
| Volante | do not open the lid while the roof is moving | [OFF G p.2.7] |

## 7. Wipers

| Item | Fact | Source / tag |
|---|---|---|
| Number / drive | 2 arms, each with its OWN motor: fuses "Left Side Wiper Motor" 30 A (left engine fuse box) and "Right Side Wiper Motor" 30 A (right engine fuse box) | [OFF G p.12.24-12.25] H; EPC "L/R Wiper Motor Assembly", "L/R Wiper Arm Assembly", "Wiper Spindle Cap", "Wiper Arm Restrictor", "Replacement Wiper Blades" [REV] H |
| Blade lengths | **24 in (~610 mm) driver AND 24 in passenger, slim push-button arm fitting** (DBS Coupe 2018-2024) | [REV] https://www.windscreenwipers.co.uk/collections/aston-martin-dbs-coupe-2018-to-2024-windscreen-wiper-blades ; https://www.wiperblades.co.uk/collections/aston-martin-dbs-coupe-2018-to-2024-windscreen-wiper-blades (text relayed by search; the pages rate-limited direct fetches) M; DB11 2016-2023 listed identically 24/24 (same screen) M. One other retailer says 26/20 (it mixes in the 2007-2012 DBS) - rejected |
| Speeds | stalk rotary: [1] off, [2] intermittent low rain-sensor sensitivity, [3] intermittent high sensitivity, [4] continuous slow, [5] continuous fast, [6] press = single wipe, hold = wash | [OFF G p.4.16] H |
| Cycle rates | not published. Use **slow 45 cycles/min, fast 65 cycles/min** [EST M: FMVSS 104 / ECE minimums are >= 45 for one speed, >= 20 for the lowest, and >= 15 cpm between them; typical OEM slow 45-50, fast 60-70] | EST |
| Pattern | not published. **Tandem (both arms park pointing to the passenger side, +y on LHD, and sweep up toward the driver's A-pillar)** [EST L]. Two independent reversing motors permit either tandem or opposed; equal 24/24 blades fit either. RHD: mirrored | EST L |
| Pivots (LHD) | driver pivot y ~ -560, passenger pivot y ~ +40, both at x ~ +560, z ~ 915 (just below the screen base at x ~ +590, z ~ 930, under the bonnet's rear edge) [EST L]. exterior-front.md's (-330, +250) assumed shorter, unequal blades; with 610 mm blades the driver pivot must sit further outboard | EST L |
| Parked position | flat along the screen base, arm tips pointing +y, blades at z ~ 935-950, mostly hidden under the bonnet trailing edge [MEAS exterior-front.md S7 close-up M; hidden part EST] | |
| Sweep angles | driver ~95 deg, passenger ~85 deg [EST L: a 610 blade on an arm of ~520 sweeping a screen 1,290 wide at the base, 1,180 at the top] | EST L |
| Arm | arm length ~520 pivot-to-blade-clip, gloss/satin black, flat beam blade [EST L] | |
| Washers | 2 jet housings x 2 jets on the bonnet's rear edge; reservoir 3.5 L | [OFF G p.12.14, p.12.13] H |
| Rain/light sensor | EPC "Rain and Daylight Sensor" (one unit, behind the mirror at the screen top) | [REV EPC] H name, position EST M |
Motion law: each arm angle phi(t) = phi_max x (1 - cos(2 pi f t)) / 2 (sinusoidal reversal at both ends), f = 0.75
Hz slow / 1.08 Hz fast; intermittent = one cycle then a pause of 2-15 s scaled by the rain sensor [EST].

## 8. Lamp light-guide counts and lighting animations

| Item | Fact | Source / tag |
|---|---|---|
| Headlamp functions | "LED high and low beam headlamps with integrated direction indicator, daytime running lights, position lamp, lock/unlock graphic theatre" | [OFF] DBS SL release spec, https://www.astonmartin.com/en/our-world/news/2018/6/26/introducing-the-new-dbs-superleggera-two-illustrious-names-one-magnificent-super-gt H |
| Tail-lamp functions | "Signature LED tail lamp with stop tail and dynamic indicator functions" | [OFF] same release H; 770 sheet: "LED Tail Lights - Red" (Smoked optional) [OFF 770 sheet] |
| Cornering | "turns on additional LEDs in the headlamps based on the steering angle of the front wheels" | [OFF G p.4.17] H. Animation: switch on the cornering segment on the inside of the turn above ~1/4 handwheel lock (~100 deg) below ~40 km/h [EST L] |
| Side repeaters | in the door mirrors | [OFF G p.12.33] H |
| LED point counts | NOT published (no Aston, supplier or review source gives a number). Headlamp DRL/indicator guide: ~30-40 visible points per lamp [MEAS L, exterior-front.md]; tail-lamp blade: one continuous light guide, no discrete points visible when lit (a light-guide/OLED-like line) [EST M from lit photos described in exterior-side-rear.md] | gap |
| Lock / unlock flash | lock: "The direction indicators will flash twice and all vehicle doors will lock"; unlock (disarm): "the direction indicators will flash twice" | [OFF G p.2.5-2.6] H |
| Handle LEDs | white LED in each handle on unlock; off after 40 s or on locking | [OFF G p.2.5] H |
| Auto relock | unlocked but no door opened within 40 s -> relocks and re-arms | [OFF G p.2.7] H |
| Alarm | siren 25 s cycles (max 10), indicators flash for 5 min | [OFF G p.2.13] H |
| Global open/close | hold unlock = unlock + open all windows; hold lock = lock + close windows (Volante: roof too) | [OFF G quick-start pages, ch.1/2.2] H |

Timing for the animations (none published by Aston; use the regulation envelope):
- Indicator flash: 90 flashes/min (1.5 Hz), ON 50 % (0.33 s on / 0.33 s off) [EST M: UN R48/R6 requirement is
  90 +/- 30 per minute; the 1.5 Hz centre value is the norm].
- Dynamic (sequential) tail indicator: segments light progressively INBOARD -> OUTBOARD, each stays lit until the
  end of the ON phase, whole sweep complete in ~200 ms from the start of the ON phase, then all off together
  [EST M: UN R6 sequential-activation rules as recalled - progressive, uniform, inboard to outboard, one continuous
  line; the 200 ms completion time is from memory of the regulation, not re-read]. Hazard mode: NO sweep (all on at
  once) [EST M: R6 amendment prohibiting sequential operation as hazard warning].
- Front indicator in the headlamp: not stated to be sequential ("integrated direction indicator"): flash the whole
  lower guide at once [OFF wording, EST M].
- "Lock/unlock graphic theatre" (welcome / goodbye): unlock = DRL guides sweep on from the inboard tip round the
  outboard end (~0.6 s), tail blade fills from the centre outward (~0.6 s), indicators double-flash, handle LEDs on;
  lock = indicators double-flash, then DRL and tail sweep off in reverse (~0.8 s) [EST L: shape from the press term
  "graphic theatre"; no video was analysed].

## 9. Suspension kinematics

| Item | Fact | Source / tag |
|---|---|---|
| Front type | "Independent double aluminium wishbone incorporating anti-dive geometry. Coil over aluminium monotube dampers and anti-roll bar." | [OFF G p.12.15] H (DBS SL; 770 "Front - Independent double wishbones" [OFF 770 sheet]) |
| Rear type | "Multi-link suspension with hollow-cast lower control arms and hot-forged aluminium link arms. Coil over aluminium monotube dampers and anti-roll bar." | [OFF G p.12.15] H |
| Front parts (per side) | Upper Arm and Bush Assembly; Lower Arm and Bush Assembly; a second "Arm & Bush Assembly" (= the lower wishbone is two pieces: lateral arm + fore-aft/tension member [EST M]); knuckle ("Carbon Brakes L/R Knuckle Assembly"); hub/bearing; camber/caster cam bolts M12 and M14 on the lower-arm inner pivots; coil-over "Front Spring And Damper Assembly" (KY73-18B036-CA); anti-roll bar + link + bushes | [REV EPC Front-Suspension, Front-Damper, Front-Stabiliser-1] H names |
| Rear parts (per side) | Upper Arm Assembly; Lower Arm and Bush Assembly (the hollow casting); Toe Control Arm; Torque Reaction Link; knuckle; hub/bearing; coil-over (KY73-18W002-CA Coupe, LY73-18W002-DA Volante); anti-roll bar + link + bushes | [REV EPC Rear-Suspension, Rear-Damper, Rear-Stabiliser] H names |
| Official rear-link count | No number is published. EPC gives FOUR members per side: upper arm (A-shaped, 2 inner bushes = 2 links), lower arm (cast, 2 inner bushes = 2 links), toe control arm (1), torque reaction link (1). Kinematically a 5-link equivalent (upper A-arm 2 + lower lateral 1 + toe 1 + the lower arm's fore-aft location shared with the torque reaction link) [EST M]. On the DBX the "torque reaction link" pins into the rear LOWER arm (NHTSA 26V200: "The pin for the torque reaction link may slide out of the rear lower suspension arm") [OFF sister model, https://static.nhtsa.gov/odi/rcl/2026/RCAK-26V200-7931.pdf as cited by search] -> model the DBS TRL as a short fore-aft link from the front of the lower arm to the subframe [EST M] | |
| Ride-height sensors, ADS | "Ride Height Sensor Assembly", "Low-G Accelerometer", "Adaptive Damping Control Module" | [REV EPC Ride-Height-Control] H names |
| Wheel travel, spring rates, bar sizes, damper stroke | NOT published by Aston or found in any review/aftermarket listing (searched) | gap; keep chassis.md's [EST L] travel (bump 55 / rebound 65 at the wheel) and bar sizes (~28 F / ~22 R) |
| Ground clearance | 120 mm excl. air dam, 90 mm incl. air dam (770 sheet) | [OFF] H - sets the bump-stop limit for any animated compression |
| Aftermarket reference | VelocityAP "Superlow" springs lower the DBS SL 45 mm front / 35 mm rear | [REV] https://cityperformancecentre.com/products/aston-martin-dbs-superleggera-superlow-progressive-taper-sport-lowering-springs - shows that at least ~45 mm of bump travel exists at the front beyond standard ride height [MEAS inference L] |
EPC diagram proportions: the EPC illustrations (Front-Suspension.jpg, Rear-Suspension.jpg at
https://www.astonstore.co.uk/wp-content/uploads/2024/06/) could not be re-read in this run (the site now returns a
Cloudflare block to scripted requests, and image files were not saved), so no new hardpoints were measured; use
chassis.md 4.2/5.2 hardpoints.
Animation recipe [EST]: hub vertical travel +55/-65; camber gain front -1.0 deg per 25 mm bump, rear -0.8 deg per
25 mm; toe change rear ~0 (toe link); wishbones rotate about their inner pivot axes so the outer ball joints follow
the hub; damper length = |top mount - lower mount| re-evaluated each frame.

## 10. Active exhaust valves and radiator fans

### 10.1 Exhaust valves
| Item | Fact | Source / tag |
|---|---|---|
| Hardware | "Electrically controlled exhaust", "new exhaust strategy with active valves and quad tail pipes" (DBS SL); 770: "Fully catalysed, electronically controlled stainless steel exhaust system with centre exits" | [OFF SL release; OFF 770 sheet] H |
| Fuse | one 15 A "Exhaust Flaps" fuse (left powerhold fuse box F8) | [OFF G p.12.26] H |
| EPC | "Exhaust Actuator" (listed once), "Muffler Quad Ss" / "Muffler Ti" (one rear silencer box with four outlets), L/R outer tailpipes | [REV EPC DB11-V12-Exhaust-Pipe-and-Shield] H names |
| Valve count | not published. **2 valves** (one bypass flap in each side of the rear quad silencer, each opening the straight-through path to that side's pair of tips) [EST M: one fuse, "flaps" plural, quad muffler with L/R outer tailpipes]; actuators electric (vacuum is not mentioned; "Exhaust Actuator" part) | EST M |
| Behaviour by mode | GT: base calibration, valves mostly closed (opened at high load/rpm) [EST M]; Sport: "The exhaust bypass valves operate at lower engine speed to give a sense of increase driver involvement" [OFF G p.5.12]; Sport+: "exhaust bypass valves also revised to open at lower engine loads and speed" [OFF G p.5.12]; "Recalibrated exhaust valves give greater separation between each powertrain mode, with pops and bangs on the overrun a feature of Sport and Sport Plus modes" [OFF SL release]; Quiet Start: hold START 3 s - "the volume of the exhaust note is reduced on engine start" [OFF G p.5.4] | H for the qualitative rules |
| Thresholds (not published) | use: GT open above ~4,000 rpm OR > 70 % load; Sport open above ~2,500 rpm or > 40 % load; Sport+ open above ~1,500 rpm or > 20 % load, plus overrun "pops" (crackle bursts on lift-off above 3,000 rpm); closed at idle in all modes and for 60 s after a Quiet Start [EST L, calibrated to the guide's ordering GT > Sport > Sport+] | EST L |
| Valve motion | butterfly 0 -> 90 deg in ~0.3 s [EST L] | |
| Intake sound | "Engine Sound Regulator", "Engine Cobra Duct", "Cabin Side Outlet Hose", "Engine Actuator Assembly" (EPC Engine-Sound-Control) and a 10 A "Sound regulator" fuse: an intake-sound duct to the cabin with an actuator [REV EPC; OFF G p.12.26] | H names |

### 10.2 Radiator fan(s)
| Item | Fact | Source / tag |
|---|---|---|
| Count | **ONE** electric cooling fan: single 100 A "Cooling Fan" fuse in the engine primary fuse box [OFF G p.12.24]; EPC "Engine Cooling Fan" group lists a single "Cooling Fan Assembly" [REV EPC]; DB11 V12 bulletin: an 80 A charger is needed "to meet the demand of the radiator cooling fan" (singular) [OFF https://static.nhtsa.gov/odi/tsbs/2018/MC-10146086-9999.pdf]. A "Central Fan Module" (20 A, right powerhold box) is the fan's controller [OFF G p.12.25] | H |
| Part | DB11 radiator fan HY53-8C607-AB (also listed as 500149102) on an eBay listing for a 2019 DB11 | [REV L] https://www.ebay.com/itm/196351293675 (403 to the fetcher; numbers relayed by search) |
| Size / power | not published. **Ø ~490 mm, 9 swept blades with a tip ring, brushless ~850 W** [EST M: a 100 A fuse sizes a 600-1000 W motor; the single fan must cover the ~700-wide HT radiator (powertrain.md)] | EST |
| Position | behind the main radiator, centre x ~ -700, y 0, z ~ 420, axis tilted ~20 deg with the radiator (powertrain.md layout) [EST L] | |
| Speed for animation | 0 (cold) -> ~1,000 rpm low -> ~2,700 rpm max (PWM, continuous); "The cooling fan may operate even though the engine is not running" (run-on after shut-down hot) [OFF G p.12.3 warning text, rpm EST L] | |

## 11. Armrest slide, paddles, PRND buttons

### 11.1 Powered armrest / storage box
| Item | Fact | Source / tag |
|---|---|---|
| Operation | "Pull the storage box switch (A) back to move the arm rest back from position 0 (closed) to position 1 (cup holders) or position 2 (storage tray)" | [OFF G p.3.35] H |
| Position 1 | "storage tray with two cup holders. Press to open and close the cup holders." Also exposes the emergency ignition slot | [OFF G p.3.36, p.2.11] H |
| Position 2 | "large storage area, as well as an SD card port, two USB ports and a 12V accessory power socket" | [OFF G p.3.37] H |
| Switch | EPC "Centre Console Armrest Control Switch" | [REV EPC] H |
| Slide distances | not published. **Pos 1 = 110 mm, pos 2 = 230 mm rearward** [EST L: the lid spans x 1,720-2,160 (440 long, interior-cockpit.md); a 2-cup tray (2 x Ø ~75 + walls) needs ~105-115 of exposed length; the large bin ~half the lid] at ~50 mm/s (motor-driven, ~2.2 s / ~4.6 s) [EST L] | |
| 770 detail | the strap and buckle badge ride on the lid and slide with it | [OFF R1; interior-cabin.md] |

### 11.2 Gearshift paddles
| Item | Fact | Source / tag |
|---|---|---|
| Mounting | column-mounted, fixed (do not turn with the wheel): "gearshift paddles mounted on the steering column" | [OFF G p.5.7] H |
| Sides | [1] Downshift paddle (left), [2] Upshift paddle (right) | [OFF G p.5.7 figure key] H for numbering; sides H by universal convention and official-sources.md reading of the figure |
| Functions | pull either = enter Touchtronic; pull both = Neutral; hold + > 2 s = back to auto; hold - = lowest available gear | [OFF G p.5.7] H |
| Material (770) | carbon fibre standard (KY63-7L237-CA "Carbon 2x2 Twill Paddleshift Assembly"), on "Top" and "Lower" paddleshift brackets | [OFF R1; REV EPC] H |
| Travel and pivot | not published. Pivot = a horizontal-ish axis at the paddle's column end (inboard root, behind the rim), paddle tip moves ~6-8 mm towards the driver, micro-switch click at ~4 mm, spring return [EST M: typical column paddle] | EST |
| Animation | pull: rotate ~3 deg about the root pivot in 0.06 s, hold while pressed, return in 0.1 s | EST |

### 11.3 PRND buttons and START
| Item | Fact | Source / tag |
|---|---|---|
| Layout | centre-stack row: P, R, [ENGINE START/STOP], N, D (official numbering [1] START/STOP, [2] P R N D) | [OFF G p.4.5]; row layout [MEAS interior-cockpit.md] |
| Rules | P: "Press and release ... The transmission will mechanically lock", not above 2 km/h; R: stationary + footbrake; N: any time; D: stationary + footbrake; R<->D rocking allowed below 4 km/h | [OFF G p.5.6] H |
| START bezel | flashes red once when the engine starts / steering lock releases; flashes red twice to confirm Quiet Start | [OFF G p.5.4] H |
| Travel | not published: ~1.5-2.0 mm short-stroke push with a tactile click [EST M for this kind of glass-look button] | EST |
| Backlight | not described in the guide. Use: all four letters dimly backlit (white) with the selected gear brighter / with an indicator dot, following the instrument dimmer [EST L; typical of the DB11-family stack - unverified] | EST L |
| Selected gear display | the instrument's centre message window shows "R, D1, D2 ... and the target gear"; up-arrow shift hint "3 ^" | [OFF G p.5.7] H |

## Resolved contradictions

(Only the ones this assignment's evidence settles. Other files are NOT edited; the "wrong value" column says where
the builder must not take the number from.)

| # | Topic | Correct value | Evidence | Wrong / superseded value and file |
|---|---|---|---|---|
| C1 | Rev limit and idle | max engine speed **7,200 rpm**; idle **650 rpm**; GT-mode Touchtronic auto-upshift 6,800 rpm; carried to the 770 (only boost/ignition/air path changed, power peak still 6,500) | [OFF G p.12.41, p.12.39, p.5.11]; R1; SPL-30-1754 | powertrain.md "redline 7,000 (review)" and "idle ~700 (EST)" |
| C2 | Firing order status | 1-7-5-11-3-9-6-12-2-8-4-10 is OFFICIAL | [OFF G p.12.39] | powertrain.md tags it [EST M] |
| C3 | Compression ratio as a 770 change | 9.2:1 for BOTH: the SL owner's guide (2019) already prints 9.2:1, the 770 sheet 9.2:1; only the 2018 SL launch release prints 9.3:1 -> no 770 change | [OFF G p.12.39; 770S; R2] | identity.md and powertrain.md present 9.3 -> 9.2 as a 770 change |
| C4 | Rolling size for wheel/engine animation | dynamic circumference **front 2,208 mm, rear 2,187 mm** (r_dyn 351.4 / 348.0); 755 / 762 wheel rpm at 100 km/h; Vmax 340 km/h in 7th = **6,249 rpm**; rear wheel 2,592 rpm at Vmax | manufacturer revs/mile via tiresize (729 / 736); Michelin cross-check 737; 3.05 x OD rule (section 3) | chassis.md 0.354 m radius for both axles (2,224 mm: too large for the rear -> 749 rpm, 2,548 wheel rpm at Vmax); official-sources.md uses the FREE circumference 2.251 m (unloaded, not rolling); identity.md 2.20/2.19 and 6,239 rpm and powertrain.md 2,183 / 6,259 rpm are within 0.5 % (acceptable, superseded) |
| C5 | Steering animation range | handwheel **+/-408.6 deg** (2.27 turns); full-lock road wheels **inner 36.4, outer 27.1 deg** (12.3 m) | [OFF G p.12.15, 770S]; Ackermann arithmetic (section 4) | chassis.md +/-420 and 38.8/28.6; identity.md 37.6/27.9 (from 12.0 m); interior-cockpit.md +/-409 is correct; exterior-front.md mean 31 is correct |
| C6 | Lock-to-lock and turning circle "changed for the 770" | NOT a 770 change: SL owner's guide already gives 2.27 turns and 12.3 m; 770 sheet "12m" = 12.3 rounded to whole metres; the 2018 release's 2.4 turns is inconsistent with its own 12.4 m | section 4.2 | identity.md and chassis.md (SL 2.4 / 12.4 vs 770 2.27 / 12.0 as a change) |
| C7 | Rear tyre data | 2.8 bar / **42 psi** rear, 2.6 bar / 38 psi front (the guide's own psi figures); required load index **>= 101 front (825 kg) and >= 105 rear (925 kg)** | [OFF G p.12.17] | chassis.md 41 psi and LI 104 (104Y is the retail P Zero listing, below the guide's 925 kg minimum; flag, keep sidewall text 104Y only if a photo shows it) |
| C8 | Front/rear wheel-centre (hub) height | **345 mm front, 345 mm rear** [MEAS M] | a loaded tyre's static radius must be BELOW its dynamic rolling radius (351.4 F / 348.0 R), which is below the free radius (359.5 / 358.2). Photo measurements 344/348 (identity.md), 344/344 (chassis.md), 347/346 (official-sources.md) all satisfy this; 345 = their mean rounded | exterior-front.md 356 (SL drawing) and exterior-side-rear.md 352 F / 350 R exceed the dynamic radius -> impossible for a loaded tyre; exterior-front.md's 340 in 5.1 is slightly low but inside tolerance |
| C9 | Bonnet hinge | FRONT-hinged clamshell; the REAR edge lifts ("Lift on the rear edges of the bonnet ... held open by two gas struts") | [OFF G p.12.9] | official-sources.md part list "hinged at the rear" |
| C10 | Catalyst count | 2 catalytic converters, one per bank, 4 O2 sensors (2 per bank) - for modelling draw 2 converter cans; each can may hold the primary + secondary bricks powertrain.md describes | [OFF G p.12.39]; fuses list "Catalyst Monitor Bank A / Bank B" [OFF G p.12.25-12.26] | powertrain.md part list "Catalytic converters (x4)" (count as cans) |
| C11 | Under-bonnet cross brace colour (Coupe) | **black** on the DBS SL COUPE: the 2018 Coupe launch release lists "Black under bonnet cross brace" in its STANDARD SPECIFICATION; 770 carry-over [EST M] (the 770 sheet does not list the brace) | [OFF R2, Attachment 1 'STANDARD SPECIFICATION', live page re-read 2026-10-25] | powertrain.md "black only on the SL Volante spec (EST L for the Coupe)" -> upgrade to [OFF H] for the SL Coupe; chassis.md's colour is right but its source tag (S6) is the Volante page |
| C12 | Fuel filler flap side | RIGHT rear: "flap at the rear right"; the emergency release cable is reached "behind the right side deck lid hinge" after moving the right boot-side carpet, so the flap sits close to the right deck-lid hinge, i.e. high on the right rear haunch near the C-pillar base/boot opening | [OFF G p.3, p.12.48-12.49] | exterior-side-rear.md "side unconfirmed" -> confirmed RIGHT; its z ~880 side-face guess is less consistent with the hinge-adjacent release than powertrain.md's "top of the RIGHT rear haunch" [EST M] |
| C13 | Rear park-brake calipers | separate electric park-brake calipers on each rear disc: "Electrically operated independent park brake calipers on each rear brake disc." | [OFF G p.12.16] H | chassis.md treats it as inferred from one photo [MEAS L] -> upgrade to [OFF H] |
| C14 | Radiator fan count | ONE fan (single 100 A "Cooling Fan" fuse, single EPC "Cooling Fan Assembly", controller "Central Fan Module") | [OFF G p.12.24-12.25]; EPC | powertrain.md "fan(s)" - use one |

## Part list

(Only parts not already in the other files' part lists, or corrections to their entries.)

| id | name | category | zone | visible assembled | description | key facts |
|---|---|---|---|---|---|---|
| door-hinge-upper | Front door upper hinge (x2) | closure | chassis | no | Upper of the two pivots that carry each swan door on an axis tilted inboard at the top, so the door rises as it opens. | EPC L/R Upper Door Hinge Assembly; axis ~(735, +/-870, 760) [EST L] |
| door-hinge-lower | Front door lower hinge (x2) | closure | chassis | no | Lower pivot of the door's tilted hinge axis, hidden in the front-wing cavity. | EPC L/R Lower Door Hinge Assembly; ~(725, +/-905, 390) [EST L] |
| door-gas-strut | Front door gas strut (x2) | closure | chassis | no | Holds the heavy swan door open and damps the end of its swing. | 1 per door [EPC]; ~230 extended [EST L] |
| door-glass-index | Door-glass index drop (function of the window regulator, x2) | closure | exterior | yes | The frameless glass drops a few mm when the door opens to clear the seal and lifts again when it shuts. | [OFF G p.3.6]; ~12 mm [EST M] |
| door-handle-led | Door-handle puddle/handle LED (x2) | lighting | exterior | yes (lit) | White LED in each flush handle that lights on unlock to help at night. | off after 40 s or on locking [OFF G p.2.5] |
| bonnet-hinge | Bonnet hinges (x2) | closure | engine-bay | no | Front hinges about which the clamshell tilts forward, lifting at its rear edge. | front-hinged [OFF G p.12.9]; axis x ~ -650, z ~ 640 [other file] |
| bonnet-gas-strut | Bonnet gas struts (x2) | closure | engine-bay | yes (open) | Hold the clamshell open. | 2 [OFF G p.12.9] |
| bonnet-stops | Bonnet adjustable stops / bumpers | closure | engine-bay | no | Rubber stops that set the closed bonnet's height to the doors and wings. | EPC "Adjustable Stop", "Support Bonnet Bumper" |
| decklid-hinge | Decklid gooseneck hinges (x2) | closure | interior (boot) | no | Hinges inside the boot under the rear-screen base about which the boot lid lifts. | EPC; right hinge next to the fuel-flap emergency release [OFF G p.12.49] |
| decklid-gas-strut | Decklid gas strut (x1) | closure | interior (boot) | yes (open) | Supports the boot lid when open. | 1 [EPC, M] |
| decklid-cinch-latch | Decklid soft-close (cinch) latch | closure | exterior | no | Electrically pulls the lid fully shut once the catch engages; no powered opening. | [OFF G p.2.9] |
| decklid-emergency-release | Luminous boot emergency release handle | safety | interior (boot) | yes (boot open) | Glow-in-the-dark handle to open the lid from inside the boot. | [OFF G p.2.10] |
| wiper-motor | Wiper motors (x2) | wipers | engine-bay | no | One direct-drive reversing motor per arm under the scuttle. | L/R 30 A fuses [OFF G p.12.24-12.25] |
| wiper-arm-blade (correction) | Wiper arms and blades (x2) | wipers | exterior | yes | Two arms with flat-beam blades parked at the screen base; rain-sensing intermittent, slow, fast. | blades 24 in (610) + 24 in [REV W1] (corrects exterior-front.md 600/525); slow 45 / fast 65 cpm [EST] |
| wiper-spindle-cap | Wiper spindle caps (x2) | wipers | exterior | yes | Caps over the arm-to-spindle nuts. | EPC |
| washer-jets | Washer jet housings (x2, 2 jets each) | wipers | exterior | yes | Jets on the bonnet's rear edge that spray the screen. | [OFF G p.12.14] |
| rain-daylight-sensor | Rain and daylight sensor | electrical | interior | yes | Sensor pod on the screen top that drives the automatic wipers and lamps. | EPC (one unit) |
| exhaust-bypass-valve | Exhaust bypass valves (x2) | exhaust | underbody | no | Electrically actuated flaps in the rear quad silencer that open a louder straight path by mode, rpm and load. | 15 A "Exhaust Flaps" fuse [OFF]; count 2 [EST M] |
| intake-sound-regulator | Engine sound regulator and cobra duct | induction | engine-bay | partly | Tuned duct with an actuator that pipes intake sound towards the cabin. | EPC Engine-Sound-Control; 10 A "Sound regulator" fuse [OFF] |
| radiator-fan (correction) | Radiator cooling fan (x1) and fan module | cooling | engine-bay | partly | Single large electric fan behind the radiator, speed set by the Central Fan Module; may run after shut-down. | 1 fan, 100 A fuse [OFF]; Ø ~490, 9 blades [EST] |
| rear-torque-reaction-link | Rear torque reaction link (x2) | suspension | chassis | no | Short fore-aft link from the front of the rear lower arm to the subframe that controls the arm's longitudinal compliance under drive and braking torque. | EPC "Rear Suspension Torque Reaction Link"; DBX analogue [OFF recall] |
| rear-lower-arm (correction) | Rear lower control arm, hollow cast (x2) | suspension | chassis | no | Large hollow aluminium casting carrying the spring/damper and anti-roll-bar link. | "hollow-cast lower control arms" [OFF G p.12.15]; replaces chassis.md's separate "lower front link" + "lower spring link" with one cast arm + the torque reaction link |
| front-lower-arm-cam-bolt | Front lower arm alignment cam bolts | suspension | chassis | no | Eccentric bolts at the lower-arm inner pivots for camber/caster setting. | EPC M12 and M14 |
| ride-height-sensor | Ride-height sensors and low-g accelerometer | suspension | chassis | no | Measure body motion for the Skyhook adaptive damping. | EPC Ride-Height-Control |
| armrest-slide-drive | Powered armrest slide | interior | interior | partly | Motor-driven armrest/lid that slides back to reveal cup holders (pos 1) or the storage bin (pos 2). | [OFF G p.3.35-3.37]; 110 / 230 mm [EST L] |
| armrest-switch | Centre console armrest control switch | control | interior | yes | Pull-back switch that drives the armrest to positions 0/1/2. | EPC; [OFF G p.3.35] |
| cupholders | Pop-up cup holders (x2) | interior | interior | yes (pos 1) | Press-to-open holders in the position-1 tray. | [OFF G p.3.36] |
| paddle-brackets | Paddle-shift top and lower brackets | control | interior | no | Mount the fixed carbon paddles to the steering column. | EPC "Top/Lower Paddleshift Bracket" |

## Reference images

(No image could be opened in this run - the EPC host returned a Cloudflare block to scripted requests and no
image file was saved - so "good for measurement" is a judgement from what the file is, not from inspection.)

| URL | Shows | View | Resolution | Measurement use |
|---|---|---|---|---|
| https://www.astonmartin.com/guides/LY73-19A321-AA.pdf (PDF pages for p.5.7 paddles, p.3.35 storage box, p.4.16 wiper stalk, p.12.9 bonnet release, p.2.8 deck-lid switches, p.12.14 wiper blade (B) and washer housing, p.12.42-12.43 dimension drawings) | official line figures of the controls and closures | various | raster in PDF | good for layout/counts; drawings good for measurement |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Wiper.jpg | EPC wiper group: motors, arms, blades, restrictor, spindle caps | 3/4 phantom | 1080x1080 | pivot spacing / arm shape (file name per the site's pattern; not re-verified) |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Front-Door-Closure.jpg | door, upper/lower hinges, door gas strut | 3/4 exploded | 1080x1080 | hinge positions, strut ends (name per pattern; not re-verified) |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Bonnet.jpg | clamshell, 2 hinges, 2 struts, stops | 3/4 exploded | 1080x1080 | hinge/strut layout (listed in official-sources.md R10) |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Boot-Lid.jpg | decklid, L/R hinges, gas strut | 3/4 exploded | 1080x1080 | hinge/strut layout (name per pattern; not re-verified) |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/Front-Suspension.jpg ; .../Rear-Suspension.jpg | arms, knuckles, links incl. toe control arm and torque reaction link | 3/4 exploded | 1080x1080 | link topology and proportions (listed in official-sources.md R11) |
| https://www.astonstore.co.uk/wp-content/uploads/2024/06/DB11-V12-Exhaust-Pipe-and-Shield-Parts.jpg | quad muffler, actuator, tailpipes | 3/4 exploded | 1080x1080 | valve/actuator position (official-sources.md R11) |
| https://www.astonmartin.com/-/media/common/news/1f02ecce2a1246f6d8473bfab1b30b5a.jpg | 770 launch hero | 3/4 front | 9000x6000 | lamp guides, wiper park position (high resolution) |
| https://cdn.rmsothebys.com/7/d/5/9/2/e/7d592e740620b8cec499ab50ecf026ccbe35d117.webp | 770 straight front (exterior-front.md) | front | 1920x1440 | headlamp light-guide point count, wiper park line |

## Gaps and estimates

Not found anywhere (searched Aston documents, the owner's guide, the 770 sheet, bulletins, reviews, retailers):
- 770-specific rev limit / idle (carried over from the SL guide: 7,200 / 650; EST H that they carry over).
- Pirelli's own rolling circumference (Pirelli publishes none for these sizes); used manufacturer revs/mile relayed
  by tiresize (M) - the Aston-marked tyre build could differ by ~0.5 %.
- Cylinder-1 location and bank numbering drawing: inferred (fuse-box Bank A = right side, firing order structure,
  Ford convention) - M.
- Road-wheel lock angles: computed (Ackermann, 12.3 m), not published - M; rack travel EST L.
- Swan door: hinge-axis inclination (12 deg is a DB9/VH figure, L), max opening angle (65 deg EST L), rear-edge rise
  (~260 mm with 12 deg, L), strut size (L), glass index drop (12 mm EST M).
- Bonnet opening angle (~45 deg EST L), strut end points (L); boot-lid opening angle (~70 deg EST L), strut count M.
- Wipers: pattern (tandem EST L), pivot positions (L), sweep angles (L), cycle rates (EST M from FMVSS 104 /
  typical OEM), arm length (L). Blade lengths 24/24 are retailer data (M).
- Lighting: LED point counts (not published; ~30-40 headlamp points MEAS L in exterior-front.md), welcome-animation
  sequence and timing (EST L), sequential indicator timing (UN R6 envelope recalled, EST M, not re-read).
- Suspension: wheel travel, spring rates, damper strokes, anti-roll bar diameters - not published (chassis.md
  estimates stand); EPC diagrams could not be re-measured in this run.
- Exhaust valve count (2, EST M) and opening thresholds (EST L, ordered by the guide's qualitative rules).
- Radiator fan diameter / power / blade count (EST M), speed range (EST L).
- Armrest slide distances (110 / 230 mm EST L), paddle travel/pivot (EST M), PRND travel (EST M) and backlight
  behaviour (EST L).
