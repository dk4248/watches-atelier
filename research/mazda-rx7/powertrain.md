# Mazda RX-7 FD3S Spirit R Type A: engine, gearbox, drive

Marks: **[O]** official (Mazda document or the engine's designer), **[M]** measured from a drawing or photo, **[S]** secondary source, **[E]** estimated for the model.

## Sources
1. K. Yamamoto, *Rotary Engine* (Mazda's own textbook, 1981), table 2.1 and the chapters on geometry and seals. Copy on foxed.ca.
2. Mazda RX-7 workshop manual 1994 and technical data 1994 (foxed.ca).
3. Mazda service highlights 1993, brochure 1993, homologation form (foxed.ca).
4. Mazda press release, 25 March 2002: newsroom.mazda.com/en/publicity/release/2002/200203/0325e.html
5. goo-net.com/catalog/MAZDA/RX7/2502436 (Type A data sheet), j-garage.com/mazda/rx7fdspec51.html, rx7.net.nz/jpnspc.htm
6. motoiq.com, article on rotary porting (port timing); en.wikipedia.org/wiki/Mazda_RX-7

## Headline figures
| | | |
|---|---|---|
| Engine | 13B-REW, two rotors, 654 cc each, 1,308 cc | [O] 2, 5 |
| Power | 280 PS at 6,500 rpm | [O] 5 |
| Torque | 314 Nm at 5,000 rpm | [O] 5 |
| Compression | 9.0 : 1 | [O] 2 |
| Idle | 700 to 750 rpm (720 in the model) | [O] 2 |
| Red line | 8,000 rpm | [M] instrument photo |
| Weight | 1,270 kg | [O] 5 |

## Rotary geometry
| Quantity | Value | |
|---|---|---|
| Eccentricity e | 15 mm | [O] 1 |
| Generating radius R | 102 mm, plus parallel shift a = 3 mm | [O] 1 |
| Rotor housing width b | 80 mm | [O] 1 |
| Trochoid constant K = R/e | 6.80 | [O] 1 |
| Greatest lean of the apex seal | 26.2° | [O] 1 |
| Gear pitch diameters | 60 mm fixed, 90 mm in the rotor (2 : 3) | [O] 1 |
| Tooth counts | 34 fixed, 51 in the rotor | [E]: right ratio and commonly quoted, not confirmed in a Mazda document |
| Clearance flank to wall | about 0.5 mm | [O] 1 |
| Main journal, rotor journal | 43 mm, 74 mm | [O] 2 |

Wall, with shaft angle 3v: `y = e cos 3v + R cos v`, `z = e sin 3v + R sin v`, moved out by a along its normal. The rotor flank is the
inner envelope of that curve, less the clearance. `src/garage/rotary-math.js` holds this; geometry and motion both use it.

Results of `node cars/rx7/check-rotary.mjs`: seal nose to wall 2.2e-13 mm at worst over 1,080° in half-degree steps for all six seals; seal travel
0.113 mm; lean 26.18°; swept volume 654.3 cc; least flank gap 0.448 mm. The three flank recesses hold 36.1 cc each (35.8 cc gives 9.0 : 1).

## Seals [O] 2
Apex 2.0 × 8.5 mm; side about 0.67 × 3.0 mm; corner 11 × 7 mm; oil seals 5.6 to 5.8 mm high (two per side).

## Ports, in degrees of shaft angle
| Port | Opens | Shuts | Model gives |
|---|---|---|---|
| Primary intake (middle plate) | 45° after top centre | 50° after bottom centre | 44.5°, 51.5° |
| Secondary intake (end plates) | 32° after | 50° after | 30.5°, 51.5° |
| Exhaust (in the rotor housing) | 75° before bottom centre | 48° after top centre | 74.75°, 48° |

[O] 2 for the numbers. The manual's page prints the intake opening as *before* top centre. Sources 5 (rx7.net.nz) and 6 give *after*, which is the only
reading that fits the port position, so "after" is used.

## Ignition [O] 2
Two plugs per rotor: leading BUR7EQ (lower), trailing BUR9EQ (upper). At idle, leading fires 5° and trailing 20° after top centre. The rotors fire 180° apart, once per shaft turn each.

## Air
- Two Hitachi HT12 turbos, turbine 51 mm, compressor 57 mm [O] 2.
- The first works from about 1,800 rpm; the second is spun up early and joins at about 4,500 rpm, with a short dip from about 10 to 8 psi [S] 5, 6. It drops out again at 3,900 rpm in the model [E].
- Throttle 45 mm + 2 × 50 mm; injectors 550 and 850 cc/min; intercooler core 294 × 114 × 65 mm [O] 2.
- Exact pipe runs, turbo spacing and actuator positions: photos and exploded drawings [M]/[E].

## Clutch, gearbox, final drive
| | | |
|---|---|---|
| Clutch | single dry plate, 236 × 160 mm, pull type | [O] 2 |
| Gearbox | five speeds, constant mesh; 5th and reverse in the rear housing | [O] 2 |
| Ratios | 3.483, 2.015, 1.391, 1.000, 0.762, reverse 3.288 | [O] 5 |
| Final drive | 4.300 | [O] 5 |
| Tooth counts | 24:38 constant, 15:33, 22:28, 33:29, 54:26, reverse 13:23:27 | [E]: derived; they give the ratios to within 0.001 |
| Final drive teeth | 10 : 43 | [E]: from the ratio |
| Differential | Torsen, 1.30 l of oil, ring gear 204.2 mm (early car) | [O] 2 |
| Propeller shaft | 863 mm between joints, 75 mm tube | [O] 2 |
| Drive shafts | ball joint outside, tripod inside, 484.2 mm | [O] 2 |
| Power plant frame | open aluminium beam, gearbox tail to differential | [O] 2, shape [M] |

## Performance
No official 0–100 km/h time was found. rx7.net.nz gives 0–60 mph in 4.9 s for the lighter 1992 car. Japanese cars are limited to 180 km/h.
The torque curve between the two official points is an estimate shaped by the sequential turbos.
