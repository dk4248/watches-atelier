# Porsche 911 Carrera 4S (992.1) — body and chassis

Marks: **[O]** official · **[M]** measured from a drawing or photo · **[D]** derived · **[E]** estimate.

## Sources
- X1 US data sheet and X2 German data sheet (same as S1, S2 in powertrain.md); X3 press kits 2019
- X4 Dimensioned four-view drawing (vector) of the 911 Carrera 992, dimensions.com. It shows the 992.2 (4,556 mm); used for side, plan and cross sections only
- X5 Side photo of a 992.1 Carrera 4S (press), used for nose, tail, wheels, lamps, doors
- X6 About twenty press and Wikimedia Commons photos of 992.1 cars
- X7 Body-in-white picture, Excellence 268

## Dimensions
| Item | Value | Mark |
|---|---|---|
| Length / width / height | 4,519 / 1,852 (2,024 with mirrors) / 1,300 mm | O |
| Wheelbase | 2,450 mm | O |
| Track front / rear | 1,589 / 1,557 mm | O |
| Front overhang | 1,014 mm (992.2 drawing corrected with X5) | M |
| Turning circle | 11.2 m | O |
| Weight DIN | 1,565 kg | O |
| Drag | Cd 0.29 in the coupé press material, 0.31 in the US data sheet | O, two values |
| Fuel tank | 67 l | O |
| Luggage | front 132 l, rear 264 l | O |

## How the shape was made
The drawing's curves were read as vectors and scaled by the wheelbase (`cars/c4s/curves.mjs`). The surfaces were fitted to them and overlaid on the drawing in side, front, rear and plan view; the outlines agree within a few millimetres. The front and rear bumpers of the drawing belong to the later car, so both were redrawn from X5 and X6 [M].

## What marks the 992.1 Carrera 4S
- All outer panels aluminium except the bumpers [O].
- Flush door handles that move out [O].
- Light strip across the whole tail with PORSCHE in raised letters; third brake light in the middle of the louvres [O].
- Silver louvre slats: nine on each side [M]; on the rear-drive S they are black [O].
- Spoiler comes out at 90 km/h and goes in at 60 km/h [O].
- Matrix headlamps with 84 LEDs each [O].
- Tailpipes: four round ones, 92 mm outside [M].
- Undertray below the engine: four overlapping panels [E], no picture found of the underside.
- Closed cooling flaps in the front intakes are not modelled separately.

## Wheels, tyres, brakes
| Item | Front | Rear | Mark |
|---|---|---|---|
| Wheel | 8.5J × 20 ET53 | 11.5J × 21 ET67 | O |
| Tyre | 245/35 ZR20 | 305/30 ZR21 | O |
| Disc | 350 × 34 mm | 350 × 28 mm | O |
| Caliper | six pistons, red | four pistons, red | O |

Wheel design "RS Spyder": five bolts on 130 mm, ten arms, twenty spoke ends. Measured in X5: fork at radius 172 mm, spoke ends at 10° and 28° from each bolt [M]. The section and depth of the spokes are [E].

## Suspension
- Front: struts with separate lower links; rear: five links; light alloy; adaptive dampers [O].
- Steering 15.0 : 1 in the middle, electric [O].
- Every pivot position, the springs, the bars and both subframes are **[E]**, placed inside the official tracks and wheel sizes. The position of the steering rack ahead of the axle is also [E].
- Three radiators in the nose: two at the sides, one in the middle [O for the S models]. Their sizes are [E].
