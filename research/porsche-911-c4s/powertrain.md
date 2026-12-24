# Porsche 911 Carrera 4S (992.1) — powertrain

Marks: **[O]** official Porsche figure · **[M]** measured by us from an official picture · **[D]** derived by arithmetic from official figures · **[E]** estimate (no source found, chosen to fit what is known).

## Sources
- S1 Technical data sheet 911 Carrera S / 4S, US, Porsche newsroom (`2020_911_Carrera_S_and_911_Carrera_4S_US_specifications.pdf`)
- S2 Technical data sheet (German market) 911 Carrera 4S, copy at autoprove.net
- S3 Press kits 911 Carrera S / 4S coupé and cabriolet (newsroom.porsche.com, 2019)
- S4 Newsroom article on the 992 powertrain ("boxer engine", ids 16978 and the PDF exports), with the pictures used below
- S5 Excellence magazine 268, "992 Tech" (engine cutaway, body-in-white)
- S6 evo.co.uk, 992.1 technical highlights
- S7 auto-motor-und-sport technical data for the test car
- S8 Forum posts on firing order of the Porsche flat six (weak source, agrees with all earlier 911 engines)
- P1 VarioCam picture · P2 exhaust · P3 complete rear view of the unit · P4 turbocharger cutaway · P5 PDK cutaway (all S4) · P6 engine cutaway (S5)

Not reachable, so not used: the workshop manual, the ZF gear-set drawing, the parts catalogue pages (blocked) and the official "powertrain" web special.

## Engine: basic numbers
| Item | Value | Mark |
|---|---|---|
| Layout | six-cylinder boxer, 180°, behind the rear axle, pulley end to the tail | O |
| Displacement, bore × stroke | 2,981 cm³, 91.0 × 76.4 mm | O S1 S2 |
| Compression | 10.2 : 1 (a figure of 10.5 for the USA could not be confirmed) | O |
| Power | 331 kW / 450 PS at 6,500 rpm (443 hp SAE) | O |
| Torque | 530 Nm at 2,300–5,000 rpm | O |
| Maximum speed | 7,500 rpm | O |
| Boost | about 1.2 bar (newsroom), 1.1 bar (US kit) | O, two values |
| Turbine / compressor wheel | 48 / 55 mm | O |
| Turbochargers | mirror image, wheels turn in opposite directions, electric wastegates, cast manifolds | O |
| Injection | piezo, central, opens outwards, 200 bar, up to five shots | O |
| Intake lift | two small lifts of 2.0 and 4.5 mm (both 3.6 mm before), same full lift for both | O |
| Charge coolers | on top of the engine under the rear grille; filters in the rear wings | O |
| Engine mounts | moved about 20 cm forward, onto the long members | O |
| Lubrication | integrated dry sump, demand-controlled pump | O |
| Rotation | clockwise seen from the pulley, i.e. from the tail | known 911 convention |
| Firing order | 1-6-2-4-3-5, every 120° | S8 |
| Numbering | 1–3 left bank from the pulley, 4–6 right bank | 911 convention |

## Engine: read from pictures
- One chain per bank at the pulley end, straight from the crank to both camshafts, no intermediate shaft (P1, P6) [M]. Oil pump with its own short chain (P6) [M].
- Belt drive seen from behind: damper with holes in the middle, idler to the upper left, water pump lower left, climate compressor above, alternator at the far left (P3, P6) [M].
- Tailpipes at ±374 and ±468 mm, height 303 mm; silencer 430 mm wide and 215 mm high; coolers from 39 to 321 mm on each side, 534–657 mm high (P3, scaled by the tailpipe distance) [M].
- The rear face of each cooler is a plain plate; the air passes from top to bottom (P3) [M].

## Engine: estimates used in the model
Crank height 400 mm; bore spacing 118 mm; bank offset 59 mm (seven evenly spaced mains); which bank sits further back; rod 140 mm; piston height 31 mm; journal diameters 62 / 52 mm; valve sizes 36 / 31.5 mm, angles 16° / 16.5°; full lift 11.0 / 10.6 mm; durations 248° / 240°; phaser range 40° / 30°; chain pitch 8 mm with 20 : 40 teeth; oil pump 17 : 25; pulley sizes; throttle 74 mm. All **[E]**.
Check: with these values the valves keep 1.5 mm to the bottom of the 5 mm piston pockets at the worst phaser setting.
Torque curve between the official points is interpolated; above 5,000 rpm it follows from 331 kW at 6,500 rpm [D].

## Gearbox
| Item | Value | Mark |
|---|---|---|
| Type | 8-speed PDK (ZF 8DT), new for the 992 | O |
| Ratios 1–8 | 4.89 · 3.17 · 2.15 · 1.56 · 1.18 · 0.94 · 0.76 · 0.61 | O S1 S2 |
| Reverse | 3.99 (S2), 3.96 (S1) — model uses 3.99 | O, two values |
| Rear axle | 3.39 bevel × 0.92 constant pair = 3.12 | O S1 |
| Front axle | 3.33 | O S1 |
| Clutches | clutch 1 / 2: 8.7 / 6.6 in = 221 / 168 mm, one inside the other | O S1, P5 |
| Clutch 1 = odd gears | usual PDK assignment; clutch 1 is the larger, outer one | D |
| Layout | engine – clutch – differential beside the clutch – gears ahead of the axle | M P5 |

### Tooth counts
No source gives them. The set below is the integer solution that reproduces every published ratio within 0.3 % (they are rounded to two decimals) while the wheels keep fixed shaft distances [D/E]:
| Gear | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | R |
|---|---|---|---|---|---|---|---|---|---|
| driving : driven | 14:46 | 23:49 | 36:52 | 41:43 | 34:37 | 45:39 | 50:35 | 48:27 | 19:51 (idler 24) |

Gears 1–4 and R sit on output shaft 1 (35 teeth into the 48-tooth wheel), 5–8 on output shaft 2 (48 into 48). Bevel 13 : 44 = 3.385. Front 12 : 40 = 3.333. Which gear sits on which shaft, the shaft positions and the sleeve pairs (1/3, 2/4, 5/7, 6/8, R) are **[E]**.

## All-wheel drive
- Shaft from the nose of the gearbox to the front axle, electronically controlled multi-plate clutch at the front, front unit water-cooled, clutch worked electromechanically [O S3].
- Front tyres roll 679.5 mm, rear 716.4 mm, so the front wheels turn 1.054 × faster [D]. With 3.33 at the front and 3.39 at the rear the shaft must be geared up between pinion and clutch; the model uses 34 : 32, which leaves 2.3 % of slip at the clutch [E].

## Performance (official)
0–100 km/h 3.6 s (3.4 s Sport Plus), 0–160 km/h 8.3 / 8.0 s, 0–200 km/h 12.7 / 12.4 s, top speed 306 km/h, 1,565 kg DIN [O S2].
