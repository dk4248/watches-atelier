# AUDI R8 COUPE V10 PERFORMANCE QUATTRO (TYPE 4S FACELIFT, MY 2019-2023, 620 PS): EXTERIOR AND CHASSIS - A BRIEF FOR A TO-SCALE MODEL

Conventions: millimetres, kg, degrees. Frame: x = REARWARD from the FRONT axle centre line (front axle x = 0, rear axle
x = +2650, nose x = -993, tail x = +3436); y = to the car's RIGHT (centre plane y = 0); z = UP from the ground. This is a
right-handed frame (rear, right, up). Symmetric items are given as |y| or as the right-hand side only (mirror for the left).
Three.js hint: map (x, y, z) to (X, Y, Z) = (y, z, x) or similar; do not mirror by accident, the fuel flap is on the RIGHT.
Tags: [OFF] official Audi, [REV] reputable third party, [MEAS] measured by me (source named), [EST] engineering estimate;
confidence H / M / L. "VEC" = the official Audi vector dimension drawing (S1), measured as described in section 2.
Arrays are written so they can be pasted into code: `[[a,b],...]` or `[[x,y,z],...]`, all in mm, all [MEAS VEC] H unless
stated otherwise.

What differs from the pre-facelift 4S (2015-2018), so that old photos do not mislead: flatter, wider Singleframe without
chrome frame; three flat slits between bonnet and grille; front side intakes split by a body-colour winglet; wider front
splitter; new sill trims; full-width honeycomb rear grille (the old car had separate outlets below each lamp); taller diffuser;
large OVAL tailpipes (old car: trapezoidal); new engine-bay cover; length 4429 (was 4426), height 1236 (was 1240), front
track 1645 (was 1638) [OFF] H, S1, S3, S6. Type 42 (2006-2015) shares nothing visible except the theme.

## 0. The key numbers

| Item | Value | Tag |
|---|---|---|
| Length / width / width over mirrors / height | 4429 / 1940 / 2037 / 1236 | [OFF] H S1 |
| Wheelbase; overhang front / rear | 2650; 993 / 786 | [OFF] H S1 |
| Track front / rear (at the ground) | 1645 / 1599 | [OFF] H S1 |
| Tyres | 245/30 ZR20 (90Y) front, 305/30 ZR20 (103Y) rear | [OFF] H S3 (sizes); (90Y) read on the tyre in a photo H, (103Y) [REV] M |
| Wheels | 8.5J x 20 ET42 front, 11J x 20 ET47 rear, 5 x 112 | [OFF] H S6 (sizes, ET); bolt circle [MEAS PHOTO] H |
| Ground clearance | 110 | [REV] M, see section 3 |
| Wheel-centre height | front z = 316, rear z = 329 | [MEAS] M, see 2.4 |
| Body maximum half-width | 970 at the side blade, x = 1667, z = 575 | [MEAS VEC] H |
| Roof apex | z = 1236 at x = 1250 | [MEAS VEC] H |
| Bonnet rear edge at the centre | x = -35, z = 837 | [MEAS VEC] H |
| Wing trailing edge at the centre | x = 3355, z = 959 | [MEAS VEC] H |

## 1. Sources (primary first)

| Key | Source | Tag | URL |
|---|---|---|---|
| S1 | Audi MediaCenter, "Dimensions R8 Coupe performance", vector PDF titled "R8 PA Coupe performance", issue 11/18, file date 2023-11-29. Front, rear, left side and top view as CAD line art with printed dimensions. PRIMARY GEOMETRY SOURCE | [OFF] | https://www.audi-mediacenter.com/en/publications/dimensions/dimensions-r8-coupe-performance-1448/download |
| S2 | The same drawing as JPEG (3507 px) and the V10 quattro (570 PS) version | [OFF] | https://www.audi.com/en/images/detail/x-70168 ; https://www.audi.com/en/images/detail/x-70170 |
| S3 | Audi press kit "The new Audi R8", November 2018 (23 pages): design, wheels, brakes, suspension, ASF, aerodynamics | [OFF] | https://www.audi-mediacenter.com/en/the-new-audi-r8-updated-dynamics-for-the-high-performance-sports-car-11734/download |
| S4 | Audi technical data sheet R8 Coupe 5.2 FSI quattro (419 kW), 2019-02-27: steering ratio, turning circle, tank, coolant, angles | [OFF] | https://media.audi.com/is/content/audi/nemo/ee/Mudelikataloogid/tehniline_info/Tehniline%20info_R8%20Coupe%20performance.pdf |
| S5 | Audi Australia R8 specification sheet MY20: wheel, blade, mirror, brake and paint options with order codes | [OFF] | https://archive.org/download/audispecificationguidearchives/Audi_R8_spec_sheet_MY20_no_price.pdf |
| S6 | Audi of America eSelf-Study Program 990363 "The 2017 Audi R8 Introduction" (based on SSP 641), 82 pages, hosted by NHTSA: body materials, cooling, axles, brakes, steering, wheels. Pre-facelift, chassis carried over | [OFF] | https://static.nhtsa.gov/odi/tsbs/2016/MC-10119355-9999.pdf |
| S6b | eSSP 970173 (electrics, lights) and eSSP 950163 (front final drive 0D4) | [OFF] | https://static.nhtsa.gov/odi/tsbs/2016/MC-10118386-9999.pdf ; https://static.nhtsa.gov/odi/tsbs/2016/MC-10118385-9999.pdf |
| S7 | Audi MediaCenter photos of the facelift performance coupe: A1813447-A1813501 (Ascari blue studio, hall and track set, plate IN R 8103), A1813681-A1813732 (Kemora grey and others, Ascari circuit), A192358-A192402 (Ascari blue, Feb 2019), 4961 px wide | [OFF] | https://www.audi.com/en/images/album/audi-r8-coupe-v10-performance-quattro-until-2024-1983 (single images: https://www.audi.com/en/images/detail/x-ID) |
| S8 | Audi MediaCenter technical illustrations A1813528-A1813580 (ASF, CFRP parts, headlamp exploded, drivetrain top view, front axle, magnetic ride, exhaust), 3507 px | [OFF] | https://www.audi.com/en/images/detail/x-70119 to x-70171 |

(more sources are listed in the sections where they are used; the private image folder and its INDEX.md are described in
section 19)

## 2. How the numbers were obtained, scale factors and accuracy

### 2.1 The drawing (VEC)
S1 is pure vector art (no raster), 4,855 sub-paths on an A4 page. I parsed every Bezier path in page points (pt), assigned
it to a view and mapped it to vehicle millimetres. Line weights carry meaning: 0.7 pt = outer contour, 0.5 pt = shut line or
part edge, 0.25 pt = crease or detail, dashed = hidden (interior). That separates panel gaps from mere creases.

