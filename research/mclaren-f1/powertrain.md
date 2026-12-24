MCLAREN F1 (road car, 1993-1998, standard specification, not LM / GTR / GT): POWERTRAIN BRIEF

HOW TO READ THIS FILE
- Car frame: x rearward from the front axle, y to the car's right, z up from the ground, mm.
- Tags: [OFF] McLaren or BMW document (press release, specification sheet, patent); [REV] magazine or specialist article;
  [MEAS] measured on a named drawing or photo, or arithmetic from [OFF] numbers; [EST] engineering estimate.

## Sources
| Key | Source | URL |
|---|---|---|
| PR92 | [OFF] The original McLaren F1 press release, reprinted in full by evo (28 pages) | https://www.evo.co.uk/mclaren/f1/17794/the-original-mclaren-f1-press-release-in-full-every-detail-of-the-incredible-v12 |
| SPEC | [OFF] McLaren F1 specification page (mclarenautomotive.com, 2009, archived) and cars.mclaren.com legacy page | https://cars.mclaren.com/en/legacy/mclaren-f1 |
| GB2270661A | [OFF] McLaren patent, transverse gearbox with the final drive beside the clutch | https://patents.google.com/patent/GB2270661A/en |
| ABILD | [REV] Auto Bild, BMW S70/2 engine portrait | https://www.autobild.de/artikel/bmw-s70-2-v12-motor-1993-mclaren-f1-sauger-lm-gtr-16678177.html |
| BMWB | [REV] BMWBlog, engine service 2017, S70/2 article 2024 | https://www.bmwblog.com/2024/01/23/bmw-s70-2-one-of-the-best-engines-ever-created/ |
| SCN | [REV] Supercar Nostalgia, McLaren F1 | https://supercarnostalgia.com/blog/mclaren-f1 |
| M70 | [REV] BMW M70 article (firing order of the sister V12) | https://en.wikipedia.org/wiki/BMW_M70 |
| PHOTO | Photographs of the engine and engine bay, Wikimedia Commons | https://commons.wikimedia.org/wiki/Category:McLaren_F1 |

## Engine: BMW S70/2
| Item | Value | Grade |
|---|---|---|
| Layout | 60 degree V12, 48 valves, chain-driven twin cams per bank, continuously variable intake timing | OFF |
| Displacement, bore x stroke | 6064 cc, 86.0 x 87.0 mm | OFF |
| Compression | 11.0 : 1 (the 1992 press text says 10.5) | OFF |
| Power | 461 kW / 627 PS at 7,500 rpm | OFF |
| Torque | 651 Nm at 5,600 rpm; at least 350 Nm at 1,500; over 600 Nm from 4,000 to 7,000 | OFF |
| Weight | 266 kg (265 to 274 quoted) | OFF / REV |
| Block, heads | aluminium, coated bores, load-bearing | OFF |
| Magnesium parts | cam carriers, cam covers, sump, oil pump and cam-adjuster housings | OFF |
| Lubrication | dry sump, 4 scavenge pumps + 1 pressure pump | OFF |
| Cooling | one water pump per bank | OFF |
| Induction | 12 single throttle valves, carbon airbox, roof scoop, two injectors per cylinder | OFF |
| Ignition | 12 coils on the plugs, TAG electronics | OFF |
| Exhaust | 4 catalysts, Inconel silencer with 0.8 mm wall that is also the rear crash structure | OFF |
| Alternator | 160 A | OFF |
| Cylinder pitch | 91 mm | REV (ABILD) |
| Rods, crank | titanium rods, forged steel crank with 6 throws at 120 degrees | REV (BMWB) |
| Rod length | 142 mm, taken from the related S50B30 six | EST |
| Firing order | 1-7-5-11-3-9-6-12-2-8-4-10. Published for the BMW M70 V12; no source found that prints it for the S70/2 | EST |
| Valves | intake 35, exhaust 30.5 mm; lift 11.2 / 10.8 mm; 264 / 260 degrees; bucket tappets | EST (S50 family) |
| Cam-adjuster range | 42 crank degrees, intake | EST (S50 family) |
| Chain and pump teeth | 18 / 36 primary, 26 / 26 intake to exhaust, pump 24 | EST |
| Idle, limiter | 850 and 7,700 rpm | EST |
| Torque between the published points | smooth curve through them | EST |

## Clutch, gearbox, final drive
| Item | Value | Grade |
|---|---|---|
| Clutch | AP triple-plate carbon/carbon, 200 mm, hydraulic, on an aluminium flywheel | OFF |
| Gearbox | transverse 6-speed manual, helical, synchromesh on every gear, aluminium case, pumped oil | OFF |
| Ratios | 3.23, 2.19, 1.71, 1.39, 1.16, 0.93 | OFF |
| Final drive | 2.37 | OFF |
| Speeds per 1,000 rpm | 8.7, 12.7, 16.7, 20.0, 24.0, 30.0 mph | OFF |
| Bevel pair | 21 : 17 = 1.235. DERIVED: published ratios and tyre size only give the published speeds with this extra step | EST |
| Tooth counts | 42/13, 35/16, 36/21, 32/23, 29/25, 27/29, final 64/27: smallest whole numbers that give the ratios within 0.5 % | EST |
| Reverse | 39/13 through an idler | EST |
| Shaft positions | clutch shaft -> bevels -> lower shaft (2927, 245) -> upper shaft (2927, 357) -> final drive (2718, 345) beside the clutch | MEAS on GB2270661A, scaled to the wheelbase |
| Differential | limited slip, plate type | OFF (type EST) |

## Check of the simulation against published figures
| | Model | Published |
|---|---|---|
| 0-60 mph | 3.25 s | 3.2 s |
| 0-100 km/h | 3.34 s | 3.4 s (from the curve) |
| 0-100 mph | 6.59 s | 6.3 s |
| 0-200 km/h | 9.21 s | 9.4 s (from the curve) |
| 0-150 mph | 12.83 s | 12.8 s |
| mph per 1,000 rpm | 8.6, 12.7, 16.3, 20.0, 24.0, 30.0 | 8.7, 12.7, 16.7, 20.0, 24.0, 30.0 |
The published 3rd-gear speed does not agree with the published 3rd-gear ratio (1.71 gives 16.3, not 16.7). The ratio is used.
Grip, shift time (0.25 s), drag area and mass with driver (1,215 kg) are estimates tuned to these times.