| View | Scale (mm per pt) | Anchor | Fixed by |
|---|---|---|---|
| Side (left side, nose to the left) | 9.2185 | nose u = 64.962 pt = x -993; roof top v = 350.136 pt = z 1236 | length 4429 over 480.445 pt |
| Top (nose left, image up = car's right) | 9.1894 | nose u = 62.936 pt; centre line v = 629.972 pt | length 4429 over 481.97 pt; then mirror width comes out at 2036.8 (official 2037) and body width at 1939 |
| Front (image left = car's right) | 9.3287 | centre u = 159.636 pt; roof top v = 152.843 pt | body width 1940; the artist mirrored the LEFT half of the car |
| Rear (image right = car's right) | 9.2707 | centre u = 434.254 pt; roof top v = 153.003 pt | body width 1940 |

At 100 dpi these are 6.64 / 6.62 / 6.72 / 6.68 mm per pixel; use the vectors, not a raster.
Vertical zero is NOT the drawn ground line: with the official height 1236 the ground plane lies 8 mm above the drawn line's top
edge, and the drawn tyres reach z = -13 (they are drawn unloaded). Use z = 0 from the roof, as here.

### 2.2 Cross-checks between the views (independent projections of the same feature)

| Feature | Side | Front | Rear | Top |
|---|---|---|---|---|
| mirror top z | 948.3 | 948.4 | 949.2 | |
| front grille bottom / top z | 224.6 / 533.0 | 224.2 / 532.2 | | |
| headlamp bottom z | 485.9 | 485.6 | | |
| tail lamp bottom / top z | 656.1 / 778.3 | | 655.1 / 778.1 | |
| wing lowest / highest z | 837.4 / 959.2 | | 838.3 / 959.8 | |
| tailpipe bottom / top z | 206.3 / 364.7 | | 204.6 / 364.5 | |
| body half-width | | 969.3 | 970.0 | 969.3 / 969.8 |
| headlamp / tail lamp outer y | | 834.6 / - | - / 848.6 | 830.9 / 847.9 |
| side-blade x range | 1574.5-2185.2 | | | 1577.7-2184.7 |
| wing x range | 2973.5-3357.8 | | | 2971.9-3355.3 |

Agreement is 0-4 mm. 3D curves below were built by pairing two views and checking against the third: typical residual 1-3 mm.
The mirrors are really asymmetric (left tip |y| = 1024, right tip 1012; sum 2037), seen in both the top and the rear view.

### 2.3 Validation against photos of the real car
I fitted a pin-hole camera (focal length, position, orientation; principal point at the image centre, no distortion) to three
dead-on press photos and two 3/4 views, using only 3D points taken from VEC:

| Photo | Camera position (x, y, z) | Focal length (px at 4961 px width) | Points | RMS error |
|---|---|---|---|---|
| side, hall (A1813501) | 1216, 7372, 1424 | 5438 | 17 | 2.9 px = 3.5 mm |
| rear, hall (A1813499) | 11155, 76, 1098 | 8619 | 14 | 3.5 px = 3.2 mm |
| front, hall (A1813498) | -8918, -26, 1202 | 8752 | 18 | 6.2 px = 5.5 mm |
| front 3/4, studio (A1813466) | -9309, 4918, 801 | 13878 | 24 | 7.3 px = 5 mm |
| high front 3/4, studio (A1813468) | -5459, 5102, 6216 | 8598 | 19 | 7.1 px = 7 mm |

So the drawing IS the facelift car to within about 5 mm. The fitted cameras were then used to measure what the drawing does not
show (door recess, intake width, badges, tyre and rim positions); those values are tagged [MEAS PHOTO] and carry +/-5-10 mm.
You can reuse the cameras to overlay a photo on the model (no distortion, optical axis through the image centre, aspect 4961/3720). Directions are unit
vectors in the frame of this file (x rear, y right, z up); apply the same axis mapping to them as to the geometry:

| Photo | Position | Look direction | Up vector | Vertical field of view (deg) |
|---|---|---|---|---|
| side, hall (A1813501) | 1216, 7372, 1424 | 0.03224, -0.99532, -0.09112 | -0.00752, -0.09141, 0.99579 | 37.76 |
| rear, hall (A1813499) | 11155, 76, 1098 | -0.99972, -0.01208, -0.02051 | -0.02049, -0.00164, 0.99979 | 24.36 |
| front, hall (A1813498) | -8918, -26, 1202 | 0.99921, 0.00203, -0.03979 | 0.03978, 0.00290, 0.99920 | 24.00 |
| front 3/4, studio (A1813466) | -9309, 4918, 801 | 0.89725, -0.44086, -0.02420 | 0.02264, -0.00880, 0.99971 | 15.26 |
| high front 3/4, studio (A1813468) | -5459, 5102, 6216 | 0.60861, -0.53201, -0.58869 | 0.44990, -0.37976, 0.80832 | 24.41 |

### 2.4 Two things in the drawing that are NOT right
1. Wheels: both axles are drawn with the same tyre circle (radius 330) at the same height (z = 316). In reality the rear tyre
   is bigger (305/30 R20: 691 mm diameter against 655 mm). Photo A1813501 gives wheel centres z = 314-316 front and
   325-332 rear, rim-flange outer radius 275 +/-1 on both axles [MEAS PHOTO] M-H. Use front z 316, rear z 329.
2. Wheel positions across the car: the drawn track lines measure 1633 / 1585, the CAD top view (S8 70138) gives wheel centre planes at
   |y| = 817 front and 800 rear, photos give tyre centres 807-812 front and 785 rear. The official track (1645 / 1599 at the ground) is a little
   wider at the front than the hub planes because of negative camber. Use |y| = 817 front and 797 rear with zero camber [MEAS] M, +/-6; the
   tyre faces then end at 940 / 953, just inside the arches (941 / 956), which is what the photos show. The drawn rear tyres sit about 10 too far out.

## 3. Global dimensions and official data

| Item | Value | Tag / conf. / source |
|---|---|---|
| Length | 4429 | [OFF] H S1 (includes the front number-plate holder: plate face and splitter tip both reach x = -993) |
| Width without / with mirrors | 1940 / 2037 | [OFF] H S1 |
| Height (kerb weight) | 1236 | [OFF] H S1 |
| Wheelbase | 2650 | [OFF] H S1 |
| Overhang front / rear | 993 / 786 | [OFF] H S1 |
| Track front / rear | 1645 / 1599 | [OFF] H S1 |
| Interior: shoulder width / elbow width / max. headroom | 1400 / 1502 / 977 | [OFF] H S1, S6 |
| Overhang (ramp) angles | 17.2 and 8.5 deg; the sheet prints "front/rear 17.20 / 8.50", but the geometry says front about 9 and rear about 17-18, so the labels are swapped | [OFF] value H, assignment [MEAS VEC] M, S4 |
| Ground clearance | 110 (Australian listing of this variant); Audi publishes none in S1-S6. Lowest drawn body points agree: chins 92-116 (rubber/plastic lips), sill 124-131, front undertray 134-139 at the arch, diffuser fins 126 | [REV] M https://www.carsales.com.au/research/audi/r8/2020/performance/ ; [MEAS VEC] M |
| Turning circle | 11.2 m | [OFF] H S4 |
| Cd / frontal area / CdA | 0.36 / 2.01 m2 / 0.72 m2 | [OFF] H S3 |
| Downforce at top speed | 140 kg total, 100 kg at the rear axle | [OFF] H S3 |
| Weight | 1595 kg kerb in the press kit; the 419 kW data sheet lists 1660 without / 1735 with driver, a magazine weighed 1670 for the performance; body-in-white 200 kg | [OFF] H S3, S4; [REV] auto-motor-und-sport.de |
| Axle load distribution | 42 : 58 front : rear | [OFF] H S3 |
| Fuel tank / coolant / luggage | 83 l / 24.7 l / 112 l front + 226 l behind the seats | [OFF] H S4, S3 |
| Top speed / 0-100 km/h | 331 km/h / 3.1 s | [OFF] H S3 |

Frame anchors: front wheel centres (0, +/-817, 316); rear wheel centres (2650, +/-797, 329); nose x -993; tail x +3436 at z 482.

## 4. Side elevation (x, z)

### 4.1 Upper silhouette = centre-line profile (y = 0) from the bonnet leading edge to the engine lid [MEAS VEC] H, +/-2 mm

The bonnet, windscreen, roof and rear glass are highest on the centre line, so this silhouette IS the centre-line section.
Exception: between x = -40 and x = +68 the silhouette is the bonnet's rear edge; the glass base at y = 0 is lower (see note).

| x | z | x | z | x | z | x | z |
|---|---|---|---|---|---|---|---|
| -917 | 562 | -350 | 786 | 600 | 1107 | 1650 | 1211 |
| -900 | 591 | -300 | 795 | 650 | 1128 | 1700 | 1205 |
| -875 | 609 | -250 | 804 | 700 | 1149 | 1750 | 1199 |
| -850 | 625 | -200 | 813 | 731 | 1163 (header, glass/roof joint) | 1800 | 1192 |
| -800 | 651 | -150 | 821 | 750 | 1171 | 1850 | 1184 |
| -750 | 673 | -100 | 829 | 800 | 1185 | 1900 | 1176 |
| -700 | 692 | -40 | 837 (bonnet rear edge) | 850 | 1196 | 1914 | 1173 (roof ends, 15 step down) |
| -650 | 709 | 68 | 834 (glass emerges) | 900 | 1206 | 1920 | 1158 (engine-lid glass starts) |
| -600 | 725 | 100 | 852 | 950 | 1214 | 2000 | 1144 |
| -550 | 739 | 150 | 881 | 1000 | 1221 | 2100 | 1123 |
| -500 | 752 | 200 | 909 | 1100 | 1231 | 2200 | 1101 |
| -450 | 764 | 250 | 937 | 1200 | 1235 | 2300 | 1079 |
| -400 | 775 | 300 | 963 | 1250 | 1236 (apex) | 2400 | 1055 |
| -350 | 786 | 350 | 989 | 1300 | 1236 | 2500 | 1031 |
| | | 400 | 1014 | 1400 | 1233 | 2600 | 1004 |
| | | 450 | 1038 | 1500 | 1226 | 2700 | 976 |
| | | 500 | 1062 | 1550 | 1222 | 2800 | 948 |
| | | 550 | 1085 | 1600 | 1217 | 2857 | 931 |

Then: 2893/920 (rear edge of the glass), 2908/919 (front bar of the mesh panel), 2998/892 and 3026/892 (rear edge of the mesh
panel, start of the painted deck). Windscreen rake from horizontal: 29 deg at the base, 27 mean, 23 at the header. Glass base at y = 0: the glass plan line
starts at x = 0; extending the windscreen line gives z = 795 there, i.e. the glass dips about 40 below the bonnet edge into the
cowl where the wipers park [MEAS VEC + extrapolated] M.

As polylines (tolerance 1 mm):
```
bonnet_centre      = [[-917,562],[-925,564],[-925,568],[-898,592],[-867,615],[-808,647],[-735,679],[-655,708],[-560,736],[-457,762],[-345,787],[-171,818],[-40,837],[209,829],[333,827],[421,830],[423,829],[423,827]]
windscreen_roof    = [[68,834],[198,908],[320,974],[442,1034],[569,1093],[731,1162],[732,1165],[820,1190],[910,1208],[1025,1224],[1151,1233],[1288,1236],[1425,1231],[1528,1224],[1647,1211],[1759,1198],[1861,1182],[1914,1173],[1916,1163],[1910,1151]]
engine_lid_glass   = [[2860,931],[2557,1016],[2321,1074],[2125,1118],[1954,1153],[1921,1159],[1915,1151]]
```

### 4.2 Nose at the centre line, bottom to top (y = 0)
splitter tip (-993, 200), splitter top (-976, 210), grille lower edge (-970, 225), grille mesh front plane from (-972, 229) to
(-935, 531), plate holder face (-992, 332) to (-983, 454), grille upper edge (-934, 532), body band (-937, 539) to (-930, 547),
slit recess, bonnet leading edge (-923, 564). The four rings stand on the bonnet between (-906, 586) and (-852, 624),
raised about 8.

### 4.3 Tail at the centre line, top to bottom (y = 0)
| part | (x, z) |
|---|---|
| painted deck behind the mesh panel | (3026, 892) to (3156, 893), nearly level |
| black honeycomb strip under the wing | from (3156, 893) down to about (3200, 863) [EST M] |
| ducktail lip | (3228, 850), (3303, 856), (3309, 852), (3321, 833), (3315, 828) |
| concave tail panel | (3320, 825), (3320, 801), (3328, 782), (3364, 720), (3370, 706), (3370, 683), (3332, 678) |
| rings | on the plane (3328, 782) to (3364, 720), about 8 proud |
| rear grille frame top | (3346, 676), (3344, 667) |
| plate face | (3336, 635) to (3360, 543) |
| rear grille frame bottom | (3353, 514), (3360, 506) |
| bumper | (3344, 502), (3387, 501), (3412, 492), (3436, 482) = rearmost point, (3431, 448), (3425, 405) |
| trim strip and lower grille | (3416, 402), (3416, 397), (3430, 389), (3430, 382), (3394, 376); grille back to about x 3386 |
| diffuser top lip | (3386, 338), (3404, 333), (3405, 326), (3381, 300) |
| diffuser fin rear edges | (3386, 307), (3356, 224), (3338, 198), (3294, 178), (3240, 161), (3194, 149), (3146, 138) |

### 4.4 Lower contour (side view, front to rear)
```
splitter_nose_underside  = [[-976,210],[-977,208],[-992,203],[-991,198],[-987,194],[-910,180],[-833,177]]
corner_wedge_underside   = [[-849,190],[-817,165],[-808,161],[-722,148],[-680,145],[-637,139],[-371,134],[-368,136],[-368,161]]
splitter_top_edge        = [[-369,161],[-591,164],[-610,170],[-689,208],[-699,210],[-976,210]]
sill_bottom              = [[2135,134],[370,125],[368,128],[367,150],[369,154],[367,156],[367,204]]
rear_arch_front_bottom   = [[2260,180],[2262,135],[2260,131],[2142,131],[2118,145]]
exhaust_trim_underside   = [[3241,213],[3231,203],[3214,191],[3191,180],[3161,167],[3116,152],[3039,134],[3037,135],[3037,139],[3040,175],[3042,221]]
diffuser_outer_edge      = [[3367,434],[3397,414],[3399,409],[3399,399],[3386,349],[3361,276],[3348,241],[3335,224],[3326,216],[3300,204],[3234,178],[3084,138],[3083,144]]
diffuser_fins            = [[3386,307],[3380,298],[3356,224],[3348,208],[3338,198],[3294,178],[3240,161],[3194,149],[3146,138],[3147,144]]
```
Black wheel-deflector chins hang below the splitter just ahead of the front tyres: lowest point about z 92-95 at |y| 580-595,
rising to z 116 at |y| 525, x about -600 to -450 [MEAS VEC front view + PHOTO] M. They set the official 8.5 deg front angle.

### 4.5 Shut lines and creases (left side drawn; both sides identical)
```
# real panel gaps (0.5 pt lines)
door_front            = [[426,827],[417,806],[409,779],[406,758],[406,733],[408,621],[412,529],[433,207]]
door_rear_and_roof    = [[1558,242],[1625,463],[1751,868],[1830,1136],[1859,1182]]
door_bottom_sill_gap  = [[2260,266],[1886,251],[367,203]]
bonnet_side_front     = [[-233,595],[-287,593],[-506,579]]      # headlamp to wheel arch
bonnet_side_rear      = [[405,604],[229,601]]      # wheel arch to door
quarter_lower_joint   = [[2157,608],[2404,616]]      # side blade to rear arch
rear_bumper_joint     = [[2878,629],[3140,654],[3332,679]]      # rear arch to tail lamp
# creases (0.25 pt lines)
fender_crest          = [[398,757],[207,779],[100,788],[-23,790],[-103,783],[-146,775],[-198,762],[-292,729],[-386,685],[-484,627]]
door_shoulder         = [[2177,703],[2156,712],[2113,715],[1639,733],[1200,741],[584,745],[498,749],[408,756]]      # continues fender_crest rearward, ends round the side blade's rear corner
lower_body_crease     = [[281,598],[315,562],[339,528],[359,491],[375,450],[389,401],[398,351],[403,302],[408,224],[868,244],[1262,266],[1666,293],[1839,312],[1910,323],[1948,333],[1975,344],[1999,360],[2020,381],[2043,412],[2102,507],[2151,597],[2184,670],[2186,681],[2185,692]]      # front arch flare, down, along the lower door, under and behind the side blade
door_upper_crease     = [[532,744],[625,735],[746,726],[1168,701],[1682,665]]
door_lower_crease     = [[434,235],[479,254],[507,263],[549,272],[613,281],[893,312],[1597,384]]
bonnet_crease         = [[347,827],[135,817],[-52,803],[-194,786],[-334,762],[-455,733],[-561,699],[-716,635],[-761,613],[-794,593]]
haunch_top_line       = [[3217,832],[3078,838],[2804,861],[2721,864],[2638,864],[2494,856],[2237,827],[1993,809]]      # = the crest itself for x < 2442
haunch_crest_rear     = [[2442,847],[2521,852],[2595,854],[2673,853],[2746,848],[2811,841],[2890,827],[3043,792],[3068,784],[3081,771],[3118,719],[3154,656]]      # the crest for x > 2442
C_pillar_edges        = [[1835,1143],[1963,1121],[2091,1097],[2216,1071],[2351,1040],[2671,962],[2995,874]] and [[1834,1137],[1962,1114],[2090,1090],[2214,1064],[2349,1034],[2668,955],[2988,869]]
```
The FRONT LID IS A CLAMSHELL: it includes both fender tops. Its gap runs along the headlamps' upper edge, along bonnet_side_front to
the wheel arch, from the arch along bonnet_side_rear to the door, and up the door's front edge; there is no gap on the
bonnet surface itself. It hinges at the windscreen and stands on two gas struts; the "V10" badges lift with it. H [MEAS VEC + PHOTO of
an open lid, commons-open-front-lid-clamshell].

### 4.6 Side window, upper blade and beltline
```
glass_and_upper_blade_outline = [[735,841],[1466,862],[2201,877],[2216,878],[2226,882],[2230,886],[2232,892],[2230,900],[2225,908],[2180,960],[2166,973],[2153,982],[2137,989],[2071,1009],[1932,1045],[1813,1072],[1731,1088],[1617,1107],[1502,1123],[1408,1133],[1313,1140],[1244,1142],[1158,1141],[1067,1135],[988,1123],[908,1104],[875,1093],[838,1078],[794,1058],[743,1033],[643,976],[539,909],[426,830]]
beltline_ahead_of_mirror      = [[574,835],[428,829],[426,827]]
beltline_strip_top            = [[735,846],[1733,876],[1744,876],[1748,872],[1749,869]]
roof_ditch_lines              = [[1833,1143],[1656,1168],[1496,1185],[1334,1194],[1179,1195],[1072,1187],[965,1168],[868,1141],[780,1104]] and [[1826,1138],[1651,1163],[1493,1179],[1333,1188],[1178,1189],[1071,1181],[963,1163],[866,1135],[777,1099]]
side_frame_lip                = [[1811,1085],[1697,1107],[1571,1126],[1452,1141],[1343,1151],[1252,1155],[1152,1153],[1065,1147],[993,1137],[928,1123],[869,1104],[806,1078],[733,1043],[662,1003],[585,955],[496,896],[404,830]]
windscreen_edge               = [[732,1164],[810,1136],[817,1130],[817,1127],[814,1123],[803,1116],[689,1058],[587,999],[464,922],[326,828]]
```
The closed outline is one graphic: door glass (x 426 to about 1610), black B-pillar band (about x 1583 to 1639 at the belt, leaning
back), small fixed quarter glass (about x 1640 to 1785), shut line, then the metal/painted UPPER SIDE BLADE (x 1753 to 2232). The
gap between the quarter glass and the upper blade is an air intake with black honeycomb mesh.

### 4.7 Side blade (lower)
```
side_blade_rear_and_bottom = [[1575,296],[1577,294],[1707,305],[1788,313],[1861,323],[1912,331],[1943,339],[1968,348],[1991,360],[2015,381],[2037,410],[2089,490],[2128,559],[2163,626],[2181,667],[2185,680],[2185,688],[2183,696],[2179,702]]
```
Front edge = door_rear line between z 731 and z 296. Top edge = door_shoulder from (1711, 731) to (2133, 714).

### 4.8 Wheel arches (circle fits)
| | centre (x, z) | radius | max. deviation |
|---|---|---|---|
| front lip (upper half) | (0, 319) | 360 | 2 |
| rear lip (upper half) | (2650, 322) | 380 | 2 |
| front flare crease | (2, 315) | 398 | 3 |
| rear flare crease | (2650, 321) | 419 | 3 |
Below z about 300 the lips leave the circle and drop nearly vertically:
```
front_arch_lip = [[-368,161],[-368,275],[-364,320],[-355,372],[-345,415],[-332,453],[-314,493],[-293,527],[-269,559],[-241,588],[-210,613],[-176,634],[-139,651],[-103,663],[-59,673],[-18,677],[24,677],[69,672],[110,663],[148,649],[185,631],[218,609],[249,584],[275,555],[298,524],[316,493],[333,455],[346,418],[355,374],[363,310],[366,259],[367,204]]
rear_arch_lip  = [[3042,221],[3032,339],[3017,418],[3004,458],[2989,494],[2971,526],[2950,557],[2924,587],[2896,614],[2864,638],[2831,657],[2792,675],[2754,688],[2713,696],[2674,700],[2634,701],[2587,696],[2540,685],[2504,673],[2469,657],[2436,637],[2404,613],[2375,585],[2348,553],[2330,526],[2308,486],[2295,454],[2280,407],[2272,368],[2264,313],[2262,268],[2260,266]]
```

### 4.9 Sill
```
sill_trim_upper_edge   = [[369,154],[460,157],[510,164],[548,167],[1509,193],[1516,195]]
sill_trim_raised_rear  = [[1480,174],[1489,177],[1538,209],[1545,212],[1760,219],[1924,222],[1974,222],[2016,216],[2060,206],[2129,184],[2140,182],[2260,180]]
sill_trim_ridge        = [[373,149],[792,157],[1317,165],[2261,174]]
sill_trim_lower_edge   = [[2259,162],[1504,155],[373,136]]
```
### 4.10 Mirror and door handle (side view)
```
mirror_housing = [[680,810],[680,808],[677,806],[614,808],[605,810],[584,822],[571,839],[565,851],[568,882],[575,894],[597,914],[621,930],[657,945],[668,948],[676,948],[686,943],[694,936],[706,922],[715,908],[723,889],[726,860]]
mirror_glass_side = [[714,827],[728,831],[733,838],[736,858],[734,887],[732,897],[721,919],[707,937],[691,947],[674,948]]
mirror_foot    = [[673,823],[700,778],[699,772],[694,770],[639,772],[624,776],[592,802],[584,821]]
handle_outline = [[1403,730],[1397,727],[1398,722],[1430,695],[1445,687],[1599,675],[1614,675],[1623,680],[1634,715],[1632,722],[1623,726],[1403,730]]
handle_pocket  = [[1568,715],[1568,717],[1565,717],[1420,721],[1417,719],[1437,701],[1453,695],[1558,686],[1563,687],[1564,689],[1568,715]]
handle_opening = [[1541,715],[1545,714],[1545,712],[1541,697],[1538,695],[1454,700],[1443,705],[1432,717],[1435,718],[1541,715]]
```

## 5. Plan view (x, |y|)

### 5.1 Outer half-width without mirrors [MEAS VEC] H, +/-2 mm

| x | y | x | y | x | y | x | y |
|---|---|---|---|---|---|---|---|
| -990 | 115 | -675 | 789 | 300 | 940 | 2300 | 955 |
| -985 | 186 | -650 | 811 | 400 | 933 | 2400 | 957 |
| -977 | 261 | -625 | 832 | 500 | 923 | 2600 | 957 |
| -960 | 351 | -600 | 850 | 600 | 921 | 2800 | 955 |
| -940 | 426 | -578 | 864 | 740 | 930 | 2900 | 954 |
| -920 | 462 | -550 | 878 | 1000 | 941 | 3000 | 948 |
| -900 | 494 | -500 | 894 | 1200 | 946 | 3050 | 939 |
| -875 | 534 | -450 | 909 | 1400 | 949 | 3100 | 921 |
| -850 | 572 | -400 | 922 | 1580 | 949 | 3150 | 898 |
| -825 | 608 | -350 | 931 | 1625 | 963 | 3200 | 873 |
| -800 | 642 | -300 | 935 | 1667 | 969 (max) | 3250 | 844 |
| -775 | 675 | -200 | 938 | 1800 | 967 | 3300 | 800 |
| -750 | 707 | -100 | 940 | 1900 | 963 | 3340 | 730 |
| -725 | 738 | 0 | 941 | 2000 | 956 | 3380 | 610 |
| -700 | 766 | 100-200 | 942 | 2100 | 947 | 3400 | 529 |

What forms the contour: x < -970 plate holder and splitter; -970 to -578 splitter edge; -578 to 600 fender (its widest height is about
z 500-590); 600 to 1590 the sill trim (z about 160-168); 1590 to 2180 the side blade (z about 580); 2180 to 3050 the rear fender
(z about 600); beyond that the rear bumper; x > 3285 the exhaust trims, then the bumper (x 3436 at y 0).

### 5.2 Outlines in plan
```
front_lip_and_splitter   = [[-578,860],[-597,852],[-614,841],[-684,782],[-701,765],[-734,727],[-785,662],[-855,565],[-919,464],[-943,419],[-949,400],[-946,399],[-950,397],[-957,364],[-973,269]]
fender_right             = [[-578,858],[-578,863],[-577,866],[-559,874],[-502,894],[-437,913],[-378,927],[-298,935],[-218,938],[0,941],[245,941],[343,938],[410,932],[415,930],[529,921],[597,923]]
bonnet_front_edge        = [[-479,831],[-483,823],[-489,815],[-556,757],[-604,711],[-676,637],[-728,579],[-770,529],[-820,461],[-857,407],[-888,357],[-893,342],[-902,294],[-914,199],[-921,105],[-923,0]]
bonnet_rear_edge         = [[426,764],[426,762],[423,761],[367,752],[314,738],[274,721],[240,701],[195,668],[158,632],[125,594],[94,548],[64,493],[40,438],[17,372],[-2,304],[-17,230],[-27,156],[-33,77],[-35,0]]
bonnet_crease            = [[-789,492],[-676,535],[-542,579],[-409,620],[-277,654],[-137,685],[35,718],[193,744],[333,763],[415,771],[568,778],[940,787],[1404,787],[1748,781]]      # up to x 345 the crease; from x 430 on the same line is the door's outer top edge
fender_crest             = [[403,879],[109,874],[-96,867],[-276,853],[-479,829]]
bonnet_side_gap_front    = [[-237,937],[-283,929],[-325,916],[-363,902],[-416,879],[-477,849],[-502,836],[-502,832],[-500,831]]
windscreen_base_visible  = [[295,729],[254,695],[226,669],[199,639],[170,602],[145,564],[119,519],[97,476],[76,426],[60,386],[45,335],[31,280],[21,229],[12,169],[6,115],[2,54],[1,0]]
windscreen_sides_header  = [[309,735],[311,733],[308,727],[310,725],[542,656],[748,593],[800,574],[811,567],[816,560],[820,549],[819,534],[791,440],[776,382],[762,310],[748,229],[742,177],[737,120],[733,0]]
roof_side_and_rear_edge  = [[420,755],[685,675],[826,635],[911,616],[1004,604],[1076,599],[1152,597],[1239,597],[1329,600],[1524,610],[1696,623],[1810,634],[1822,596],[1829,568],[1844,418],[1851,320],[1856,214],[1860,0]]
roof_ditch               = [[1832,535],[1553,529],[1330,530],[1127,536],[963,548]] and [[1833,528],[1563,522],[1330,522],[1127,528],[963,541]]
beltline                 = [[437,750],[433,760],[434,764],[716,776],[1012,781],[1342,780],[1569,777],[1749,772],[1745,722],[1493,745],[1217,758],[907,761],[586,753]]
door_shoulder            = [[716,889],[1289,907],[1697,915],[1707,915],[1709,913]]
door_upper_crease        = [[729,913],[1142,903]]
sill_trim_edge           = [[740,930],[961,939],[1180,946],[1390,949],[1591,949]]
door_max_width           = [[1571,938],[1566,939],[1499,940],[1260,938],[736,926]]
upper_blade              = [[1815,634],[2020,658],[2149,676],[2173,686],[2205,708],[2232,731],[2236,736],[2236,742],[2230,748],[2219,752],[2137,759],[1982,769],[1757,778]]
side_blade_outer         = [[2177,926],[2183,929],[2185,932],[2183,934],[2175,937],[2080,949],[1897,963],[1746,968],[1667,969],[1644,967],[1625,963],[1605,955],[1578,941],[1578,938]]
rear_fender              = [[2115,945],[2283,955],[2331,956],[2513,957],[2876,955]]
haunch_crest             = [[1992,853],[2159,854],[2513,862],[2700,862],[2777,860],[2867,855],[3064,838],[3111,846],[3152,851]]
engine_lid_frame         = [[1842,528],[2374,542],[2771,550],[2815,549],[2846,548],[2870,544],[2887,538],[2900,531],[2909,521],[2924,498],[2938,471],[2964,407],[2986,333],[3002,258],[3014,177],[3022,90],[3024,0]]      # outer frame, rear end = rear edge of the mesh panel
engine_lid_glass_side    = [[1841,528],[1841,520],[1845,514],[1902,458],[1924,472],[1937,475],[2380,480],[2539,484],[2556,486],[2576,492],[2647,524],[2665,530],[2890,534],[2891,536]]
mesh_panel_front_edge    = [[2719,527],[2790,527],[2814,475],[2837,416],[2852,368],[2866,318],[2876,270],[2886,216],[2893,166],[2898,113],[2901,56],[2902,0]]      # rear edge of the opening glass
C_pillar_edges           = [[1837,535],[2723,564],[3102,572]] and [[1833,563],[3090,611]]
deck_joint_line          = [[2893,535],[2948,549],[2976,553],[3019,556],[3105,559]]
deck_rear_edge           = [[3100,558],[3098,557],[3098,552],[3115,474],[3128,398],[3142,281],[3153,137],[3156,0]]
wing                     = [[3171,1],[3167,150],[3157,285],[3142,398],[3118,511],[3095,596],[3071,668],[3037,717],[2974,797],[2972,801],[2973,803],[2978,805],[3079,793],[3107,789],[3112,786],[3148,749],[3189,702],[3223,659],[3250,622],[3274,558],[3297,481],[3316,402],[3331,328],[3341,254],[3349,173],[3354,89],[3355,1]]
wing_kink_and_flick      = [[3332,0],[3327,159],[3321,234],[3312,304],[3299,378],[3283,447],[3265,515],[3245,573],[3234,600],[3226,610],[3216,617],[3087,663],[3085,667],[3222,626],[3237,615],[3248,600],[3278,513],[3296,456],[3310,400],[3323,335],[3333,259],[3339,184],[3344,98],[3345,0]]
tail_lamp_lower_edge     = [[3153,847],[3156,845],[3178,810],[3223,727],[3247,676],[3270,618],[3303,514],[3335,387],[3339,357],[3323,375]]
rear_grille_outer_edge   = [[3340,447],[3339,511],[3317,591],[3297,657],[3273,725],[3251,778],[3229,823],[3223,831],[3206,842],[3198,846],[3189,848],[3156,847],[3110,841],[3106,839],[3103,837],[3104,830]]
rear_bumper_joint        = [[2876,954],[2928,949],[2971,937],[3021,919],[3065,901],[3103,882],[3153,853],[3157,850],[3156,848]]
rear_bumper              = [[3436,0],[3434,119],[3428,224],[3416,337],[3399,444],[3378,543],[3350,644],[3319,734],[3300,779],[3287,806],[3277,821],[3266,833],[3250,844],[3225,859],[3137,905],[3059,936],[3035,943],[2988,950],[2935,953],[2876,954]]
exhaust_trim             = [[3387,502],[3393,504],[3398,510],[3400,519],[3400,529],[3387,586],[3363,665],[3337,739],[3321,777],[3309,793],[3285,810]]
mirror_right             = [[670,830],[620,837],[576,846],[569,851],[566,857],[567,864],[573,877],[593,909],[617,940],[638,962],[664,983],[690,998],[714,1007],[744,1012],[761,1012],[764,1010]] + glass side [[671,830],[682,830],[684,831],[749,950],[774,999],[774,1004],[765,1010]]
mirror_left (y negative) = [[674,-827],[625,-823],[578,-822],[570,-826],[567,-832],[566,-837],[569,-851],[581,-885],[598,-923],[614,-949],[635,-975],[657,-996],[678,-1010],[705,-1021],[723,-1025],[726,-1024]] + glass side [[675,-827],[686,-830],[688,-832],[734,-1000],[738,-1019],[726,-1024]]
fuel_flap (right only)   = [[2066,709],[2059,697],[2042,687],[2018,681],[1989,680],[1960,685],[1937,693],[1920,705],[1915,718],[1922,731],[1939,740],[1964,745],[1993,746],[2022,742],[2045,733],[2061,722],[2066,709]]
clear_window_in_lid_glass = [[2863,1],[2857,-119],[2841,-237],[2811,-356],[2804,-371],[2790,-381],[2759,-385],[2045,-371],[2028,-368],[2015,-357],[2010,-341],[2017,-168],[2019,1],[2017,169],[2010,342],[2013,354],[2019,363],[2030,369],[2045,372],[2759,386],[2790,382],[2804,372],[2811,357],[2841,238],[2857,120],[2863,0]]
```
The clear (unprinted) window in the engine-lid glass spans x 2010-2863 and |y| up to 372-386; everything outside it is black
frit or black frame. Through it the drawing shows the engine bay with the X-brace; the X-brace crosses at x about 2215, y -25
and its ends sit near (2017, 338), (2014, -340), (2600, 370), (2600, -375) [MEAS VEC] H; the full engine-bay line art is in the
private file drawing-official-vector-mm.json, view "top".

## 6. Front elevation (y, z), viewed from the front; right half given (car's right = image left), mirror for the left

### 6.1 Half-width against height [MEAS VEC] H

| z | front body half-width | widest point of the whole car | z | front body | whole car |
|---|---|---|---|---|---|
| 140 | 886 | 886 | 600 | 940 | 968 |
| 150 | 899 | 899 | 625 | 941 | 961 |
| 161 | 896 | 896 | 650 | 941 | 957 |
| 180 | 905 | 905 | 675 | 940 | 957 |
| 200 | 909 | 909 | 700 | 936 | 956 |
| 225 | 913 | 913 | 725 | 925 | 953 |
| 250 | 916 | 916 | 750 | 908 | 946 |
| 300 | 921 | 943 | 775 | 890 | 931 |
| 350 | 925 | 951 | 800 | (bonnet) | 914 |
| 400 | 928 | 957 | 850 | - | 865 |
| 450 | 936 | 963 | 900 | - | 758 (side glass) |
| 500 | 938 | 967 | 950 | - | 732 |
| 550 | 940 | 969 | 1000 | - | 701 |
| 575 | 940 | 969 | 1050 | - | 657 |
| 590 | 940 | 969 | 1100 | - | 622 (roof frame) |
| | | | 1150 | - | 594 |
| | | | 1190 | - | 551 |
| | | | 1197 | - | 519 (roof ditch) |
| | | | 1210 / 1220 / 1230 / 1236 | - | 437 / 349 / 217 / 0 |

```
front_body_contour = [[0,210],[745,210],[757,208],[767,205],[846,163],[856,162],[896,161],[899,164],[904,176],[910,205],[917,264],[924,332],[929,416],[936,589],[934,592],[930,592]]
splitter_contour   = [[0,178],[417,178],[427,176],[451,176],[537,149],[551,147],[611,145],[645,139],[692,139],[745,142],[804,142],[876,137],[896,144],[900,154],[896,161]]
undertray_edges    = [[692,127],[656,125],[518,125],[443,138]] and chins [[0,116],[527,116],[550,111],[581,95],[591,92],[595,95],[595,122]]
roof_contour       = [[643,1057],[615,1114],[597,1146],[567,1177],[552,1189],[545,1192],[528,1197],[522,1196],[433,1210],[302,1224],[153,1233],[0,1236]]
side_glass_contour = [[772,871],[737,940],[705,995],[688,1016],[641,1067]]
bonnet_gap_line    = [[0,564],[160,563],[355,558],[480,581],[599,601],[726,621],[808,630],[819,627],[828,619],[830,608],[830,582],[832,579],[835,579],[933,594],[936,596],[939,683]]
bonnet_rear_edge   = [[818,799],[796,814],[768,829],[730,827],[368,835],[0,837]]
bonnet_crease      = [[769,829],[695,801],[671,787],[644,766],[609,733],[573,696],[530,647],[484,590]]
fender_crest       = [[829,626],[839,684],[852,742],[862,778],[866,787],[869,790]]
windscreen_edge    = [[721,829],[658,969],[630,1026],[604,1071],[582,1106],[573,1117],[562,1125],[539,1132],[500,1139],[431,1147],[349,1154],[186,1163],[0,1166]]
mirror             = [[824,827],[822,830],[822,861],[825,893],[829,917],[836,939],[842,944],[851,947],[880,948],[915,943],[950,934],[983,920],[1004,907],[1021,892],[1023,888],[1024,858]] + [[764,802],[842,796],[867,792],[877,785],[882,802],[881,805],[884,807],[886,823],[957,825],[997,829],[1003,831],[1009,837],[1022,854],[1023,858]]
```

### 6.2 Headlamp (right) - outline, light signature and modules
```
lens_lower_and_inner = [[423,570],[424,568],[448,551],[535,491],[546,487],[561,486],[827,505],[828,507],[831,573],[835,579]]       # upper edge = bonnet_gap_line
DRL_top_bar_upper    = [[813,611],[808,613],[804,621],[799,623],[634,600],[437,567]]
DRL_top_bar_lower    = [[456,557],[631,583],[789,603]]
DRL_outer_leg        = [[812,630],[815,619],[803,548],[801,545],[787,543],[783,539],[789,603]]
second_bar           = [[685,589],[693,590],[682,532],[663,530]]
low_beam_lens        = [[760,581],[763,580],[764,577],[764,535],[763,531],[711,530],[705,530],[702,532],[698,553],[699,571],[701,577],[705,579],[713,580],[760,581]]
low_beam_frame       = [[770,539],[767,539],[766,529],[762,528],[707,527],[699,531],[693,553],[696,578],[705,584],[733,586],[763,587],[769,584],[771,579],[768,552],[770,539],[778,536],[782,538],[826,542]]
high_beam_field      = [[526,519],[527,554],[531,557],[641,573],[646,568],[644,521],[648,521],[650,567],[647,575],[641,576],[528,560],[523,555],[522,521]]
inner_bezel          = [[783,539],[789,603],[456,557],[533,503],[548,497],[816,516],[819,517],[824,524],[798,525],[783,521],[551,506],[530,514],[470,555]]
```
3D corners (x, y, z): inner top (-834, 440, 572); inner bottom (-798, 546, 486); outer bottom (-547, 827, 505); outer step (-509, 831,
575); outer top (-482, 829, 622); top corner (-498, 812, 631). Side-view outline:
```
lens_side_upper = [[-509,575],[-482,618],[-482,624],[-485,629],[-489,631],[-498,631],[-589,622],[-690,606],[-798,583],[-859,568],[-888,559]]
lens_side_lower = [[-834,574],[-836,572],[-836,566],[-819,518],[-808,494],[-803,488],[-798,486],[-772,487],[-548,505]]
black_wedge_side = [[-877,562],[-872,550],[-859,528],[-828,492],[-821,487],[-813,485],[-789,486]]
```
Photo check of the lit DRL [MEAS PHOTO] H: top bar 17-18 thick from |y| 440 to 802, outer leg 16 wide down to z 541, second bar 13 wide
from z 589 to 532.
Between the lamp's inner end and the grille surround sits a black gloss triangular vane panel with 3 thin fins:
```
black_vane_panel = [[563,485],[527,484],[514,487],[366,558],[305,542],[272,542],[141,545],[138,546],[137,549],[142,563]]
```
### 6.3 Singleframe grille
```
grille_opening   = [[0,224],[332,225],[387,226],[393,227],[398,233],[404,245],[447,338],[473,404],[487,449],[485,454],[481,458],[431,485],[368,514],[336,524],[302,527],[217,530],[0,532]]
painted_surround_inner_line = [[0,540],[242,538],[306,535],[339,532],[357,528],[379,519],[448,485],[487,464],[493,458],[496,451],[497,443],[495,435],[459,345],[410,234]]
plate_holder     = [[0,462],[256,461],[266,456],[269,447],[269,336],[268,332],[265,330],[0,330]]
```
3D corners: bottom centre (-970, 0, 224); bottom corner (-935, 393, 228); apex (-888, 487, 451); upper bend (-910, 345, 524); top
centre (-934, 0, 532). Opening 974 wide, 308 high. No chrome frame: body colour runs straight into the black mesh [OFF] S3.
Honeycomb (stretched flat-top hexagons) [MEAS VEC] H: hexagon 54 wide point to point, 33 high, flats 38; columns every 45 in y; in one
column hexagons repeat every 67 in z, neighbouring columns are shifted by 33.5. The hourglass gaps between two hexagons
of a column are split by a horizontal bar into two trapezoids (43 / 28 wide, 14 high). Bars 2.5-3.5 thick. Each hexagon has a glossy
slanted lower slat (front edge 9 above the lower flat) and a matt back panel; the mesh stands about 40 deep [EST M].
One hexagon at (|y| 320, z 400) on each side carries a round parking sensor (17 diameter).

### 6.4 Side air intakes and winglets
```
intake_opening   = [[825,480],[828,479],[831,477],[844,434],[829,417],[821,404],[769,270],[764,260],[759,254],[751,250],[739,248],[532,245],[524,248],[523,251],[524,256],[592,395],[600,407],[610,418],[627,427],[668,441],[755,464],[825,480]]
outer_slot       = [[857,379],[853,377],[851,372],[816,249],[813,231],[814,226],[818,221],[864,190],[870,188],[872,190],[873,195],[869,286],[860,372],[859,378],[857,379]]
winglet_inner_edge = [[849,424],[838,411],[829,393],[774,237],[773,225],[780,215],[842,181],[853,178],[867,178],[871,179],[874,184],[871,298],[861,406],[858,420],[837,472],[832,492]]
winglet_outer_edge = [[872,166],[878,171],[880,183],[877,274],[872,350],[864,416],[835,493],[835,573]]
bumper_crease    = [[829,493],[499,456]]
lower_blade_crease = [[0,220],[478,219],[744,222],[754,228],[763,241],[825,401],[845,432],[845,436]]
intake_side_view = [[-681,249],[-798,247],[-803,249],[-803,254],[-801,264],[-782,328],[-767,372],[-753,406],[-747,415],[-737,423],[-723,431],[-708,437],[-640,458],[-562,476]]
winglet_side_view = [[-712,222],[-698,228],[-686,241],[-607,385],[-593,406],[-588,410],[-581,414]] and [[-522,179],[-518,184],[-518,194],[-562,342],[-580,411],[-581,422],[-578,437],[-564,471],[-537,524],[-509,575]]
outer_slot_side_view = [[-518,190],[-566,220],[-573,229],[-575,235],[-574,245],[-556,319]]
```
The big intake is split from the narrow outer slot by a body-colour vertical winglet that leans outward: its nose runs from
(-581, 844, 434) at the top to about (-690, 770, 225) at the bottom. 3D corners of the intake: lower inner (-802, 523, 249), lower outer
(-681, 745, 249), top outer (-562, 826, 479), top bend (-745, 605, 416). Intake mesh: hexagons 39 x 20, column pitch 30, row pitch 43
(shift 21.5). A parking sensor (11 x 16 oval in front view) sits at (|y| 779, z 435).

### 6.5 The three slits between bonnet and grille
```
centre_slit      = [[-113,563],[-105,548],[-96,545],[98,545],[106,550],[113,563]]
outer_slit       = [[340,557],[298,551],[149,553],[147,554],[147,561]]
```
Centre slit |y| < 113 at the top, 98 at the bottom, z 545 to 563; outer slits from |y| 142 to 366, tapering to a point outboard. They are
shallow black recesses with a gloss-black insert, separated by body-colour bridges about 27 wide.

### 6.6 Front splitter
Matt titanium-grey blade across the full width (standard on the performance) [OFF] H S3. Top edge in 3D:
[[-993,0,203],[-985,186,207],[-973,269,210],[-950,397,210],[-919,464,210],[-855,565,210],[-785,662,210],[-734,727,210],[-700,766,209],
[-650,811,186],[-614,841,168],[-591,855,163],[-578,860,162],[-480,885,162],[-369,896,161]] [MEAS VEC top+side+front] H.
Blade height about 30 (z 180-210) in the middle. At each corner a lighter silver wedge hangs under it between |y| 540 and 805, lower edge
z 139-148. Vertical joint lines in the blade at |y| about 400. Behind it a black undertray lip at z 125-138.
A body-colour tow-eye cover sits only on the car's RIGHT, beside the lower grille corner:
```
tow_cover = [[397,230],[461,242],[467,245],[470,248],[483,282],[483,286],[482,289],[477,290],[423,282]]
```

## 7. Rear elevation (y, z), viewed from behind; right half (image right), mirror for the left

### 7.1 Half-width against height [MEAS VEC] H

| z | half-width | z | half-width | z | half-width |
|---|---|---|---|---|---|
| 134 | 655 | 350 | 935 (bumper), 953 (blade) | 850 | 865 |
| 142 | 756 | 400 | 958 | 862 | 831 |
| 155 | 843 | 450 | 964 | 900 | 760 (side glass) |
| 165 | 866 | 500 | 968 | 950 | 733 |
| 175 | 884 | 550-596 | 970 (side blade) | 1000 | 703 |
| 188 | 902 | 628 | 961 | 1050 | 659 |
| 200 | 915 | 650-675 | 958 | 1100 | 623 |
| 209 | 918 (exhaust-trim tip) | 700 | 957 | 1150 | 595 |
| 240 | 918 | 750 | 946 | 1190 | 553 |
| 260 | 921 | 775 | 932 | 1196 | 535 |
| 300 | 928 | 800 | 916 | 1214 / 1226 / 1236 | 413 / 290 / 0 |

```
haunch_contour     = [[788,869],[829,862],[863,851],[894,824],[920,795],[941,760],[953,736],[957,699],[958,629]]
blade_contour      = [[958,639],[970,596],[970,571],[966,470],[956,381]]
bumper_side        = [[912,221],[914,224],[927,295],[941,399],[950,510],[955,628]]
bumper_underside   = [[636,143],[643,142],[649,134],[656,134],[727,139],[813,150],[816,147],[822,148],[864,164],[885,176],[902,188],[915,200],[918,209],[917,215],[913,221]]
roof_contour       = [[0,1236],[153,1233],[295,1226],[416,1214],[536,1196],[549,1192],[556,1188],[574,1173],[595,1150],[609,1128],[635,1075]]
roof_rear_edge     = [[0,1184],[129,1181],[248,1175],[365,1165],[489,1149]]
engine_lid_glass_visible = [[0,1159],[129,1157],[246,1151],[361,1141],[464,1127],[471,981],[475,973],[480,966],[509,942]]
glass_frame_side   = [[551,938],[543,1039],[529,1139],[533,1142]] and notch [[480,1149],[488,1017],[495,1006],[532,968],[537,956],[538,940]]
C_pillar_edges     = [[527,1198],[549,1084],[568,937]] and [[550,1192],[562,1154],[573,1108],[601,933]]
```
### 7.2 Tail lamp (right)
```
lamp_outline_upper = [[365,681],[357,701],[358,707],[379,735],[399,755],[411,767],[423,773],[442,776],[513,778],[575,778],[654,775],[786,765],[814,761],[829,755],[838,747],[842,735],[847,688],[849,659],[847,655]]
lamp_lower_edge    = [[366,678],[633,669],[784,660],[844,656],[846,655]]
lamp_outline_side  = [[3155,656],[3136,692],[3106,740],[3102,748],[3102,755],[3105,759],[3111,762],[3184,773],[3250,778],[3272,777],[3282,774],[3309,744],[3336,707],[3338,701],[3338,679]]
inner_bezel        = [[374,683],[633,676],[836,662],[839,666],[832,737],[828,744],[820,751],[802,755],[759,760],[614,769],[467,769],[440,768],[426,765],[409,754],[366,704],[374,683]]
clear_strip_lines  = [[366,702],[633,695],[837,682]] and [[369,695],[633,687],[837,674]]
long_L_inner_edge  = [[373,708],[688,701],[699,705],[708,714],[720,753],[715,756]]
short_L_inner_edge = [[809,743],[806,747],[803,747],[795,716],[791,709],[787,706],[728,707]]
upper_field        = [[382,715],[389,719],[417,750],[426,755],[438,759],[581,760],[714,755]]
```
3D corners: inner tip (3338, 357, 702); inner bottom (3338, 366, 680); inner bend (3290, 411, 767); top (3250, 540, 778); outer top (3106,
835, 757); outer bottom (3155, 848, 656).
Light signature [MEAS PHOTO] H: one solid red bar 17-23 high along the bottom of the red field from |y| 370 to 818 (z 684-712 outside,
702-719 at the inner end), with two vertical red legs rising from it: outer leg |y| 797-817 up to z 746, second leg |y| 713-729 at the
top and 693-726 at the bottom, up to z 753. Between and inboard of the legs: dark red chambers (brake light above, dynamic turn
signal), with thin raised red outlines. Below the red field a clear/grey strip z 657-683. 118 LEDs per lamp [OFF] H S3.

### 7.3 Tail panel, ducktail, wing
```
ducktail_top_edge    = [[0,856],[161,854],[326,849],[487,841],[556,835],[558,833]]
ducktail_lower_edge  = [[0,828],[141,827],[292,823],[425,818],[553,810]]
ducktail_outboard    = [[562,834],[634,826],[712,814],[772,802],[836,787]] and [[561,811],[711,793],[779,782],[838,770]]
centre_panel_joint   = [[524,890],[534,890],[548,877],[553,866],[558,833],[556,814],[553,810],[556,806],[554,778]]
deck_rear_edge       = [[0,893],[492,890]]
mesh_strip_lower     = [[0,863],[251,860],[493,852]]
panel_bottom_edge    = [[0,683],[363,679],[365,680],[365,681]]
wing_outline_outer   = [[1,960],[182,957],[352,952],[493,943],[623,930],[650,925],[675,917],[745,888],[800,863],[803,860],[803,856],[787,839],[784,838],[683,896],[637,919],[624,923]]
wing_underside_struts = [[1,920],[202,917],[483,906],[488,904],[491,898],[495,842],[521,840],[531,841],[523,896],[525,900],[529,903],[591,898],[700,886]]
```
### 7.4 Rear grille, plate, bumper
```
grille_frame_outer = [[849,655],[848,515],[842,500],[830,494],[0,504]]
grille_mesh_field  = [[261,670],[607,659],[819,646],[822,643],[823,626],[820,516],[817,506],[808,503],[301,512],[0,514],[-291,512],[-811,504],[-818,508],[-821,518],[-823,628],[-822,643],[-819,646],[-607,659],[-261,670]]     # |y| 261 to 823 each side of the plate
plate_recess       = [[0,667],[253,665],[261,662],[263,655],[263,550],[262,544],[257,540],[0,541]]
bumper_crease      = [[899,238],[878,332],[855,404],[833,444],[822,455],[807,462],[789,465],[714,469],[505,476],[268,480],[0,482]]
grille_side_view   = [[3191,655],[3189,651],[3190,644],[3205,591],[3224,513],[3228,505],[3233,504],[3331,508],[3333,512],[3354,514],[3360,506],[3359,505],[3340,503],[3337,499],[3220,493],[3213,495],[3207,498],[3198,510],[3177,593],[3156,656]]
```
Rear mesh hexagons 40 x 22, column pitch 32.7, row pitch 60 (shift 30), trapezoid cells between [MEAS VEC] H.
Parking sensors: centres (|y| 247, z 460) and (|y| 790, z 443), outer ring 25, inner disc 16, body colour.

### 7.5 Exhaust trims, tailpipes, lower grille, diffuser
```
trim_outer_line   = [[913,221],[880,248],[870,259],[837,355],[816,400],[800,418],[779,427],[665,435],[542,436],[527,432],[516,425],[508,415],[501,399],[496,395],[263,400],[0,402]]
trim_ridge        = [[910,224],[854,252],[846,259],[839,273],[802,375],[790,393],[778,403],[755,409],[685,414],[588,417],[540,415],[527,410],[516,402],[509,390],[506,378],[502,316],[502,200],[498,141]]
trim_inner_line   = [[816,148],[826,161],[834,181],[832,248],[798,352],[788,374],[779,386],[762,395],[730,400],[646,404],[553,405],[542,403],[532,398],[525,389],[521,379],[516,317],[515,254],[517,221],[522,204],[540,167],[561,140]]
trim_face_opening = [[814,151],[823,167],[829,184],[827,223],[802,303],[782,350],[773,366],[758,375],[740,378],[667,383],[585,384],[572,382],[560,375],[553,365],[551,350],[549,284],[551,209],[556,177],[568,144]]
tailpipe_outer    = [[775,296],[771,310],[764,323],[740,345],[707,360],[671,364],[635,359],[606,345],[595,335],[587,322],[582,310],[580,298],[581,276],[585,262],[593,247],[605,233],[621,222],[639,213],[661,207],[684,205],[705,206],[725,211],[745,221],[759,232],[769,245],[775,258],[776,277],[775,296]]
tailpipe_inner    = [[614,295],[616,277],[628,260],[649,247],[672,240],[697,240],[720,248],[736,262],[743,278],[740,296],[728,314],[708,327],[684,333],[660,333],[637,325],[620,311],[614,295]]
shroud_opening    = [[593,332],[581,312],[576,290],[580,268],[591,246],[609,227],[631,214],[657,205],[685,201],[711,203],[737,212],[759,225],[773,241],[781,263],[781,286],[774,308],[760,327]]
trim_strips (z at the centre) = 407, 402, 397, 390, 381, 378; lower grille 339-376; lower strip 325-339
diffuser_lower_edge = [[477,162],[474,162],[472,159],[439,158],[431,157],[427,151],[419,127],[417,125],[411,125],[374,132],[364,163],[359,168],[352,170],[311,179],[266,185],[225,188],[180,188],[178,187],[174,174],[169,170],[163,140],[160,138],[153,138],[150,141],[144,169],[139,174],[133,187],[0,187]]
diffuser_side     = [[494,371],[492,332],[496,326],[496,318],[477,163]]
fin_inner         = [[150,301],[152,299],[153,294],[153,273],[154,203],[152,142]] , [[166,301],[163,296],[161,288],[161,211],[163,142]]
fin_outer         = [[386,298],[389,296],[389,291],[390,142]] , [[403,298],[399,295],[398,291],[398,203],[400,141]]
trim_side_view    = [[3376,429],[3373,436],[3367,439],[3313,433],[3293,429],[3284,424],[3263,406],[3149,266],[3126,244],[3114,236],[3042,221]] (top line), [[3041,148],[3084,164],[3117,179],[3158,206],[3207,242],[3219,256],[3291,358],[3312,387],[3317,392],[3325,397],[3337,400],[3388,405]] (inner line)
tailpipe_side_view = [[3291,358],[3344,365],[3357,363],[3362,357],[3364,338],[3359,312],[3347,282],[3332,255],[3314,233],[3305,227],[3295,223],[3279,219],[3189,206]]
```
Tailpipe: oval 196 wide x 160 high (outer rim), centre (|y| 678, z 284), rim plane raked: top at x 3357, bottom at x 3295. Inner pipe
130 x 95 oval, centred 6 lower and set back, held by 8 thin radial ribs. Diffuser: four fins at |y| 157 and |y| 395, tips at z 138 (inner)
and 125 (outer foot), rising to z 300; roof of the tunnel z 187 at the centre.

## 8. Three-dimensional feature curves [x, |y|, z] - build the surfaces on these

Built by pairing two views and checked against the third; residual 1-3 mm (H). Curves marked (P) take y from calibrated photos: +/-8 (M).

```
bonnet_front_edge (centre to the headlamp's outer corner) =
 [[-923,0,564],[-922,50,564],[-921,100,563],[-918,150,563],[-914,200,562],[-908,250,560],[-901,300,559],[-893,340,558],[-889,355,558],[-875,380,562],[-849,420,570],[-828,450,576],[-791,500,585],[-753,550,593],[-710,600,602],[-663,650,610],[-615,700,617],[-563,750,624],[-517,790,629],[-492,812,630]]
bonnet_rear_edge (centre to the A-pillar foot) =
 [[-35,0,837],[-34,50,838],[-32,100,837],[-27,150,837],[-21,200,837],[-13,250,837],[-2,300,836],[11,350,836],[26,400,835],[45,450,834],[67,500,833],[95,550,832],[130,600,831],[175,650,829],[238,700,828],[321,740,827],[418,760,829]]
bonnet_crease (grille shoulder to the A-pillar foot; sharp at the front, fading at the rear) =
 [[-789,492,596],[-750,507,619],[-700,526,642],[-650,544,664],[-600,561,684],[-550,577,703],[-500,593,720],[-450,608,734],[-400,622,747],[-350,636,758],[-300,649,768],[-250,661,777],[-200,672,785],[-150,683,792],[-100,693,798],[-50,702,803],[0,712,808],[50,721,812],[100,729,815],[150,737,818],[200,745,821],[250,752,823],[300,759,826],[345,764,827]]
fender_crest_and_door_shoulder (headlamp corner over the wheel, along the door, over the side blade) =
 [[-479,829,630],[-440,834,655],[-400,839,678],[-350,845,704],[-300,850,726],[-250,855,746],[-200,860,761],[-150,863,774],[-100,867,783],[-50,869,789],[0,871,790],[50,872,790],[100,874,788],[150,875,785],[200,876,780],[250,876,775],[300,877,769],[350,878,763],[400,878,757],[450,879,753],[500,880,749],[600,884,745],[700,888,745],[800,892,745],[900,895,744],[1000,899,743],[1100,902,742],[1200,905,741],[1300,908,740],[1400,910,739],[1500,912,737],[1600,914,734],[1690,915,732],[1720,916,731],[1800,917,728],[1900,918,724],[2000,920,720],[2100,922,716],[2130,923,714]]
bonnet_side_gap_front = [[-500,835,580],[-477,849,581],[-440,867,584],[-400,886,586],[-363,902,589],[-320,918,591],[-283,929,594],[-237,937,594]]
bonnet_side_gap_rear  = [[229,940,601],[300,937,602],[408,929,604]]
windscreen_side_edge  = [[326,720,828],[350,713,845],[400,699,879],[450,684,912],[500,669,945],[550,654,977],[600,639,1007],[650,623,1036],[700,608,1064],[750,592,1090],[800,574,1115]]
windscreen_header     = [[733,0,1166],[734,50,1166],[736,100,1165],[739,150,1164],[744,200,1162],[751,250,1160],[760,300,1157],[769,350,1154],[781,400,1150],[794,450,1145],[809,500,1139],[818,530,1134]]
side_glass_top_edge   = [[426,753,830],[450,746,847],[500,730,883],[550,715,917],[600,700,949],[650,685,980],[700,670,1009],[750,656,1036],[800,642,1061],[850,629,1083],[900,618,1101],[950,610,1115],[1000,604,1126],[1050,601,1133],[1100,598,1138],[1150,597,1141],[1200,597,1142],[1250,598,1142],[1300,599,1141],[1350,600,1138],[1400,603,1134],[1450,606,1129],[1500,609,1123],[1550,612,1117],[1600,616,1110],[1650,620,1102],[1700,624,1094],[1750,628,1085],[1800,633,1075],[1812,634,1073]]
beltline              = [[440,764,829],[500,767,832],[585,772,835],[650,774,838],[735,777,841],[800,778,843],[900,780,846],[1000,781,849],[1100,781,852],[1200,780,855],[1300,780,858],[1400,780,860],[1500,778,863],[1600,776,865],[1700,774,867],[1749,772,868]]
upper_blade_top_edge  = [[1815,634,1072],[1850,638,1064],[1900,643,1053],[1950,649,1041],[2000,655,1028],[2050,662,1015],[2100,668,1000],[2140,674,988],[2160,680,978],[2180,691,960],[2200,705,939],[2215,716,921],[2228,727,904]]
upper_blade_bottom_edge = [[1757,778,868],[1800,777,869],[1850,775,870],[1900,772,871],[1950,770,872],[2000,768,873],[2050,765,874],[2100,762,875],[2150,758,876],[2200,754,877],[2220,752,879]]
roof_rear_edge        = [[1860,0,1184],[1860,60,1183],[1859,120,1182],[1856,200,1178],[1852,300,1171],[1846,400,1161],[1838,489,1149]]
haunch_crest (ends down the corner at the tail lamp) = [[1993,853,809],[2100,853,816],[2200,855,823],[2300,857,833],[2400,860,843],[2442,861,847],[2521,862,852],[2595,862,854],[2673,862,853],[2746,861,848],[2811,858,841],[2890,853,827],[2966,847,811],[3043,840,792],[3064,838,785],[3081,840,771],[3118,845,719],[3154,850,656]]
haunch_top (highest line of the bulge; x and z H, y estimated: +/-20 up to x 2804, +/-40 behind it, end point H) = [[2442,805,850],[2540,805,860],[2638,805,864],[2721,803,864],[2804,798,861],[2940,770,850],[3078,690,838],[3217,585,832]]
ducktail_upper_edge   = [[3303,0,856],[3303,100,855],[3293,200,853],[3282,300,850],[3266,400,846],[3244,500,840],[3229,555,835],[3225,565,834],[3212,600,830],[3197,634,826],[3174,680,819],[3157,712,814],[3127,760,804],[3099,800,796],[3072,836,787]]
ducktail_lower_edge   = [[3314,0,828],[3312,100,828],[3304,200,826],[3292,300,823],[3275,400,819],[3252,500,813],[3240,553,810],[3237,561,811],[3207,634,803],[3167,711,793],[3125,780,782],[3095,838,770]]
door_front_gap (y partly P)      = [[426,753,829],[417,790,806],[409,835,779],[406,875,758],[406,900,720],[408,925,650],[410,929,604],[412,929,529],[418,927,430],[425,920,320],[433,913,208]]
door_rear_edge (P)               = [[1751,772,868],[1741,843,835],[1734,869,813],[1726,890,787],[1711,914,735],[1702,890,708],[1688,874,667],[1667,878,600],[1644,881,524],[1620,885,447],[1603,888,391],[1590,903,350],[1577,928,304],[1558,928,243]]
side_blade_front_edge (P)        = [[1711,915,733],[1689,940,671],[1670,966,606],[1643,968,520],[1620,961,448],[1597,951,370],[1586,942,330],[1575,934,297]]
door_upper_crease (y rear part P) = [[532,920,744],[625,917,735],[729,913,727],[900,909,716],[1142,903,703],[1400,893,685],[1682,879,665]]
door_lower_crease (y P)          = [[434,921,235],[466,926,249],[549,930,272],[613,931,281],[739,931,296],[913,922,314],[1091,912,333],[1196,908,343],[1359,901,360],[1519,891,376],[1597,886,384]]
door_bottom_gap (y P)            = [[367,922,203],[459,931,206],[800,933,216],[1242,933,230],[1421,930,236],[1558,928,243],[1886,926,251],[2260,924,266]]
sill_trim_outer_edge             = [[373,915,149],[519,923,152],[740,930,156],[961,939,159],[1180,946,162],[1390,949,166],[1591,949,168],[1699,944,169],[1889,938,171],[2089,930,173],[2258,922,174]]
rear_bumper_joint                = [[2878,954,629],[2928,949,633],[2971,937,637],[3021,919,642],[3065,901,646],[3103,882,650],[3150,855,655]]
tail_lamp_lower_edge             = [[3339,366,678],[3332,400,677],[3320,450,676],[3307,500,674],[3292,550,672],[3276,600,671],[3258,650,668],[3236,700,665],[3211,750,662],[3184,800,659],[3160,840,656]]
headlamp_lower_edge              = [[-798,546,487],[-758,600,488],[-717,650,492],[-673,700,495],[-624,750,499],[-570,800,503],[-537,827,505]]
headlamp_inner_edge              = [[-831,446,553],[-826,470,536],[-818,500,515],[-804,535,491]]
wing_leading_edge (nose line; the section is about 33 thick there) = [[3171,0,936],[3167,150,934],[3157,285,929],[3142,398,924],[3118,511,918],[3095,596,914],[3079,650,912],[3037,717,888],[2974,800,859]]
wing_trailing_edge               = [[3355,0,957],[3354,89,957],[3341,254,953],[3316,402,945],[3297,481,940],[3274,558,934],[3250,622,926],[3223,659,908],[3189,702,887],[3148,749,860],[3112,786,838]]
```

How the side works as a surface: below the shoulder the door turns under and becomes strongly WAISTED. The panel starts at |y| 929 at the
front gap and falls to |y| 880 at its rear edge, while the side blade starts 60-90 further out (|y| 940-969). The space between is the
engine air intake: opening width 0 at z 731, 60 at z 670, 85 at z 600-515, 75 at z 440, 60 at z 370, 0 at z 300, closed by a black
honeycomb mesh set back about 20-40 behind the blade's front edge. Below door_lower_crease the door flares out again to |y| 938-940 (z about 300).

Wing section at the centre: nose x 3171, z 936; upper surface (3176, 953), (3240, 950), (3315, 952), (3355, 959); lower surface (3171, 920),
(3255, 917), (3297, 928), (3318, 936), (3356, 955). Chord 184. A 13-20 wide flick runs along the trailing edge. At |y| 625-650 the blade
kinks down; the tips droop from z 926 to 838-859 and end in a flat cut from (2974, 800, 859) to (3112, 786, 838). Two struts at |y| 493-531,
base from (3127, 845) to (3224, 841), rear edge up to (3255, 917). [MEAS VEC] H, lower surface near the nose M.

## 9. Transverse sections (|y|, z), right half, listed from the centre line outwards and down

Points without a mark are H (from section 8 curves and the front/rear contours). "E" = interpolated surface point [EST] M. Between
listed points use smooth, slightly convex surfaces unless noted: bonnet between the centre and the crease is almost flat (crown 5-8);
between bonnet_crease and fender_crest it is a shallow concave valley (10-15 below the chord, deepest near the A-pillar foot,
fading out at the headlamp); between C-pillar edge and haunch top it is a deep concave sweep.

- **x = -800**: centre (0, 651); headlamp top / bonnet edge (488, 583)
- **x = -700**: centre (0, 692); bonnet crease (526, 642); headlamp top / bonnet edge (611, 603)
- **x = -600**: centre (0, 725); bonnet crease (561, 684); headlamp top / bonnet edge (714, 619)
- **x = -500**: centre (0, 752); bonnet crease (593, 720); headlamp top / bonnet edge (805, 630); bonnet side gap (835, 580)
- **x = -400**: centre (0, 775); bonnet crease (622, 747); shoulder / fender crest (839, 678); bonnet side gap (886, 586)
- **x = -200**: centre (0, 813); bonnet crease (672, 785); shoulder / fender crest (860, 761); fender flank (front contour) (908, 750); fender flank (925, 725); fender flank (936, 700); fender flank (941, 650); front arch lip (937, 620)
- **x = 0**: centre (0, 836); bonnet crease (712, 808); shoulder / fender crest (871, 790); fender flank (front contour) (908, 750); fender flank (925, 725); fender flank (936, 700); fender flank (941, 650); front arch lip (941, 677)
- **x = 200**: centre (0, 909); bonnet crease (745, 821); shoulder / fender crest (876, 780); fender flank (front contour) (908, 750); fender flank (925, 725); fender flank (936, 700); fender flank (941, 650); front arch lip (941, 622)
- **x = 300**: centre (0, 963); bonnet crease (759, 826); shoulder / fender crest (877, 769); fender flank (front contour) (908, 750); fender flank (925, 725); fender flank (936, 700); fender flank (941, 650); bonnet side gap (937, 602); front arch lip (941, 521)
- **x = 410**: centre (0, 1019); windscreen side edge (696, 886); side frame lip (749, 834); shoulder / fender crest (879, 756); sill gap (926, 204); sill trim outer edge (917, 150); sill bottom (906, 125)
- **x = 600**: centre (0, 1107); windscreen side edge (639, 1007); side frame lip (690, 965); side glass top (700, 949); side glass, bulge point E (748, 901); beltline (772, 836); shoulder / fender crest (884, 745); door upper crease (918, 737); door face, mid E (921, 508); door lower crease (931, 279); sill gap (932, 210); sill trim outer edge (926, 153); sill bottom (911, 126)
- **x = 800**: centre (0, 1185); windscreen side edge (574, 1115); side frame top (594, 1109); side frame lip (632, 1075); side glass top (642, 1061); side glass, bulge point E (722, 960); beltline (778, 843); shoulder / fender crest (892, 745); door upper crease (911, 722); door face, mid E (917, 512); door lower crease (928, 302); lower door bulge (931, 270); sill gap (933, 216); sill trim outer edge (932, 157); sill bottom (916, 127)
- **x = 1000**: centre (0, 1221); roof skin edge (537, 1176); side frame top (560, 1170); side frame lip (596, 1139); side glass top (604, 1126); side glass, bulge point E (705, 995); beltline (781, 849); shoulder / fender crest (899, 743); door upper crease (907, 711); door face, mid E (907, 517); door lower crease (917, 323); lower door bulge (935, 270); sill gap (933, 222); sill trim outer edge (940, 160); sill bottom (921, 128)
- **x = 1200**: centre (0, 1235); roof skin edge (525, 1196); side frame top (550, 1190); side frame lip (588, 1155); side glass top (597, 1142); side glass, bulge point E (701, 1006); beltline (780, 855); shoulder / fender crest (905, 741); door upper crease (901, 699); door face, mid E (899, 521); door lower crease (908, 343); lower door bulge (939, 270); sill gap (933, 229); sill trim outer edge (946, 162); sill bottom (926, 129)
- **x = 1400**: centre (0, 1233); roof skin edge (521, 1191); side frame top (550, 1185); side frame lip (594, 1146); side glass top (603, 1134); side glass, bulge point E (703, 1005); beltline (780, 860); shoulder / fender crest (910, 739); door upper crease (893, 685); door face, mid E (891, 525); door lower crease (898, 364); lower door bulge (940, 300); sill gap (930, 235); sill trim outer edge (949, 166); sill bottom (930, 130)
- **x = 1575**: centre (0, 1219); roof skin edge (522, 1178); side frame top (554, 1172); side frame lip (605, 1126); side glass top (614, 1113); side glass, bulge point E (707, 997); beltline (777, 865); shoulder / fender crest (913, 735); door upper crease (884, 673); door face, mid E (881, 527); door lower crease (887, 382); lower door bulge (940, 300); sill gap (928, 243); sill trim outer edge (949, 168); sill bottom (926, 131)
- **x = 1700**: centre (0, 1205); roof skin edge (524, 1163); side frame top (559, 1157); side frame lip (615, 1106); side glass top (624, 1094); side glass, bulge point E (711, 989); beltline (774, 867); shoulder / fender crest (915, 731); side blade widest (969, 580); sill gap (927, 246); sill trim outer edge (944, 169); sill bottom (924, 131)
- **x = 1850**: centre (0, 1184); glass-frame edge (529, 1144); C-pillar edge inner (535, 1141); C-pillar edge outer (564, 1134); upper blade top (638, 1064); upper blade bottom (775, 870); shoulder / fender crest (918, 726); side blade widest (965, 583); sill gap (926, 250); sill trim outer edge (939, 171); sill bottom (921, 132)
- **x = 2000**: centre (0, 1144); glass-frame edge (533, 1135); C-pillar edge inner (540, 1115); C-pillar edge outer (570, 1107); upper blade top (655, 1028); upper blade bottom (768, 873); shoulder / fender crest (920, 720); haunch crest (853, 809); side blade widest (955, 593); sill gap (925, 256); sill trim outer edge (934, 172); sill bottom (916, 133)
- **x = 2200**: centre (0, 1101); glass-frame edge (538, 1094); C-pillar edge inner (547, 1074); C-pillar edge outer (578, 1067); upper blade top (705, 939); upper blade bottom (754, 877); haunch crest (855, 823); sill gap (924, 264); sill trim outer edge (925, 174)
- **x = 2400**: centre (0, 1055); glass-frame edge (543, 1048); C-pillar edge inner (554, 1029); C-pillar edge outer (585, 1022); haunch crest (860, 843); rear arch lip (956, 609)
- **x = 2650**: centre (0, 990); C-pillar edge inner (562, 967); C-pillar edge outer (595, 960); haunch top (805, 864); haunch crest (862, 853); rear fender flank (rear contour) (894, 824); flank (920, 795); flank (941, 760); flank (953, 736); flank (957, 699); rear arch lip (956, 701)
- **x = 2900**: centre (0, 920); C-pillar edge inner (569, 900); C-pillar edge outer (604, 893); haunch top (778, 853); haunch crest (852, 825); rear arch lip (956, 610)
- **x = 3050**: haunch top (706, 840); haunch crest (839, 790)

Roof crown (use for every x between 800 and 1850, shift z so that the centre matches 4.1): z(y) - z(0) = 0, -3 (153), -12 (302), -26 (433), -39
(528), then the 8 wide roof ditch, -44 (545), -47 (552), -59 (567), -90 (597). [MEAS VEC] H.
Front bumper, x -970 to -580: loft between the grille/intake/lamp outlines of sections 6.2-6.6; the skin between grille and intake is a
flat, leaning-back body-colour face whose crease (bumper_crease) runs from the grille apex (-885, 499, 456) to the lamp's outer lower
corner (-554, 829, 493).
Rear bumper: widest step at z 482 (x 3436 at y 0); below it the face falls almost vertically to z 402. In plan it follows rear_bumper (5.2).

## 10. Details by zone (what the lines of sections 4-9 actually are)

### 10.1 Front
- Bumper cover: one body-colour part with wings, grille surround, winglets and tow cover; joint to the clamshell at z 579-595. H
- Singleframe mesh: black, gloss front edges, matt depth; "R8" badge at the upper car-right side of the mesh; two round parking
  sensors inside hexagons; a front plate holder (538 x 132, corner radius 12) for European cars. H [MEAS VEC], photo 70050, 70288.
- The three slits (6.5) are gloss-black blind inserts. H photo 70050.
- Lamp module order from the grille outward [OFF] H S8 70131: cornering/all-weather reflector, two square LED main-beam reflectors, laser
  module, slanted "second bar" (ambient light, glows BLUE when the laser is on, otherwise white DRL accent in photos), then the
  square low-beam lens (66 x 51 visible) and the outer DRL leg. Stepped, ribbed dark trim below the reflectors. Outer lens clear, bezel
  dark chrome/black ("dimmed"). 37 LEDs per lamp [OFF] S3. With the laser option the front turn signal runs dynamically
  through the DRL light guide in amber.
### 10.2 Sides
- Door: frame-free look, aluminium skin. Handle = flush body-colour bezel 237 x 55 (x 1397-1634, z 675-730) sitting in the undercut directly
  under the shoulder, with a dark grip opening 113 x 23 (x 1432-1545, z 695-718) and a small square lock touch pad behind it.
  From above it is invisible because the shoulder overhangs it. H [MEAS VEC], photos 70052, 70293.
- Black triangle (mirror-side fixed pane) at the front corner of the side glass, x 426-609, rear edge leaning from (609, 951) to (603, 916), then hidden behind the
  mirror down to the belt. H
- Trim strip along the beltline from the mirror triangle to the upper blade (light titanium/aluminium look on the launch car): a nearly horizontal
  shelf 25-28 wide in plan, from the door skin edge (beltline curve, |y| 781) in to the glass (|y| 754), only 5-6 high in side view. H [MEAS VEC], photo 70059.
- Upper side blade: flat sheet-like panel with a free front edge and black mesh behind it (about 8 proud [EST]); fuel flap in the RIGHT one only: ellipse 151 x 131
  on the surface, centre (1990, 713, 953), polished aluminium, two shallow horizontal ribs and "R8" lettering at its front-right, thin
  dark gap, dished ring around it. H [MEAS VEC + PHOTO], photo 70053. Capless filler neck behind it [OFF] H S6.
- Lower side blade: slightly convex panel, widest line at z about 580 (a soft horizontal break there), front edge about 6 thick, tip at the
  bottom; mesh behind it with stretched hexagons about 45 x 22 [EST from photo 70052] M.
- Mirror: short two-piece black foot on the door shoulder (|y| 820-886, z 769-823), housing 202 wide (|y| 822-1024), 123 high (z 825-948), about
  170 deep; cap (upper two thirds) matt aluminium look on the launch car, gloss carbon or body colour otherwise, lower third black; amber LED
  turn-signal strip 8-9 high just below the split line from |y| 830 to 1015. Glass faces
  rearward, raked in plan by 28 deg. Left and right housings differ: the left one stands 12 further out. H
- Sill: body-colour sill panel (z 165-205) under the door gap, then the projecting titanium/black/carbon trim blade; its rear part swells
  upward between x 1480 and 2140 (top z 222). H
### 10.3 Rear
- Engine lid = the glass itself with a wide black frit and black frame, hinged at the roof edge, opening from its rear edge (x 2719 at |y| 527
  to 2902 at the centre) on two gas struts. Fine copper-coloured heating lines (about 18, count M) follow the curve of the rear edge. H photo 70060, 74417.
- Black side frames with stepped slots flank the glass (rear view: glass_frame_side + notch); air passes there too. H
- Behind the glass: dark grey mesh panel with five bays, ribs at |y| 137-148 and 365-376. Real through-hexagons, 25 point to point across the car, 10.5 fore-aft;
  rows every 10.2 in x, columns every 18.7 in y with half-row offset. H [MEAS VEC].
- Painted deck, then a full-width black honeycomb strip under the wing that vents the engine bay, then the body-colour ducktail. H photo 70054.
- Fixed CFRP wing, gloss carbon twill, weave visible; the droop tips show a different weave direction; matt/black struts. H photo 70054, 70056.
- Third brake light: slim red LED strip 780 wide, 8-10 high, following the roof edge at the top of the engine-lid glass (z 1170 at the centre,
  1154 at |y| 390, x about 1915). H [MEAS PHOTO] 70090.
- Rear lamps wrap 235 round the corner (x 3102 to 3338); between them the concave tail panel with rings (centre) and "R8" (car's left). H
- Rear grille: gloss-black frame, matt mesh, a slim vertical red strip let into the frame's outer flank (|y| 835-840, z 510-647; reflector). M photo 70090 (clear on the left side).
- Exhaust trims: matt titanium C-shaped frames; inside a matt grey bucket, inside that the gloss-black oval tailpipe. Functional pipes. H photo 70055.
- Between them two gloss-black strips with a bright upper line, the lower honeycomb slot, a grey lip, and the black diffuser with four fins. H

### 10.4 Glass
Windscreen: laminated, clear-green, black frit border (20-35 at the sides, 60 at the bottom), camera/rain-sensor block behind the mirror, two
wipers parked under the bonnet edge. Side glass light green tint; the press cars have no privacy glass. Engine-lid glass: grey-green tint.
The cabin has its own small vertical rear window in the CFRP bulkhead, also heated; the engine bay lies between the two panes. [EST from photos] M.

## 11. Wheels, tyres, brakes

### 11.1 Wheel
| Item | Value | Tag |
|---|---|---|
| Design name | "20-inch milled aluminium wheels in 5-twin-spoke dynamic design" (AU sheet); "five-V dynamic design" (press kit); German: 5-Doppelspeichen-Dynamik | [OFF] H S5, S3 |
| Finishes (codes) | matt titanium look 52K (launch car: titanium-grey paint with bright-turned faces), gloss anthracite 52L (Kemora press car), galvano silver 52J | [OFF] H S5 |
| Size | front 8.5J x 20 ET42, rear 11J x 20 ET47 | [OFF] H S6 (same sizes for the facelift, S3 tyres) |
| Bolts | 5 on a 112 circle, bolt axes at radius 56.5, hole mouths about 33 diameter | [MEAS PHOTO] H |
| Flange outer diameter | 550 (radius 275), bright lip 264-275 | [MEAS PHOTO] H |
| Centre cap | 60 diameter, black, chrome ring edge, chrome Audi rings 45 wide | [MEAS PHOTO] H |
| Depth | front: cap face about 25 inboard of the flange plane; rear: about 50 | [MEAS PHOTO] M |
| Axial positions | front: flange plane abs(y) 938, cap face 913, wheel centre plane 817, hub face 859; rear: 947, 895, 797, 844 | [MEAS PHOTO + OFF ET] M |
| Marking | "Audi Sport" with rhombus lasered on the inner rim lip near the valve; valve at the bottom of one big window | [MEAS PHOTO] H |

Geometry of one 72-degree sector, front wheel, seen from OUTSIDE, wheel-plane coordinates [u, v] in mm (u to the right, v up, centre 0,0), taken from
the rectified and 5-fold averaged photo; repeat every 72 deg [MEAS PHOTO] H +/-1.5:
```
main_slot (between the twin spokes, open)   = [[-11,262],[-8,267],[33,267],[36,262],[34,220],[31,170],[26,110],[24,90],[21,83],[16,80],[-8,80],[-13,84],[-15,92],[-15,105],[-13,130],[-12,200]]
V_slot (narrow, left of the twin)           = [[-50,262],[-47,267],[-23,267],[-20,262],[-22,220],[-25,172],[-28,166],[-33,166],[-37,172],[-43,215]]
big_window (right of the twin)              = [[46,258],[50,263],[60,258],[100,246],[150,219],[190,186],[224,143],[226,139],[215,132],[170,110],[132,91],[125,86],[115,83],[97,83],[89,88],[84,97],[62,137],[45,164],[45,200]]
hub_triangle (hole)                         = [[46,133],[50,133],[53,129],[70,100],[82,78],[83,73],[79,69],[61,60],[56,61],[41,74],[39,79],[41,100],[42,126]]
bolt_hole (centre, radius)                  = [2.7, 56.5], 16
bright_turned_faces: left twin spoke between main_slot and V_slot from r 262 down to v 74 (width 10-13); right twin spoke between main_slot and big_window from r 262 down to v 163 (width 9-10); the V-spoke from r 262 down to v 150; the whole lip r 264-275
```
Spoke side walls slope: at the back the openings are 5-6 smaller on every side. Spokes are 35-45 deep [EST] M. The wheels are NOT mirrored: seen from
outside, left and right wheels show the same picture (V-slot counter-clockwise of its twin spoke) H photos 70048, 70092. The wheel in the
dimension drawing is a simplified version; use the arrays above.

### 11.2 Tyres
| | front | rear | Tag |
|---|---|---|---|
| Size | 245/30 ZR20 (90Y) XL | 305/30 ZR20 (103Y) XL | [OFF] size S3; (90Y) read on the tyre in photo 70052 H; rear index [REV] M michelin.co.uk fitment list for the 620 PS car |
| Outer diameter / section width | 655 / 248 | 691 / 313 | derived H |
| Loaded wheel-centre height | 316-317 | 329 | [MEAS PHOTO] M-H |
| Brand on the press cars | Pirelli P Zero with "RO1" Audi mark (Ascari blue studio and hall cars); Michelin "Pilot Sport Cup" (Kemora track car, presumably Cup 2); a German magazine test car wore Michelin Pilot Sport 4S | same | read on photos 70092, 70048, 70293 H; [REV] auto-motor-und-sport.de |
| Tread | four circumferential grooves: from the outside 63 shoulder, 9, 23 rib, 13, 29 rib, 13, 27 rib, 12, about 56 inner shoulder; shoulder sipes every 28-30 | four grooves 9 wide at 48 pitch, outer shoulder 70 | [MEAS PHOTO] M |

### 11.3 Brakes (performance: ceramic standard)
| | front | rear | Tag |
|---|---|---|---|
| Disc | 380 x 38, carbon-fibre ceramic, internally ventilated, cross-drilled, dark grey speckled; screwed to a black forged-aluminium bowl with about 10 bright bobbins | 356 x 32, same style | [OFF] H S3, S6; bobbins counted in S8 70151 M |
| Caliper | Brembo fixed, 6 pistons | Brembo fixed, 4 pistons, plus a separate black floating electric parking-brake caliper | [OFF] H S3, S6 |
| Colour | anthracite grey standard, red option (later also blue) | same | [OFF] H S3, S5 |
| Lettering | "Audi" + red rhombus + "ceramic", reading along the caliper | same | photo H |
| Position (right-hand wheel seen from outside, nose to the right) | behind the axle, clock 7:30 to 10:30 (x +109 to +209 at the bridge) | main caliper ahead of the axle, clock 1 to 3:30 (x 2446-2574); parking caliper behind the axle at 9 o'clock (x about 2813) | [MEAS S8 70138 + PHOTO] M |
| Disc centre plane | abs(y) 825 | abs(y) 812 | [MEAS S8 70138] M |

## 12. Body structure (Audi Space Frame) for the X-ray view

Official facts [OFF] H, S3 and S6: body-in-white 200 kg (Coupe): 79 % aluminium, 14 % CFRP. Three kinds of aluminium part: extruded sections, vacuum die-cast
NODES, sheet. The CFRP part set (S8 70121): rear bulkhead (made of 17 CFRP parts plus 2 castings and 2 extrusions), centre tunnel (3 pieces),
B-pillar inner, outer and upper, left and right. Joining: welding in stage 1, then after painting the CFRP parts are bonded, riveted and bolted.
Outer skin incl. doors and lids: aluminium sheet; bumper covers and trims plastic; side blades plastic or CFRP; wing CFRP. Luggage floor: aluminium sheet.
Colour code used by Audi: extrusion blue, casting red, sheet green, CFRP black carbon (S6 page 8-9; S8 70123 for the Spyder).

Layout to model (positions are [EST] M-L, fitted between the skin and the suspension points of section 13; shapes from S8 70119 and S6 p. 8-9):
| Member | Qty | Section | Path (x, abs(y), z) |
|---|---|---|---|
| Front longitudinal, lower | 2 | box 90 x 70 | (-780, 400, 230) to (+330, 380, 200) |
| Front longitudinal, upper | 2 | box 60 x 60 | (-640, 440, 470) to (+330, 480, 560) |
| Front bumper beam | 1 | curved box 110 high | (-830, 0, 400) to (-700, 600, 400) |
| Front diagonal braces to the cowl node | 2 | tube-like box 40 | (-640, 420, 520) to (+260, 650, 760) |
| Wheel-arch/fender rail | 2 | bent sheet strip | (-560, 720, 540) over (0, 760, 740) to (+280, 720, 780) |
| Radiator triangle brackets | 2 | small tube | around (-600, 720, 250-500) |
| Front suspension node | 2 | casting | around (0, 430, 160-460), carries the wishbone bushes |
| A-pillar foot node | 2 | large casting with a round hole | (+330, 690, 760) |
| Cowl arch and bulkhead | 1 | sheet and extrusion | (+330 to +420, 0-690, 250-800) |
| Windscreen pillar / roof rail | 2 | curved extrusion | follows windscreen_side_edge, then the roof ditch to (1836, 540, 1130) |
| Windscreen header, roof rear beam | 1 + 1 | sheet | under the roof at x 780 and x 1830 |
| Sill | 2 | sheet over extrusion 180 high x 150 | (+400, 860, 180) to (1650, 860, 190) |
| Tunnel | 1 | CFRP U-section 300 wide, 330 high | x 420 to 1650, y 0 |
| Seat cross-members, floor | 2 + 2 | extrusion, sheet | x about 800 and 1250, z 160 |
| Rear bulkhead with window opening | 1 | CFRP | x about 1650-1800, abs(y) < 700, z 200-1130, window abs(y) < 380, z 960-1110 |
| B-pillar outer | 2 | CFRP shell, tapering upward | (1560-1950, 800-880, 150-900) |
| Rear lower longitudinals | 2 | extrusions + castings | (1750, 520, 230) to (3180, 480, 420) |
| Rear suspension nodes | 2 | ribbed castings | around (2650, 430, 160-480) |
| Rear upper rails | 2 | extrusion | (1850, 560, 1100) to (2700, 520, 800) to (3150, 500, 760) |
| Rear shock tower node | 2 | casting with bolted tubes | (2673, 500, 770) |
| Engine-bay X-brace | 1 | cast/tube X, black | centre (2215, -25, about 960); ends (2017, 338), (2014, -340), (2600, 370), (2600, -375) in plan [MEAS VEC] H |
| Rear cross-beam and bumper beam | 1 + 1 | sheet, curved box | x about 3160 (z 760) and x 3250-3330 (z 420-520) |

## 13. Suspension, steering, driveline, cooling, fuel

### 13.1 Suspension
Double wishbones on all four wheels, forged aluminium arms, cast aluminium wheel carriers, coil springs over twin-tube dampers, tubular anti-roll bars [OFF] H S3, S6.
Performance: firmer sport suspension as standard, Audi magnetic ride optional (standard with the CFRP bar in Australia, S5). Optional front anti-roll bar with
a CFRP tube (wound, twill look, dark) and RED-ANODISED aluminium arms, minus 2 kg = 35 % [OFF] H. Magnetic ride: dampers with a cable at
the top eye, control unit J250 behind the right seat.
Front damper: aluminium body with a forged FORK at the bottom that straddles the drive shaft and bolts to the lower wishbone. Rear damper: eye
at the bottom, stands between the arms of the upper wishbone.

Joint coordinates, car's right side (mirror for the left), from the CAD top views (S8 70138, 70136) combined with calibrated 3/4 views
(70151, 70152, 70142) [MEAS] M, +/-15:
| Joint | Front (x, abs(y), z) | Rear (x, abs(y), z) |
|---|---|---|
| upper wishbone, front bush | (-108, 498, 411) | (2520, 515, 462) |
| upper wishbone, rear bush | (110, 500, 412) | (2889, 512, 415) |
| upper ball joint | (17, 715, 455) | (2656, 711, 484) |
| lower wishbone, front bush | (-260, 361, 167) | (2430, 399, 230) |
| lower wishbone, rear bush | (70, 363, 160) | (2872, 397, 164) |
| lower ball joint | (0, 745, 190) [EST] | (2650, 720, 190) [EST] |
| damper top eye | (40, 562, 690) | (2673, 499, 761) |
| damper bottom | fork bolt (-15, 645, 215) [EST] | eye (2612, 620, 420) [EST] |
| track-rod outer joint | (-150, 771, 275) | (2870, 700, 250) [EST] |
| track-rod inner joint | rack end (-126, 390, 262) | (2798, 392, 250) |
Effective arm lengths in the front/rear projection: front upper 220, lower 385; rear upper 200, lower 325. Upper arms are much shorter than lower ones, so
they gain negative camber in bump. Front spring: outer diameter 113 [MEAS] M; wire 12-13, 5-6 turns, about 190 between the seats [EST].
Anti-roll bars: front axis x -170, z 353, tube 42 (CFRP) between brackets at |y| 382-420, arms run rearward-outward to a drop link at (8, 522, 300);
rear axis x 2974, z about 560 [EST], tube 24 steel, brackets |y| 468, arms forward along |y| 581 to drop links at x 2773.
Camber is set by shims (1, 2, 3 mm) at the lower wishbone mounts, toe at the track rods [OFF] H S6.

### 13.2 Steering
Electromechanical rack, motor parallel to the rack with belt drive and ball screw [OFF] H S6. Rack axis at x -126, z about 262, AHEAD of the front axle; motor hangs
below-front of it. Ratio 15.7:1 constant [OFF] H S4, 2.25 turns lock to lock [REV] ams; optional dynamic steering 10.5:1 to 15.8:1, fixed about 14:1 in
Performance mode [OFF] H S3. Pinion top near (-15, -304, 378); column passes to the steering wheel centre at (835, -362, about 700) [MEAS] M, wheel
diameter 365 [REV]. Turning circle 11.2 m.

### 13.3 Driveline (plan positions [MEAS S8 70138] M-H)
Front final drive with electro-hydraulic multi-plate clutch: housing around (20, 0, 256), inner CV joints at |y| 136, z 256; front half-shafts 21 diameter to the wheel
centres. Torque tube (cast, ribbed, light grey) from x 250 to its rear mount at x 1016 (bolted cross-foot at |y| < 90, z 148). Prop shaft from (1048, 23, 220) to
(1745, 55, about 300), black, 55 diameter. Engine front face x 1915, seven-speed S tronic behind it to x 3261; rear output flanges |y| 319 at x 2664, half-shafts 30.
The front shaft runs through the engine's dry-sump bedplate [OFF] H S3.

### 13.4 Cooling
24.7 l coolant [OFF] S4. Three FRONT radiators [OFF] H S6 p. 38: a centre main radiator low behind the Singleframe (no fan, wide and flat, leaning) and two upright
side radiators behind the large side intakes, each with an electric fan; 36 mm aluminium pipes run back through the tunnel. Behind the
side blades sit two tall slim auxiliary radiators: right for the gearbox-oil circuit, left for the engine-oil circuit. Two plate-type oil/water coolers near the engine.
Sizes to model [EST from S6 p. 38-39] L: centre 620 x 230 x 40 at x -780, z 230-450; side 330 x 400 x 45 at |y| 520-780, x -640, z 230-600, turned 35 deg; rear 190 x 430
x 45 at |y| 760-850, x 1900-2000, z 330-760. Expansion tank with round cap at the front right of the engine bay: cap centre (2105, 308), 88 diameter [MEAS VEC] H.

### 13.5 Fuel
83 l [OFF] H S4. TWO L-shaped black plastic tanks, mirror images, between the cabin bulkhead and the engine: wide boxes across the car ahead of the engine,
legs reaching rearward beside it, joined by lines over the central gap for prop shaft and coolant pipes; the filler with its capless neck feeds the right tank [OFF] H S6 p. 33.
Box about x 1650-1900, |y| 120-620, z 170-480; legs to x 2150 [EST] L.

## 14. Underbody and aerodynamics
Almost fully panelled [OFF] H S3, S6 p. 17: (1) black plastic front panel from the splitter to x about 350 with two small diffusers that blow air through the front wheel wells to
the brakes; (2) light-grey metal-look centre panels between the axles, z about 125-130, bolted, with round plugs and a rib along each side; (3) black rear panel around the open sump and
gearbox with NACA ducts ahead of the rear axle for engine and gearbox, rising into the diffuser: roof z 187 at the exit, four fins (|y| 157 and 395), sides at |y| 477-497.
Engine intake air: from the rear openings and through two long ducts from the side blades [OFF] H S3. Hot air leaves through the full-width rear grille, the honeycomb
strip under the wing and the mesh panel behind the glass. Front intake air is ducted to the three radiators and leaves into the wheel wells and under the car.

## 15. Colours, materials and the recommended launch-press-car specification

### 15.1 Recommended car: the launch press car "IN R 8103" (photos A1813457-A1813469 and A1813447-A1813501) H
| Part | Finish | Hex start value for a PBR base colour | Tag |
|---|---|---|---|
| Body | Ascari blue metallic, LX5F / 9W9W (reserved for the coupe performance quattro at launch) | #12337D (metallic flake, clear coat; lit areas read #29549B, studio highlights #406499, shade #0D307A) | [OFF] name S3; [REV] code; [MEAS PHOTO] M |
| Side blades, upper blades, mirror caps | matt titanium/ice-silver look, fine roughened grain | #8A9197 (hall light reads #ABB4B9, studio #7E858C to #656E75), roughness 0.45, metallic 0.9 | [MEAS PHOTO] M |
| Splitter, corner wedges, sill trims, exhaust frames | matt titanium look (standard on the performance) | #A9ACAE, roughness 0.5, metallic 1; inner bucket #454D57 | [OFF] S3 finish; [MEAS PHOTO] M |
| Wheels | titanium grey paint with bright-turned faces | paint #3A3E43, roughness 0.45; turned faces #C9CCCF, roughness 0.2, metallic 1 | [MEAS PHOTO] M |
| Badges and rings | gloss black (option package) | #0B0B0C, clear coat | [OFF] S3 |
| Grilles, vane panels, slit inserts, diffuser strips | gloss black fronts, matt depth | #0A0B0C / #151617 | photo H |
| Wing | gloss carbon twill, about 3-4 weave pitch | #1B1D1F with weave | [OFF] S3 material; photo |
| Tailpipes | gloss black | #0C0C0D | [OFF] S3 |
| Calipers | anthracite grey, white/silver text, red rhombus #A3121F | #5B6067 | [OFF] S3 colour; photo |
| Number plate | white EU plate "IN R 8103"; for a neutral car use the black "Audi Sport" show plate of the hall set | | photo H |
Alternative: the Kemora grey press car (A1813681-A1813713): Kemora grey metallic LX7F / 8R8R, base #6F7F8D (reads #607484 to #8C929A), carbon blades, carbon splitter and sills,
black wheels with turned faces, red calipers, black badges.

### 15.2 Paint range [OFF names S3, S5; codes [REV] automotivetouchup.com 2020 and 2022 R8 lists; hex [EST]]
| Colour | Code | Hex | | Colour | Code | Hex |
|---|---|---|---|---|---|---|
| Ascari blue metallic | LX5F / 9W | #12337D | | Ibis white | LY9C / T9 | #F2F3F1 |
| Kemora grey metallic | LX7F / 8R | #6F7F8D | | Mythos black metallic | LY9T / 0E | #14161A |
| Vegas yellow | LZ1A / L1 | #F2B600 | | Daytona grey pearl | LZ7S / 6Y | #4A4D52 |
| Tango red metallic | LY3U / Y1 | #A3141B | | Suzuka grey metallic | LY7F / M1 | #D5D9DB |
| Ara blue crystal | LX5J / K6 | #2C5FA8 | | Florett silver metallic | LZ7G / L5 | #B9BEC2 |
The press kit speaks of eleven colours; ten are confirmed here. Dynamite red and camouflage green belong to the 2015 pre-facelift list; do not use them without a source. Side-blade options: ice silver metallic 6H0 (LX7W), Mythos black 6H6, gloss carbon 6H3; mirrors gloss carbon
6FQ or gloss black 6FJ; carbon exterior package 5L4; black badges 4ZP [OFF] H S5.

## 16. Badges, lettering, plates, sensors (all positions in the frame)

| Item | Qty | Size | Position | Finish | Tag |
|---|---|---|---|---|---|
| Four rings, bonnet | 1 | 188 wide, each ring 58-63 across, 8 raised | y -94 to +94, x -904 to -849, lying on the bonnet, z 586-625 | gloss black or chrome | [MEAS VEC] H |
| Four rings, tail | 1 | 202 wide, 61 high | y -100 to +101, z 721-782, on the sloping tail panel, x about 3330-3365 | same | [MEAS VEC] H |
| "R8" with red rhombus, front grille | 1 | 73 x 28 | car's RIGHT: y 289 to 362, z 452-480, on the mesh | black letters, red parallelogram | [MEAS VEC] H |
| "R8" with red rhombus, tail | 1 | 87 x 29 | car's LEFT: y -339 to -252, z 716-745 | black or chrome letters, red parallelogram | [MEAS VEC] H |
| "V10", front fender (part of the clamshell) | 2 | 78 x 19 | x 296-374, z 696-715, abs(y) 903; reads left to right on both sides | gloss black or chrome, raised | [MEAS PHOTO] H |
| "R8" on the fuel flap | 1 | about 45 x 15 | right upper blade, front half of the flap | engraved/embossed | photo M |
| Wheel caps | 4 | 60 | wheel centres | chrome rings on black | H |
| "Audi Sport" on the rims | 4 | about 60 x 8 | inner lip | lasered grey | photo H |
| "Audi (rhombus) ceramic" | 4 | about 130 long | calipers | white + red | photo H |
| Handle and lock pads | 2 | | see 10.2 | body colour | H |
| Front plate holder | 1 | 538 x 132 | y +/-269, z 330-462, face leaning (-992 bottom, -983 top) | black, EU plate 520 x 110 | [MEAS VEC] H |
| Rear plate recess | 1 | 526 x 128 | y +/-263, z 539-667 | black frame in the grille | [MEAS VEC] H |
| Parking sensors front | 4 | 17 (grille), 11 x 16 (intakes) | (abs(y) 320, z 400), (abs(y) 779, z 435) | black | [MEAS VEC] H |
| Parking sensors rear | 4 | 25 / 16 | (abs(y) 247, z 460), (abs(y) 790, z 443) | body colour | [MEAS VEC] H |
| Reversing camera | 1 | | in the lip above the rear plate, y 0, z about 676 | black | photo 70090 M |
There is no "performance" or "quattro" lettering on the outside of the European car H (photos S7).

## 17. Opening panels and gaps

| Gap | Width | Note | Tag |
|---|---|---|---|
| Door front | 3.1 (upper) to 3.6 (lower) | runs into the A-pillar foot | [MEAS PHOTO] M |
| Door rear, door to roof frame | 2.8-3.4 | | [MEAS PHOTO] M |
| Door to sill | 2.2 visible | | [MEAS PHOTO] M |
| Clamshell to bumper (ahead of the wheel) | 5.6 | widest gap, dark | [MEAS PHOTO] M |
| Clamshell to lower fender (behind the wheel) | 4.8 | | [MEAS PHOTO] M |
| Rear bumper to quarter panel, quarter lower joint | 1.6-2 | fixed "zero" joints | [MEAS PHOTO] M |
| Headlamp, tail lamp, blades to body | about 2.5-3 | black seal visible round the blades | [EST] M |
| Engine lid to body | about 4 | hidden by black frames | [EST] L |
Opening parts: front clamshell (rear hinge, two gas struts), two doors (front hinge, conventional swing), engine lid (front hinge, two gas struts), fuel flap. The wing is
fixed. Under the clamshell: carpeted 112 l tub, black plastic covers over the wheelhouses.

## 18. Complete part list (exterior and chassis)

Quantity = per car. "Sec." = where the geometry is.

### 18.1 Body skin and trim
| id | Part | Qty | What it is, in plain English | Sec. |
|---|---|---|---|---|
| front-bumper-cover | Front bumper cover | 1 | The painted plastic nose that carries the grille, the side intakes and the splitter. | 6 |
| grille-mesh-front | Singleframe grille mesh | 1 | The big black honeycomb that lets cooling air through to the centre radiator. | 6.3 |
| grille-surround | Grille surround | 1 | The body-colour frame around the mesh; the facelift car has no chrome ring here. | 6.3 |
| slit-insert | Bonnet slit inserts | 3 | Three flat black slots under the bonnet edge, a nod to the 1984 Sport quattro. | 6.5 |
| intake-mesh-front | Side intake mesh | 2 | Black honeycomb in the outer intakes, feeding the two side radiators. | 6.4 |
| winglet | Front winglet | 2 | The upright painted blade that splits each side intake in two. | 6.4 |
| outer-slot-mesh | Outer slot mesh | 2 | The narrow black slot outboard of the winglet, next to the wheel arch. | 6.4 |
| splitter | Front splitter blade | 1 | The full-width titanium-look lip that presses the nose down at speed. | 6.6 |
| corner-wedge | Splitter corner wedge | 2 | The light silver flap under each end of the splitter. | 6.6 |
| wheel-deflector | Front wheel deflector | 2 | A small black fin ahead of each front tyre that steers air round it. | 4.4 |
| tow-cover-front | Front tow-eye cover | 1 | A small painted lid, on the car's right only, hiding the towing thread. | 6.6 |
| lamp-vane-panel | Headlamp vane panel | 2 | The black triangular panel with three fins between lamp and grille. | 6.2 |
| front-lid | Front clamshell lid | 1 | The one-piece aluminium bonnet including both fender tops; it opens at the front over the luggage tub. | 4.5, 8 |
| lid-strut-front | Front lid gas strut | 2 | Gas springs that hold the clamshell open. | 17 |
| fender-lower | Lower front fender | 2 | The fixed piece of skin behind the front wheel, below the clamshell's edge. | 4.5 |
| wheel-liner-front | Front wheel-arch liner | 2 | The black plastic shell inside the front wheel arch, with openings for brake air. | 14 |
| windscreen | Windscreen | 1 | Laminated glass with a black printed border. | 5.2, 8 |
| wiper | Wiper arm and blade | 2 | The two wipers, parked in the gutter behind the bonnet edge. | 10.4 |
| cowl-panel | Cowl panel | 1 | The black gutter between bonnet and windscreen that hides the wipers and takes in cabin air. | 4.1 |
| roof-skin | Roof skin | 1 | The painted aluminium roof sheet between the two roof ditches. | 9 |
| roof-frame-outer | Side roof frame | 2 | The painted arch from the bonnet over the side window to the rear quarter. | 9 |
| door-skin | Door skin | 2 | The aluminium door panel, pulled in at the waist to feed air to the side intake. | 8 |
| door-handle | Door handle | 2 | A flush pocket hidden under the shoulder line; you reach in from below. | 10.2 |
| lock-pad | Lock touch pad | 2 | A small square you touch to lock the car. | 10.2 |
| mirror-foot | Mirror foot | 2 | The black arm that carries the mirror on the door. | 10.2 |
| mirror-housing | Mirror housing | 2 | The aerodynamic shell of the mirror, black below and trim colour above. | 5.2, 10.2 |
| mirror-glass | Mirror glass | 2 | The heated, self-dimming mirror. | 5.2 |
| mirror-indicator | Mirror turn signal | 2 | A thin amber LED strip along the mirror's split line. | 10.2 |
| side-glass | Door glass | 2 | The drop window. | 4.6 |
| corner-pane | Front corner triangle | 2 | The small fixed black pane at the mirror. | 10.2 |
| quarter-glass | Rear quarter glass | 2 | The small fixed pane behind the B-pillar band. | 4.6 |
| belt-trim | Beltline trim strip | 2 | The metal-look shelf along the bottom of the side window. | 10.2 |
| upper-blade | Upper side blade | 2 | The metal panel behind the side window, with an air slot at its front edge. | 4.6, 8 |
| upper-blade-mesh | Upper intake mesh | 2 | Honeycomb guarding the slot ahead of the upper blade. | 10.2 |
| fuel-flap | Fuel flap | 1 | The oval polished "R8" cover over the filler, on the right side only. | 5.2, 10.2 |
| side-blade | Lower side blade | 2 | The R8's trademark panel; air for the engine and rear coolers enters behind it. | 4.7, 8 |
| side-intake-mesh | Side intake mesh | 2 | Honeycomb between the door's rear edge and the blade. | 8 |
| rear-quarter | Rear quarter panel | 2 | The painted hip over the rear wheel, up to the roof. | 8, 9 |
| sill-panel | Sill panel | 2 | The painted strip under the door. | 4.9 |
| sill-trim | Sill trim blade | 2 | The titanium-look side skirt that carries the splitter line along the car. | 4.9 |
| engine-lid | Engine lid glass | 1 | The heated glass over the engine; it is also the lid, hinged at the roof edge. | 5.2, 10.3 |
| engine-lid-strut | Engine lid gas strut | 2 | Gas springs that hold the engine lid open. | 10.3 |
| glass-side-frame | Engine-lid side frame | 2 | Black louvred frames beside the glass that let hot air out. | 7.1 |
| rear-mesh-panel | Rear mesh panel | 1 | Five bays of real honeycomb behind the glass that vent the engine bay. | 5.2 |
| rear-deck | Rear deck | 1 | The painted panel between the mesh and the wing. | 4.3 |
| deck-vent | Under-wing vent strip | 1 | A full-width honeycomb vent hidden below the wing. | 4.3 |
| ducktail | Ducktail lip | 1 | The painted edge at the end of the body, in three parts across the car. | 7.3 |
| tail-panel | Tail panel | 1 | The hollow painted face between the lamps, with rings and R8 badge. | 4.3 |
| rear-wing | Rear wing blade | 1 | The fixed carbon wing with drooped tips; with the diffuser it makes up to 100 kg of rear downforce. | 5.2, 7.3, 8 |
| wing-strut | Wing strut | 2 | The carbon legs that carry the wing. | 7.3, 8 |
| rear-bumper-cover | Rear bumper cover | 1 | The painted lower tail, joined to the hips without a visible step. | 7.4 |
| rear-grille | Rear grille | 1 | The full-width honeycomb that lets hot air leave the engine bay. | 7.4 |
| rear-grille-frame | Rear grille frame | 1 | Its gloss-black frame, reaching round the corners. | 7.4 |
| reflector-rear | Rear reflector strip | 2 | A slim red reflector in the frame's outer edge. | 10.3 |
| plate-holder | Number-plate holder | 2 | Front and rear frames for the number plate. | 16 |
| exhaust-frame | Exhaust frame | 2 | The titanium-look bracket round each tailpipe. | 7.5 |
| tailpipe | Tailpipe | 2 | The big gloss-black oval, with a second pipe held inside by eight ribs. | 7.5 |
| rear-lower-grille | Lower rear grille | 1 | A thin honeycomb slot between the exhaust frames. | 7.5 |
| rear-trim-strip | Rear trim strip | 2 | Two gloss-black bars above and below that slot. | 7.5 |
| diffuser | Diffuser | 1 | The rising black floor at the tail that sucks the car down. | 7.5, 14 |
| diffuser-fin | Diffuser fin | 4 | Vertical fins that keep the air under the car straight. | 7.5 |
| wheel-liner-rear | Rear wheel-arch liner | 2 | The black shell inside the rear wheel arch. | 14 |

### 18.2 Lights, badges, sensors
| id | Part | Qty | What it is | Sec. |
|---|---|---|---|---|
| headlamp-lens | Headlamp lens | 2 | The clear outer cover of the headlamp. | 6.2 |
| headlamp-housing | Headlamp housing | 2 | The black box behind it with bezel and cooling. | 10.1 |
| drl-guide | Daytime light guide | 2 | The white L-shaped bar, which also flashes amber as turn signal. | 6.2 |
| lamp-second-bar | Ambient light fin | 2 | The slanted second bar; it glows blue when the laser is on. | 6.2 |
| low-beam-module | LED low beam | 2 | The square lens that lights the road ahead. | 6.2 |
| high-beam-module | LED main beam | 2 | Two reflector chambers beside the grille side of the lamp. | 6.2 |
| laser-module | Laser spot | 2 | A laser-pumped lamp that doubles the main-beam range. | 10.1 |
| cornering-light | Cornering light | 2 | The innermost reflector, lighting the inside of a bend. | 10.1 |
| tail-lamp | Tail lamp | 2 | The wrap-round red lamp with 118 LEDs and two upright bars. | 7.2 |
| third-brake-light | High brake light | 1 | The thin red strip under the roof's rear edge. | 10.3 |
| rings-front, rings-rear | Audi rings | 2 | The four-ring emblem on the bonnet and on the tail. | 16 |
| r8-badge | R8 badge | 2 | Grille and tail lettering with the red rhombus. | 16 |
| v10-badge | V10 badge | 2 | Lettering on the fender top. | 16 |
| pdc-sensor | Parking sensor | 8 | Ultrasonic eyes in the grilles and the rear bumper. | 16 |
| rear-camera | Reversing camera | 1 | Hidden above the rear number plate. | 16 |

### 18.3 Wheels and brakes
| id | Part | Qty | What it is | Sec. |
|---|---|---|---|---|
| wheel-front, wheel-rear | Forged and milled 20-inch wheel | 2 + 2 | The five-twin-spoke wheel, 8.5 inches wide in front and 11 behind. | 11.1 |
| tyre-front, tyre-rear | Tyre | 2 + 2 | 245/30 ZR20 in front, 305/30 ZR20 behind. | 11.2 |
| wheel-bolt | Wheel bolt | 20 | Five bolts per wheel on a 112 mm circle. | 11.1 |
| wheel-cap | Wheel cap | 4 | The black cap with the rings. | 11.1 |
| tyre-valve | Valve and pressure sensor | 4 | Filler valve with the pressure sensor behind it. | 11.1 |
| brake-disc-front | Front brake disc | 2 | A 380 mm carbon-ceramic disc, drilled and hollow for cooling. | 11.3 |
| brake-disc-rear | Rear brake disc | 2 | A 356 mm carbon-ceramic disc. | 11.3 |
| disc-bell | Disc bowl | 4 | The forged aluminium centre that joins disc and hub. | 11.3 |
| caliper-front | Front caliper | 2 | Six pistons squeeze the front disc. | 11.3 |
| caliper-rear | Rear caliper | 2 | Four pistons squeeze the rear disc. | 11.3 |
| parking-caliper | Parking-brake caliper | 2 | A small electric caliper that holds the parked car. | 11.3 |

### 18.4 Body structure
| id | Part | Qty | What it is | Sec. |
|---|---|---|---|---|
| asf-front | Front frame module | 1 | Aluminium beams and castings that carry the front axle and absorb a crash. | 12 |
| asf-nodes | Cast nodes | about 12 | Ribbed castings where beams meet and suspension bolts on. | 12 |
| asf-roof | Roof frame | 1 | The curved pillars and rails around the cabin. | 12 |
| asf-floor | Floor and sills | 1 | Aluminium sheet floor between strong sill beams. | 12 |
| cfrp-tunnel | Carbon tunnel | 1 | The stiff spine down the middle of the cabin. | 12 |
| cfrp-bulkhead | Carbon rear wall | 1 | The wall between seats and engine. | 12 |
| cfrp-b-pillar | Carbon B-pillar | 2 | Three-piece carbon posts behind the doors. | 12 |
| asf-rear | Rear frame module | 1 | The aluminium cage around engine, gearbox and rear axle. | 12 |
| x-brace | Engine-bay X-brace | 1 | A black cross over the engine that ties the four corners together. | 5.2, 12 |
| bumper-beam | Bumper beams | 2 | Curved aluminium bars behind the bumper covers. | 12 |

### 18.5 Suspension, steering, driveline
| id | Part | Qty | What it is | Sec. |
|---|---|---|---|---|
| wishbone-upper-front, -rear | Upper wishbone | 4 | The short forged arm above the wheel hub. | 13.1 |
| wishbone-lower-front, -rear | Lower wishbone | 4 | The long forged arm that carries the car's weight. | 13.1 |
| wheel-carrier | Wheel carrier | 4 | The casting that holds wheel bearing and brake. | 13.1 |
| wheel-hub | Hub and bearing | 4 | The turning part the wheel bolts to. | 13.1 |
| damper-front | Front spring and damper | 2 | Spring strut whose forked foot straddles the drive shaft. | 13.1 |
| damper-rear | Rear spring and damper | 2 | Spring strut standing between the arms of the upper wishbone. | 13.1 |
| arb-front | Front anti-roll bar | 1 | A carbon tube with red aluminium arms that keeps the nose level in bends. | 13.1 |
| arb-rear | Rear anti-roll bar | 1 | A steel tube doing the same at the back. | 13.1 |
| drop-link | Drop link | 4 | Short rods between anti-roll bar and suspension. | 13.1 |
| track-rod-rear | Rear track rod | 2 | Sets and holds the rear wheels' direction. | 13.1 |
| steering-rack | Steering rack with motor | 1 | Moves the front wheels, helped by an electric motor and belt. | 13.2 |
| tie-rod | Tie rod | 2 | Links the rack to the front wheel carriers. | 13.2 |
| rack-boot | Rack boot | 2 | Rubber bellows that keep dirt off the rack. | 13.2 |
| steering-column | Steering column | 1 | Shaft with two joints from the wheel to the rack. | 13.2 |
| front-diff | Front final drive | 1 | Splits drive between the front wheels and holds the quattro clutch. | 13.3 |
| torque-tube | Torque tube | 1 | A ribbed casting that carries the shaft from the front drive to mid-car. | 13.3 |
| prop-shaft | Propeller shaft | 1 | The black tube bringing drive forward from the engine. | 13.3 |
| half-shaft | Drive shaft | 4 | Shafts with rubber-booted joints that drive each wheel. | 13.3 |

### 18.6 Cooling, fuel, underbody
| id | Part | Qty | What it is | Sec. |
|---|---|---|---|---|
| radiator-main | Main radiator | 1 | Low and wide behind the grille, cooled only by the airstream. | 13.4 |
| radiator-side | Side radiator | 2 | Upright radiators behind the side intakes. | 13.4 |
| radiator-fan | Radiator fan | 2 | Electric fans on the side radiators. | 13.4 |
| radiator-rear | Rear auxiliary radiator | 2 | Tall slim coolers behind the side blades, right for gearbox oil and left for engine oil. | 13.4 |
| coolant-pipes | Coolant pipes | 2 | 36 mm aluminium pipes through the tunnel to the front. | 13.4 |
| expansion-tank | Coolant expansion tank | 1 | The round-capped tank at the front of the engine bay. | 13.4 |
| oil-cooler-plate | Plate oil cooler | 2 | Small stacks that pass oil heat to the coolant. | 13.4 |
| fuel-tank | Fuel tank | 2 | L-shaped tanks left and right ahead of the engine, 83 litres together. | 13.5 |
| fuel-neck | Filler neck | 1 | The capless filler behind the R8 flap. | 13.5 |
| underbody-front | Front underbody panel | 1 | A smooth black panel with two small diffusers for the brakes. | 14 |
| underbody-centre | Centre underbody panels | 1 set | Smooth plates under the cabin and tunnel. | 14 |
| underbody-rear | Rear underbody panel | 1 | A black panel with cooling ducts that becomes the diffuser. | 14 |
| naca-duct | NACA duct | 2 | Shallow scoops that feed air to engine and gearbox without drag. | 14 |

## 19. Reference images (private folder, never copy into the repository)

Folder: `(private reference folder)/audi-r8/exterior/` (150 files; INDEX.md lists view, pixels, source, licence).

| View | Best file | Pixels | Use |
|---|---|---|---|
| All four orthographic views, in mm | drawing-official-vector-mm.json; drawing-official-side-mm.svg, -front-mm.svg, -rear-mm.svg, -top-mm.svg | vector | trace directly; in the SVGs 1 unit = 1 mm and the vertical axis is negated |
| Same, original | drawing-official-dimensions-r8-coupe-performance-1448.pdf | vector A4 | printed dimensions |
| Side | side-right-ascari-hall__audi-A1813501-70092.jpg | 4961 x 3720 | camera in 2.3, scale at the door plane 0.836 px/mm |
| Front | front-dead-on-ascari-hall__audi-A1813498-70089.jpg ; front-dead-on-kemora-static__audi-A1813695-70286.jpg | 4961 x 3720 ; 4961 x 3308 | camera in 2.3; the Kemora one has no number plate, so the whole grille is visible |
| Rear | rear-dead-on-ascari-hall__audi-A1813499-70090.jpg | 4961 x 3720 | camera in 2.3 |
| Top | top-quattro-drivetrain-ghost-performance__audi-A1813545-70136.jpg | 3507 x 2480 | CAD render, camera 19 m above, 1.36 mm/px at z 316 |
| High 3/4 | top-high-front34-ascari-studio__audi-A1813468-70059.jpg ; top-high-rear34-ascari-studio__audi-A1813469-70060.jpg | 4961 x 3720 | surfaces, engine lid, mesh |
| Front 3/4 | front34-right-ascari-studio__audi-A1813466-70057.jpg | 4961 x 3719 | door recess, intake, camera in 2.3 |
| Rear 3/4 | rear34-left-ascari-studio__audi-A1813467-70058.jpg | 4961 x 3719 | wing, exhaust, grille |
| Headlamp, intakes | detail-headlamp-intake-right-ascari (70051), detail-front-corner-intake-kemora (70287), detail-headlamp-LED-laser-exploded-labelled (70131) | 4961 ; 3499 | |
| Grille, slits, badges | detail-grille-slots-rings-badge-ascari (70050), detail-grille-honeycomb-R8-badge-kemora (70288), detail-V10-fender-badge-kemora (70289) | 4961 | |
| Side blades, handle, sill | detail-sill-blade-door-right-ascari (70052), detail-carbon-sideblade-kemora (70293), detail-upper-blade-fuel-filler-ascari (70053) | 4961 | |
| Mirror, wheel | detail-mirror-LEFT-V10-badge-ascari (70049), detail-front-wheel-fender-LEFT-ascari (70048), derived-wheel-front/rear-rectified (2 px per mm, true face-on) | 4961 ; 1200 | |
| Tail | detail-tail-lamp-LEFT-grille-wing-ascari (70056), detail-rear-wing-tail-corner-ascari (70054), detail-tailpipe-LEFT-rear-bumper-ascari (70055) | 4961 | |
| Engine lid open | detail-engine-bay-carbon-cover-ascari (74417) | 4961 x 3307 | |
| Structure | xray-ASF-spaceframe-coupe-bare (70119), xray-ASF-CFRP-parts-exploded (70121), ssp-page-body-ASF-materials (colour coded) | 3507 | |
| Chassis | xray-drivetrain-top-performance (70138), chassis-front-axle-CFRP-antirollbar-performance-front34 / -rear34 (70151, 70152), xray-coupe-performance-magnetic-ride-ghost-rear34 (70142), ssp-page-front-axle / rear-axle-labelled, -front-radiators, -underbody-panels | 3507 ; 300 dpi | |
| Proof that sections 4-8 fit the real car | derived-overlay-3Dcurves-on-side / front / rear / front34 / high.jpg | up to 4050 px | the arrays of this file drawn over five press photos |
| Free licence | 16 commons-*.jpg | up to 5664 | two of them (NO-FIXED-WING) lack the wing; US cars have side markers |

Blueprint sites were checked: the-blueprints.com sells a drawing of the same variant (preview 1280 x 905, watermarked, no wing in its plan view); getoutlines.com only has
the 2015 pre-facelift car. Neither is as good as Audi's own vector drawing, so nothing here is measured from them.

## 20. Gaps and estimates (read before trusting a number)

Solid (+/-2-5 mm): everything marked [MEAS VEC], i.e. all outlines in sections 4-7, the 3D curves of section 8 without a (P), wheel flange size, spoke pattern.
Fair (+/-5-15 mm): door waist and rear edge, side-blade front edge, sill widths, wheel centre heights, tyre positions, suspension joints (+/-15).
Weak:
1. Surface curvature BETWEEN the curves is not measured anywhere (no scan, no section drawing). Points marked E and the "valley 10-15 deep" on the bonnet are judged from reflections in
   photos. Check against the high 3/4 photos.
2. The concave area between C-pillar, haunch and wing tip, and the y of haunch_top behind x 2800, +/-40.
3. Depth of recesses: grille mesh depth, slit depth, door-handle pocket, exhaust bucket, intake mesh set-back: estimates.
4. Space-frame member positions (section 12) are fitted by eye between skin and joints; the official render could not be calibrated well (residual about 25 mm on six points).
5. Radiator, fuel-tank and underbody-panel sizes: shapes are official, sizes are estimates. Ground clearance (110) comes from one Australian listing only.
6. Lower ball joints, damper feet, rear track rod outer joint, rear anti-roll-bar height: estimates.
7. Paint hex values are read from lit photos or judged; Audi publishes none. Glass tint is judged from photos.
8. Tyre tread and rib widths are from oblique photos; the rear load index (103Y) comes from Michelin's fitment list, not from a tyre in a photo.
9. The CFRP front anti-roll bar and magnetic ride are OPTIONS in Germany; the launch illustrations show both. Steel springs with the passive sport suspension are standard.
10. The studio photo A1813457/A1813458/A1813464/A1813465 are easy to misread as right-hand details; they show the car's LEFT side.

Contradictions found and how they were settled:
| Topic | Sources | Decision |
|---|---|---|
| Overhang angles "front 17.2 / rear 8.5" | S4 prints it so | swapped labels: the geometry gives about 9 front, 17-18 rear |
| Track in the drawing vs. printed | drawn 1633 / 1585, printed 1645 / 1599 | printed values |
| Rear wheel size in the drawing | same circle as the front | photo: rear 691, centre z 329 |
| Tank volume | 73 l (US 2017 text) vs 83 l (2019 German sheet) | 83 l for the performance [M] |
| Drag | 0.36 performance (S3), 0.35 for the 570 PS car (S4) | 0.36 |
| Kerb weight | 1595 / 1660 / 1670 | see section 3 |
| Bonnet shut line | visible crease on the bonnet looks like a gap | it is a crease; the lid is a clamshell |
