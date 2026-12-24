# LEXUS LFA (LFA10, 2010-2012) - SUPPLEMENT 2: BODY SURFACE DEFINITION (SECTIONS, ELEVATIONS, DISPUTED EXTERIOR FEATURES)

Status: complete for this run (research and verification only; no synthesis). Date 2026-10-25.

## Conventions

- Units mm, kg, degrees. Vehicle frame (OEM body grid): origin on the ground plane, on the car's centre plane, directly
  below the FRONT axle centreline; +X rearward (rear axle x = +2605, nose x = -940, tail x = +3565), +Y to the car's
  RIGHT (driver's right), +Z up. Kerb weight, standard ride height. LHD car described; RHD notes where they differ.
  Symmetric items are given as |y| (half-width) or y = +/-value.
- Tags: [OFF] Lexus/Toyota (manual, supplement, brochure, press kit, official photo, Toyota EPC artwork); [REV] review /
  forum / auction / parts reseller; [MEAS] measured by me from an image or derived (method or arithmetic shown);
  [MEAS-OFF] measured by me on the OFFICIAL dimensioned drawing (OM77021U p.108); [EST] engineering estimate (basis
  stated). Confidence H / M / L.
- This file builds on exterior-front.md, exterior-side-rear.md, identity.md, official-sources.md, chassis.md and
  3d-assets.md in this folder. It answers the 12 open questions of assignment 2 and resolves the contradictions that touch
  them. It does not repeat what those files already settle.
- Method note (all images): downloaded images and PDFs were held in memory only; PDF pages were rasterised with
  pdftoppm from stdin; crops for viewing were written only to a RAM-backed tmpfs scratch area and never into the
  project. Nothing was saved to disk.

## Sources (primary first)

| Key | Source | URL |
|---|---|---|
| SUPP | [OFF] LFA owner's supplement OM77021U (US/Canada, 2010-12-07). p.100 transport angles + side sketch; p.108 OFFICIAL dimensioned 3-view (drawing S401-01: front view, rear view, left side elevation, vector art) | https://assets.sia.toyota.com/publications/en/om-s/OM77021U/pdf/11LFA_OM77021U_101207.pdf |
| OM-US | [OFF] LFA owner's manual OM77006U (US/Canada). p.171-173 active rear wing (switch figure O24-026, schedule table); p.249-251 hood | https://assets.sia.toyota.com/publications/en/om-s/OM77006U/pdf/OM77006U.pdf |
| BRO12 | [OFF, scan on a fan site] 2012 LFA international brochure, spec page (img 16): min. running ground clearance 115, approach 9.4 deg, departure 19.2 deg, battery 12V-56AH(48AH) (5HR) | http://lfa-registry.com/images/brochures/1/2012-Lexus-LFA_Page_16.jpg |
| EPC-HOOD | [OFF artwork via REV host] Toyota EPC sheet 533347C "Hood & Front Fender 1/2" | https://epc.partsbooster.com/schemas/toyota/79e4f3d7ce376a76c18653f3a058052e.png |
| EPC-MS2 | [OFF artwork via REV host] Toyota EPC sheet 760814D "Mudguard & Spoiler 2/3" (locator of small aero parts) | https://epc.partsbooster.com/schemas/toyota/14e9d8e0771420f40623164119e476ff.png |
| EPC-WING | [OFF artwork via REV host] Toyota EPC sheet 760776A "Mudguard & Spoiler 3/3" (active wing + fixed wing) | https://epc.partsbooster.com/schemas/toyota/e9b47eaf4a07d5399bfb473c51a15490.png |
| EPC-LPN | [REV, data = Toyota EPC] LexusPartsNow catalogue rows (part names, quantities) as already transcribed in official-sources.md | https://www.lexuspartsnow.com/2012-lexus-lfa-parts.html |
| T6827 | [OFF] Lexus press photo T_6827 (true top view, 3000 x 2400) | https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6827.jpg |
| T6824 | [OFF] Lexus press photo T_6824 (front, raised camera, US-spec LHD, 2560 x 2048) | https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6824-scaled.jpg |
| TPC004 | [OFF] Lexus UK studio photo Lexus-LFA-TPC-2015-004 (front, camera above bonnet level, blue UK car) | https://media.lexus.co.uk/wp-content/uploads/sites/3/2015/05/Lexus-LFA-TPC-2015-004-scaled.jpg |
| T6830 | [OFF] Lexus press photo T_6830 (raised active wing, rear 3/4 close-up, 3000 x 2400) | https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6830.jpg |
| T6841 | [OFF] Lexus press photo T_6841 (side on track, wing raised; image is MIRRORED - fuel door appears on the right) | https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6841.jpg |
| GAL | [OFF] Lexus UK media gallery API listing of all LFA exterior images | https://media.lexus.co.uk/wp-json/wp/v2/media?parent=58081&per_page=100 |
| M1DE | [REV] motor1.com (DE) test "Lexus LFA im Test", data table: Boeschungswinkel vorn 7.2 deg, hinten 11.6 deg, Bodenfreiheit 115 mm | https://de.motor1.com/reviews/160682/lexus-lfa-im-test-japans-supersportler-die-einsame-spitze/ |
| TTAC | [REV] The Truth About Cars "Vellum Venom: 2012 Lexus LFA", wing-link photo 8543258 | https://cdn-fastly.thetruthaboutcars.com/media/2022/06/29/8543258/vellum-venom-2012-lexus-lfa.jpg?size=1200x1200&nocrop=1 |

(more sources are added in the sections that use them)

### How the official drawing was measured (read before using any [MEAS-OFF] value)

SUPP p.108 (PDF page 110) rasterised at 1200 dpi (6615 x 10158 px). Blue dimension lines and the black ground lines were
located by pixel search (no hand placement):
- Front and rear views share the ground line v = 5034 px. Front view centre u0 = 1778.75 px (midpoint of the 1,895 mm
  extension lines at u 942 / 2615.5, and of the front-track lines 1091 / 2468). Rear view: height line ends at v 3953.5
  -> 1080.5 px = 1,220 mm -> 1.129 mm/px; width lines give 1.132 mm/px; the drawn track lines give 1.141-1.147 mm/px
  (the artist placed them loosely). Used: k = 1.13 mm/px. Check: roof top in the front view = 1,223.8 mm (official 1,220).
  Front view mapping: y = -(u - 1778.75) x 1.13 (image left = car's right), z = (5034 - v) x 1.13.
- Side view (LEFT side, nose to image left): nose line u 1362.5, front axle 2189.5, rear axle 4499.5, tail 5345, ground
  v 6781 -> wheelbase 2,310 px = 2,605 mm -> 1.1277 mm/px; length 3,982.5 px -> 1.129-1.131. Used k = 1.129.
  Mapping x = (u - 2189.5) x 1.129, z = (6781 - v) x 1.129. Check: roof 1,219 (official 1,220).
- The artwork is mirror-symmetric (left and right halves agree to 1 mm), i.e. the artist drew one half and mirrored it.
- Accuracy: line positions +/-2 px = +/-2.5 mm; as a styling illustration fitted to the dimension lines, single features
  are good to about +/-15 mm (H-M). Where the front view and the side view disagree (bonnet vents, section 5) the side
  view is preferred because it carries the dimension lines.

## 1. Front elevation outline (half-width against z)

1.1 Silhouette of the whole car seen from the front, from the official front view [MEAS-OFF H], every 25 mm, left and
right halves measured separately (they agree within 1 mm; the mean is given). "Body" excludes the door mirrors.

| z | body half-width | with mirrors | what forms the outline |
|---|---|---|---|
| 0 | (tyre contact) | | rear tyres, ~945 at the sidewall bulge |
| 25 | 946 | | rear tyre sidewall (tread face 937.5 + bulge) |
| 50 - 175 | 945-947 | | rear tyres / lower rear haunch |
| 200 - 350 | 947-948 | | REAR HAUNCH (body maximum 1,895 -> 947.5) |
| 375 - 700 | 946-947 | | rear haunch (constant: the haunch side is vertical between z 200 and 725) |
| 725 | 946 | | haunch begins to roll in |
| 750 | 936 | | haunch shoulder |
| 775 | 921 | | |
| 800 | 906 | | |
| 825 | 892 | | |
| 850 | 876 | 894 (z 860) | haunch shoulder; mirror stalk foot at z ~860 |
| 875 | ~848 | 931 (z 870), 981 (z 880) | haunch top near the scoop |
| 900 | ~822 | 1,020 | upper lip of the haunch scoop ("speed hole"), seen from the front |
| 925 | ~808 | 1,027 (MAX, z 920-930) | mirror outer tip -> width over mirrors 2,054 |
| 950 | ~786 | 1,022 | |
| 975 | ~752 | 1,003 | |
| 1000 | ~700 | 949 | scoop lip meets the C-pillar at (|y| ~690, z ~1,007); mirror top z ~1,003 |
| 1025 | 665 | | glasshouse (C-pillar sail / roof side rail, widest section of the cabin) |
| 1050 | 650 | | |
| 1075 | 635 | | |
| 1100 | 620 | | |
| 1125 | 602 | | |
| 1150 | 584 | | roof side rail / DLO top region |
| 1175 | 556 | | roof shoulder |
| 1200 | 481 | | |
| 1210 | ~400 | | (interpolated; rear view gives 384 at 1,210) |
| 1220 | ~150 | | flat roof top (~300 wide) |
| 1224 | 0 | | roof crown (official height 1,220) |

Body-only values at z 875-1000 come from the front view's second outline (the haunch-scoop lip curve that runs from
(|y| 823, z 920) through (800, 945), (775, 963), (750, 978), (725, 992), (700, 1003) to (690, 1007)); they are read from
the zoomed line art (+/-10). The rear view of the same drawing gives the same numbers at the same heights (exterior-side-
rear.md 4.1: z 850 -> 879, 800 -> 906, 750 -> 935), confirming that the upper front-view outline is the rear haunch.

1.2 The FRONT END's own outline (the nose and front fenders, which sit inside the haunch silhouette) [MEAS-OFF M]:

| z | front fender (outer flank) | front bumper corner (front-face edge) | notes |
|---|---|---|---|
| 25 - 100 | (923 = front tyre face) | - | front tyres visible below the bumper, |y| 620-925 |
| 125 | | 811-859 (lower corner curving in) | |
| 150 | | 888 | bumper lower edge turns up at the corner |
| 200 | | 903 | |
| 250 | | 905 | |
| 300 | | 908 | |
| 350 | 939 | 912 | front fender outer surface (ahead of / behind the wheel opening) |
| 400 | 938 | 914 | |
| 450 | 937 | 917 | |
| 500 | 936 | 920 | |
| 550 | 935 | 921 | |
| 600 | 934 | 924 | |
| 650 | 934 | 926 | |
| 700 | 930 | (joins the fender) | |
| 725 | ~925 | | flank rolls into the shoulder |
| 750 | 890 | | front-fender shoulder seen from the front |
| 800 | 876 | | |
| 825 | 852 | | |
| 850 | 845 | | front-fender shoulder at the A-pillar foot |

So the front fenders are 1,868-1,878 across (max 939 at z ~350-400), about 9-13 mm inside the haunch on each side.

1.3 Front-face features on the official front view (heights are true orthographic heights) [MEAS-OFF M]:

| Feature | |y| | z | Compare (photo-based values in exterior-front.md) |
|---|---|---|---|
| Roof crown / windscreen header (glass top, centre) | 0 | 1,222 / 1,175 | |
| Windscreen base and cowl lines (centre) | 0 | 901 / 890 / 877 (3 lines: glass base, cowl top, bonnet rear edge) | ex-front: base z 800 - too low by ~80 |
| Bonnet leading edge (two lines = slot top and bottom) | 0 | 637 / 617 | ex-front: 615 / slot 600 |
| Bonnet side shut line (two parallel lines 22 apart) | 510 -> 606 | 750 -> 850 (rises outward; reaches the windscreen corner at |y| ~630, z ~880) | |
| Fender crest ridge seen from the front | 668 -> 781 | 775 -> 850 | crest runs outboard as it rises rearward |
| L badge (oval) | 0 | 518-594 (centre 556, height 76) | ex-front: centre 530, 100 tall |
| Headlamp: inner tip / outer-lower corner / top tip | 380 / 790 / 705 | 600 / 605 / 750 | ex-front: 420/545, 770/570, 650/650 - photo heights ~50-100 low |
| Projector lens centre | ~680 | ~655 | ex-front 655 / 600 |
| Side marker / side turn lamp lozenge | 850-945 | 510-560 | ex-front z ~500 |
| Side intake (inverted triangle): top-outer corner, top-inner corner, bottom tip | (807, 495), (615, 425), (790, 205); outer edge almost vertical at |y| 795-805; inner edge 37 deg from vertical | | ex-front: (790,480), (612,400), (755,205) |
| Bumper upper crease across the nose | 0 -> 470 | 457 / 424 (two lines) | |
| Lower central intake opening (inner line) | top edge |y| <= ~440 at z 352-362; bottom edge |y| <= ~500 at z 172-186; sides slant OUTWARD going down (~17 deg from vertical) | | ex-front says top 930 wide, bottom 800 - REVERSED: the official view and photos TPC004 / T6824 show the intake WIDER at the bottom |
| Bumper painted lower edge (centre) | 0 | 163 | |
| Black lip (front lip / spoiler 76084) | 0 -> ~880 | 121 (bottom) - 145 (top) at the centre | |
| Small pads ahead of each front tyre (EPC 53851/53852, see 9.1) | 610 -> 875 | 98 -> 145 | |
| Mirror housing (outer tip) | 1,027 | 920-930 (housing z ~888-1,003) | ex-side-rear: ~1,020, 2,040 over mirrors |

Cross-check against photos: TPC004 (camera above bonnet height, so heights are not measurable) and T6824 confirm the
layout: symmetric bonnet vents, side intakes widest at the top, lower intake widest at the bottom, EU plate across the
top of the lower intake on UK cars. Photo-derived feature HEIGHTS in exterior-front.md (badge 530, headlamp 545-650,
slot 600, windscreen base 800) are 30-100 mm lower than the official drawing; the drawing's own side view and front view
agree with each other for the same features (side marker z 510-560 in both), so the drawing values are adopted (M-H).

## 2. Transverse body sections

2.0 Method. A section at station x is assembled from (a) the official side view: every line crossing at that x (top
silhouette, DLO lines, beltline, creases, sill, lower edges) [MEAS-OFF]; (b) the plan half-width at that x from T6827
(exterior-side-rear.md section 5 and exterior-front.md section 3, cross-checked here) [MEAS M]; (c) the official front and
rear views, which give true half-widths at true heights for the parts that form the silhouette (front fender flank,
haunch, glasshouse, roof) [MEAS-OFF]; (d) the side-glass band seen from above in T6827 (glass base and DLO top
half-widths, corrected for height: camera ~8.1 m above ground from the haunch-width check, magnification 1.05 at z 880
and 1.096 at z 1,150) [MEAS M]. Points that come from one of these sources directly are marked *; the rest are
interpolated surfaces [EST]. Read each table bottom to top as the outer skin from the underside to the centre line.
Accuracy: starred points +/-10-15; unstarred +/-20-30.

Side-view line crossings used (z, highest first) [MEAS-OFF H]:

| x | crossings (z) |
|---|---|
| -600 | 723* top, 682, 634, 587, 519, 226, 147, 120 |
| 0 | 843* top, 818, 802, 743 (arch lip crest), 720 (arch opening), 681 (tyre), 611 (rim) |
| +500 | 883* top, 876, 839, 220, 163, 135 |
| +1000 | 1,080* (windscreen centre), 1,020 / 972 (A-pillar edges), 862 (beltline), 223 (door bottom), 158 (sill-blade top), 137 (sill bottom) |
| +1500 | 1,214* (roof), 1,188, 1,153 (DLO top), 881 (beltline), 238 / 208 (door bottom / sill top), 157, 138 |
| +2000 | 1,207* (roof), 1,183, 1,127 (DLO top), 980 / 957 (scoop fin and quarter glass), 899 (beltline), 716, 556 / 530 (lower-intake crease), 428, 139 |
| +2600 | 1,101* (hatch glass, centre), 1,071, 998 (haunch crest / scoop lip line), 733 (arch lip crest), 709 (arch opening), 681 (tyre) |
| +3200 | 954* (deck = stowed wing, centre), 942, 901 / 884 (lamp brow / lamp top), 782 (lamp bottom), 602, 433 (radiator-grille bottom), 194, 119 (diffuser) |

Plan half-widths used (body, mirrors excluded): x -600: 805; 0: 925-937; +500: 918; +1000: 917; +1500: 919; +2000: 922;
+2600: 947; +3200: 868 [MEAS M; the two earlier briefs differ by up to 13 mm at the front fender - the official front
view's 934-939 for the front-fender flank supports the larger exterior-front.md values].

2.1 x = -600 (nose, through the headlamp projector, 225 mm ahead of the front-wheel opening):

| point | |y| | z |
|---|---|---|
| undertray, centre | 0 | 120* |
| undertray edge / small pad ahead of the tyre | 560-640 | 120* |
| bumper lower corner (r ~40) | 770 | 147* |
| bumper side face | 800 | 230 |
| bumper side face, widest | 805* | 300-450 |
| bumper side face | 798 | 520* (side-marker front tip zone) |
| bumper / lamp split (headlamp outer-lower corner region) | 785 | 590* |
| headlamp lens, outer part | 760 | 634* |
| headlamp lens / fender front, rolling over | 700 | 682* |
| fender crest | 630 | 723* |
| bonnet shut line (valley) | 478* | 705 |
| bonnet, domed | 250 | 716 |
| bonnet centre line | 0 | 720 |

2.2 x = 0 (front axle; body exists only above the wheel opening here):

| point | |y| | z |
|---|---|---|
| (wheel opening: tyre |y| 657-923, z 0-680; opening edge z 718 at the top) | | |
| arch opening edge (top), lip turned in ~15 | 925 | 718* |
| lip-roll crest | 935* | 743* |
| flank above the arch | 925 | 775 |
| shoulder | 880 | 815 |
| fender crest (over the wheel centre) | 780* | 846* |
| inboard slope of the crown | 680 | 838 |
| bonnet shut line (valley) | 590* | 824 |
| bonnet, domed | 300 | 838 |
| bonnet centre line | 0 | 843* |
| engine under-cover (inboard of the tyres) | 0-600 | ~130 |

2.3 x = +500 (behind the front wheel: fender rear part, A-pillar foot, cowl):

| point | |y| | z |
|---|---|---|
| sill (rocker) bottom edge | 895 | 135* |
| exposed-carbon sill blade top | 912 | 163* |
| fender lower edge / sill top | 905 | 220* |
| fender behind the arch: concave scallop | 890 | 330 |
| fender flank, widest | 918* | 550-700 |
| shoulder | 890 | 800 |
| fender crest by the A-pillar foot | 820 | 860 |
| A-pillar foot / windscreen corner region | 660 | 880 |
| cowl / bonnet rear edge | 0-640 | 876-883* |

2.4 x = +1000 (door, vent-glass and A-pillar):

| point | |y| | z |
|---|---|---|
| sill bottom | 895 | 137* |
| carbon sill blade (protrudes ~20) | 915 | 140-158* |
| sill face | 905 | 160-223* |
| door bottom edge | 908 | 223* |
| door, lower (scoop not yet started here; the crease begins at x ~1,185) | 914 | 350 |
| door flank, widest | 917* | 500-650 |
| upper door | 908 | 760 |
| shoulder rolling over (air gutter shelf) | 860 | 840 |
| beltline = glass base (fixed vent glass) | 745 | 862* |
| vent glass | 690 | 920 |
| A-pillar lower edge | 640 | 972* |
| A-pillar outer edge | 625 | 1,020* |
| windscreen side edge | 600 | 1,020 |
| windscreen (transverse crown ~60) | 300 | 1,065 |
| windscreen centre | 0 | 1,080* |

2.5 x = +1500 (mid-door, drop glass, roof):

| point | |y| | z |
|---|---|---|
| sill bottom | 895 | 138* |
| sill blade | 915 | 140-157* |
| sill top / door bottom | 905 | 208-238* |
| lower door below the intake crease: concave side scoop | 870 (deepest ~45 inside the flank) | 300-420 |
| intake crease (the sharp edge that becomes the lower intake's top lip) | 915 | ~470 |
| door flank above the crease, widest | 919* | 550-700 |
| upper door | 908 | 780 |
| shoulder / air-gutter shelf | 850 | 850 |
| glass base (drop glass lower edge) | 740* | 881* |
| drop glass (tumblehome 31 deg from vertical) | 660 | 1,020 |
| DLO top (window frame / roof side rail) | 586* | 1,153* |
| roof shoulder | 520 | 1,192 |
| roof | 380 | 1,207 |
| roof centre | 0 | 1,214* |

2.6 x = +2000 (rear door edge, rear quarter glass, haunch starting):

| point | |y| | z |
|---|---|---|
| floor / sill rear end | 900 | 139* |
| lower intake opening (behind the door's trailing edge): back wall deep inside | ~780 | 230-450 |
| lower-intake top lip (crease) | 920 | 530-556* |
| body flank (start of the haunch swell) | 922* | 600-750 |
| shoulder, rising into the haunch crest | 900 | 860 |
| beltline / door-frame rear post foot | 760 | 899* |
| scoop hooked fin / rear quarter glass region | 720 | 957-980* |
| DLO rear-top corner region | 590 | 1,120 |
| DLO top line | 575* | 1,127* |
| roof shoulder | 510 | 1,180 |
| roof centre | 0 | 1,207* |

2.7 x = +2600 (rear axle; haunch crown; body exists only above the rear opening here):

| point | |y| | z |
|---|---|---|
| (wheel opening: tyre |y| 633-938, z 0-681; opening top z 707) | | |
| arch opening edge (top) | 935 | 707* |
| arch lip-roll crest | 945 | 730* |
| haunch side, widest (body max 1,895) | 947* | 725-745 |
| haunch shoulder | 935* | 750 |
| | 921* | 775 |
| | 906* | 800 |
| | 879* | 850 |
| haunch top (scoop lip running back into the crest) | 822 | 900 |
| | 786 | 950 |
| haunch crest / C-pillar foot | 700* | 998-1,005* |
| C-pillar sail (body colour) rising inboard | 600 | 1,045 |
| hatch-glass side edge (black frit) | 487 | 1,080 |
| hatch glass, slight transverse crown | 250 | 1,095 |
| hatch glass centre | 0 | 1,101* |

The haunch rows (z 750-1,005) are the rear-view silhouette of the official drawing, which is formed by the haunch at
its widest station (x 2,550-2,650), so they are a true section here [MEAS-OFF H].

2.8 x = +3200 (rear deck: stowed wing, lamp brows, radiator grilles):

| point | |y| | z |
|---|---|---|
| diffuser underside (centre channel) | 0-600 | ~119* (rising rearward) |
| diffuser outer fence | 780 | ~150 |
| rear bumper lower corner | 820 | 200 |
| rear bumper side face below the grille | 850 | 300-430* |
| radiator-grille opening (side portion, black mesh; opening plane ~30 deg to the side face) | 850 -> 868 | 433*-754 |
| body corner beside the grille top | 868* | 760 |
| tail-lamp side blade | 862 | 782*-884* |
| lamp brow ("mini spoiler", body colour, sharp trailing edge) | 455-870 | 893-906* |
| deck band beside the wing (shut line to the wing) | 480 | ~915 |
| stowed wing upper surface (transverse crown ~35) | 300 | 945 |
| wing / deck centre | 0 | 954* |

2.9 Summary for builders: the body is a "coke-bottle" with three plan maxima - front fender flank 935-939 (z 350-650,
x ~+100), a waist of 913-919 along the doors (the doors are flat-sided above a concave lower scoop), and the rear
haunch 947.5 (z 200-725, x 2,550-2,650). Over the doors a wide shoulder shelf (~170 mm, the air gutter feeding the haunch
scoop) separates the flank from a glasshouse whose base is at |y| ~740 and whose roof rail is at |y| ~575-590:
glass tumblehome ~31 deg from vertical on the drop glass, ~48 deg on the C-pillar sail.

## 3. Front-fender crest and front wheel arch

3.1 Wheel-centre height. On the official side view the front tyre is drawn as a circle of radius 345.5 (free radius
693.5 / 2 = 346.8) whose bottom sits 15 mm BELOW the ground line (z -15 ... 680 along x = 0); the rim circle runs z 56 ...
611. Centre z = 333 front and rear (rear tyre r 342-348 about (2605, 333)). [MEAS-OFF H] So the drawing represents the
loaded car with the wheel centre at z 333 (static deflection ~13). Use 333-335.

3.2 Front-fender crest over the front axle [MEAS-OFF H for height; M for lateral position]:
- Side-view top silhouette at x = 0: z 843-846 (x -100: 830; +100: 854). In an orthographic side view the top edge is
  the highest point across the width, so the crest (or the bonnet centre, which sits at the same height) is at 846.
- Lateral position of the crest: the front view shows the crest ridge as a line rising outboard from the headlamp top
  tip: (|y| 668, z 775), (688, 800), (725, 825), (781, 850). Pairing these heights with the side-view silhouette
  (z 775 at x -420, 800 at x -290, 825 at x -150, 846 at x 0) puts the crest at |y| ~ 780 over the axle, i.e. directly
  above the wheel centre (|y| 790).
- Bonnet side shut line: plan positions (exterior-front.md 7.3) combined with the front-view shut-line heights give
  (x -485, |y| 502, z 742), (-167, 563, 800), (+154, 604, 838), (+500, 640, 875): the bonnet edges lie ~16-21 mm below
  the crest at the same x [MEAS-OFF + MEAS M].
- Other two lines that run parallel below the silhouette in the side view (x 0: 818 and 802; x -400: 742 and 715): the
  fender's outer character lines on the flank (where the crowned top turns down into the side) [MEAS-OFF; identity M].
- Verdict: 846 is right; exterior-front.md's 797 (crown point (+96, 797)) is a perspective-plane error in a side photo
  (the side-rear verifier found the same 40-55 mm under-read).

3.3 Front wheel arch, re-measured radially about the drawn hub (0, 333) [MEAS-OFF H]. Angles measured from the forward
horizontal (0 deg = toward the nose, 90 = straight up, 180 = rearward):

| angle | 0 | 20 | 40 | 60 | 80 | 90 | 100 | 120 | 140 | 160 | 180 | 190 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| tyre (drawn) | 346 | 345 | 345 | 345 | 346 | 345 | 345 | 345 | 345 | 345 | 346 | 345 |
| ARCH OPENING edge | 375 | 375 | 377 | 379 | 382 | 385 | 386 | 388 | 391 | 393 | 393 | 398 |
| lip-roll crest line | - | - | 413 | 408 | 408 | 408 | 410 | 417 | (ends ~125 deg) | - | - | - |

- The arch opening (the cut edge you see the tyre through) is NOT concentric: radius 375 at the front, 385 at the top,
  393 at the rear, i.e. a circle of r ~384 whose centre is ~9 mm behind and ~0 above the hub. Top of the opening
  z = 333 + 385 = 718; front edge x = -375 (z 333); rear edge x = +393. Feet: front foot (-372, ~150) where the bumper's
  lower edge starts, rear foot (+380...+395, ~140) where the sill begins.
- A second, partial arc over the top (from ~35 deg to ~125 deg, i.e. x -350 ... +310) at r 408-421 is the crest of the
  rolled/flared lip; its top is z 333 + 408 = 741.
- Tyre-to-opening gap at the top: 385 - 346 = 39 (loaded: 718 - 680 = 38).
- Model: arch opening r 384 centred (x +9, z 333) from the front foot to the rear foot; flare lip surface rising from
  the opening edge to a crest line r ~410 between 35 and 125 deg, blending into the flank; lip turned inward ~15 [EST].
- Which file was right: identity.md (top 716, radii 393 / 375 / 368) matches the opening edge; exterior-side-rear.md's
  "r ~400, top ~745" is the lip-crest line; exterior-front.md's photo value (r 370, top 705) is ~13 mm low.

3.4 Rear wheel arch, same method about (2605, 333) [MEAS-OFF H]: opening r 371 (front, 0 deg), 372-379 (10-60 deg),
374 at the top, 378-397 rearward (120-180 deg), 400 at 190 deg; top of opening z 707; lip-crest line r 397-411 between
40 and 140 deg (top z 730). So identity.md's 700-720 is the opening and exterior-side-rear.md's ~735 the crest line.

## 4. Clearance angles, splitter lip and rear lower edge

4.1 The published figures:

| Source | Approach | Break-over | Departure | Ground clearance | Notes |
|---|---|---|---|---|---|
| SUPP p.100 [OFF H] | 7.1 | 11.1 | 11.6 | 110 (4.3 in) | "When transporting the vehicle"; the figure draws the approach line to the front lip and the departure line to the rear lower edge, the clearance arrow just behind the front wheel |
| motor1 DE data table [REV M] (European car) | 7.2 | - | 11.6 | 115 | almost certainly copied from the Lexus Deutschland press data |
| BRO12 [OFF H] | 9.4 | - | 19.2 | 115 ("min. running ground clearance") | international brochure, EURO5 spec page |
| identity.md [EST] | ~10 | - | ~20 | | estimate, superseded |

4.2 Geometric test against the official drawing (tyre loaded radius r = 333-335; a line at angle t tangent to the
front tyre reaches height z(d) = r(1 - cos t) + (d - r sin t) tan t at distance d ahead of the axle) [MEAS H arithmetic]:
- 7.1 deg: z at the nose (d 930-940) = 2.6 + (935 - 41.4) x 0.1246 = 113-114; at d 900: 109.5. The drawn lip bottom is
  121-124 at x -900 ... -850 (side view) and 121 at the centre (front view): 7.1-7.9 deg. CONSISTENT (within the
  drawing's +/-10).
- 9.4 deg: needs z = 4.5 + (935 - 54.7) x 0.1655 = 150 at the nose. That is the height of the PAINTED bumper's lower
  edge (z 145-163 at the centre on the front view), not of the black lip below it.
- Rear, 11.6 deg (tangent to the rear tyre, d behind the rear axle): z = 6.8 + (d - 67.2) x 0.2053 -> 105 at x 3150,
  125 at 3250, 146 at 3350, 167 at 3450. The drawn lower rear outline is 108 / 130 / 152 / 198 at those stations: the
  11.6 deg line touches the drawn diffuser side fence between x 3150 and 3350. CONSISTENT.
- 19.2 deg: z = 18.6 + (d - 109.8) x 0.3482 -> 177 at x 3170, 241 at 3353, 292 at 3500: far above the drawn diffuser
  (108-152) but close to the painted rear bumper's lower edge / mesh band (z ~290 at the rear face).
- Break-over 11.1 deg with 110 mm under the car at ~x 550 (SUPP figure) is also consistent (two tyre tangents meeting
  ~110 above the ground behind the front wheel).

4.3 Verdict [M-H]: the as-built car, lip and diffuser included, has approach ~7.1-7.2 deg, break-over ~11.1 deg and
departure ~11.6 deg; these figures apply to EU and US cars alike (DE data 7.2 / 11.6 with 115 mm, US 7.1 / 11.6 with
110 mm). The brochure's 9.4 / 19.2 deg reproduce only if the angles are taken to the painted bumper skins and the
flexible black lip and carbon diffuser are ignored - which is what the numbers imply, although the brochure does not say
so. exterior-side-rear.md's statement that 9.4 / 19.2 "govern" and that the drawn lower rear outline should be raised is
WRONG: keep the drawn lower outline. The 110 vs 115 mm clearance is a market / definition difference (US "minimum
ground clearance" vs EU "minimum running ground clearance"), not a ride-height difference: the US and EU dimension
tables otherwise match (overhangs 930-940 / 960).

4.4 Heights to model [MEAS-OFF H + arithmetic]:

| Item | x | z (EU / standard ride height) | Source / note |
|---|---|---|---|
| Front lip (black, spoiler 76084-77010 + centre pad 52421-77010) bottom edge | -940 ... -850 at the centre | 115 +/-7 (drawing 121-124; 7.2 deg needs 116 at the nose) | US-spec cars ~4 lower |
| Front lip top / painted bumper lower edge | -935 | 145 / 163 | front view |
| Undertray / under-cover front region | -700 ... -300 | 119-120 | side view second lower line |
| Lowest point of the car | x ~ +550 (just behind the front wheels, under the floor front edge) | 110 (US) / 115 (EU) | SUPP p.100 figure arrow position [MEAS L for x] |
| Sill (rocker) lower edge | +400 ... +2,250 | 135-137 (sill blade line 156-163 above it) | side view |
| Rear diffuser side fence lower edge (lowest rear point) | +2,900 ... +3,150 | 106-108 | side view |
| Diffuser / bumper lower edge rising | 3,200 / 3,250 / 3,300 / 3,350 / 3,400 / 3,450 / 3,500 | 119 / 130 / 141 / 152 / 185 / 198 / 213 | side view (the 11.6 deg line is tangent at 3,150-3,350) |
| Diffuser trailing edge (rear view, centre) | ~3,300-3,350 | ~128 at the centre, rising to ~200 at the outer corners | rear view (exterior-side-rear.md 4.2) + side view |
| Painted rear bumper lower edge / lower mesh band bottom | ~3,500 | ~290 | rear view |

Nurburgring Package: subtract 10 from all z (Lexus UK 23 Feb 2011, already in identity.md); the larger NBR front spoiler
(76084-77020, lip 52421-77020) projects further forward, so the NBR approach angle is smaller; no official NBR angle was
found [gap].

## 5. Bonnet vents (hood grilles)

5.1 Count and symmetry - settled: TWO vents, a mirror-symmetric pair.
- T6824 (front, raised camera): vent centres at x_img 1,040 and 1,527 about the badge centre 1,283: offsets -243 / +244 px
  [MEAS H].
- TPC004 (UK car): offsets -203 / +194 px about the badge [MEAS H].
- SUPP p.108 front view: symmetric pair (the artwork is mirrored, so this alone proves nothing).
- EPC 533347C: the hood 53301 is drawn in an oblique axonometric view from the front-left. In that projection a
  symmetric pair appears as "one upper-left, one lower-centre" - the reading in official-sources.md ("one forward-left of
  centre, one rear-centre") is a projection artefact. The same sheet's hood insulator 53341B shows two matching
  cut-outs, and the grilles are a LH/RH pair (53100 RH / 53110 LH, 6 nuts each) [OFF H].
- T6827 (plan) is slightly asymmetric (vent centroids 19 px off the body centre line, the left vent nearer the
  centre). T6824 and TPC004 do not show this, so it is an artefact of the photo (camera offset seeing into the recess
  walls / retouching), not of the car [MEAS M].

5.2 Outline in plan - re-traced on T6827 (3000 px) with a perspective correction for height (vents at z ~850-870,
~0.3-0.35 m above the nose/tail tips used for the length scale; camera height ~8 m from the haunch-width check, so
magnification 1.0485 about the image centre x ~1,400) [MEAS M, +/-25]:

Left vent (y < 0; right vent = mirror). Corner points (x, |y|), going round:
front-inboard tip (-89, 240) -> inboard edge, straight, slightly diverging (+165, 260) -> inboard-rear corner, radiused
(+197, 290) -> rear edge, slanted outboard-rearward (+227, 366) -> outboard-rear corner (+177, 378) -> outboard edge,
straight, running forward and slightly inboard (+145, 377) ... (+7, 354) -> outboard-front corner, radiused (-47, 309)
-> front edge, slanted ~55 deg to the car axis, back to the front tip (-89, 240).
- Length along x 316, lateral span |y| 240-378 (138), width across the long edges ~85-95. Centroid (x +65, |y| 307).
- Character: a forward-pointing parallelogram whose front tip is INBOARD; both long edges run nearly fore-aft.
- Earlier values: exterior-front.md centroid (0, 315), outline A (166, -386) B (-69, -378) C (-160, -243) D (106, -259)
  (no perspective correction; whole outline ~65 mm too far forward); exterior-side-rear.md centroid (140, 295). The
  corrected centroid x +65 sits between them; |y| 300-315 from all three.
- On the bonnet: the vent centre (x +65) is just behind the front-axle line, ~440 mm ahead of the bonnet's rear edge on
  the centre line (x ~+505, see 5.4) and ~280-300 mm inboard of the bonnet shut line (|y| 604 at x +154).

5.3 Recess, mesh and finish:
- Recess: the mesh sits below the bonnet surface in a pressed pocket with a radiused lip (r ~6-8); the visible pocket
  wall is deepest at the rear edge in front photos (TPC004, T6824). Depth to the mesh ~20-30 [EST L from photos; not
  published].
- Grille: "Grille Assy, Radiator" 53100 (RH) / 53110 (LH) [OFF EPC name], a flanged mesh insert screwed from below
  through 6 studs/nuts (90467-06169 x6 + 90201-06023 x6 per the EPC), the flange sitting under the bonnet skin. Mesh:
  black diamond expanded mesh, same family as the intake meshes; in T6827 ~11-12 diamonds along the long edge and
  ~5-6 across -> diamond ~25 x 14 (long diagonal fore-aft) [MEAS L].
- Below: the hood insulator 53341 has matching openings; the vents exhaust engine-bay heat over the exhaust manifolds
  ("hood grilles" get hot - SUPP p.79) [OFF].
- Height on the car: in the side view the bonnet surface at x -35 ... +220 is 838-866 (the silhouette there); the
  front view draws the vents at z 860-905, about 25 mm too high relative to its own side view - use z ~840 at the vent's
  front tip rising to ~865 at its rear edge [MEAS-OFF M].

5.4 Bonnet rear edge / cowl / windscreen base on the centre line (contradiction resolved, see "Resolved
contradictions"): T6827 at 3000 px puts the boundary between the white bonnet and the dark cowl/glass at x_img
~1,985-2,005 on the centre line and ~2,005-2,025 at the rear corners (|y| ~600-640) -> raw x +500...+545,
perspective-corrected +540...+575 (camera-height uncertainty: +/-35) [MEAS M]. The edge is almost straight across,
only slightly convex rearward at the centre - NOT the strongly concave edge (+339 at the centre, +500 at the corners)
of exterior-front.md, whose +340 cannot be reproduced from either copy of the photo (the same boundary converts to
~+515 with its own 2560-px formula). The official side view puts the windscreen surface at the cowl height (z 890)
at x ~512 (extrapolating the measured glass slope 0.40 from (600, 925)) and the front view shows three close lines at
the base (877 bonnet edge, 890 cowl, 901 glass base). Adopted (centre line): bonnet rear edge x ~+505 +/-35, z ~878;
black cowl panel (55711 + louvre 55708) mostly hidden, ~20-40 visible; windscreen glass base x ~+520 +/-35,
z ~895 +/-8. Bonnet rear corners x ~+540...+560 at |y| ~600-640, z ~875. The glass lower corners sit further back at
the A-pillar feet (x ~+640-700, |y| ~620-640, z ~880-890) because the screen wraps.

## 6. Front fender: is there an air-exit slot behind the front wheel?

Answer: NO. The LFA's front fender has no vent, gill or exit slot [MEAS H, OFF H].
- EPC 533347C draws the front fender 53801 (RH) / 53802 (LH) in side view: headlamp cut-out, wheel arch, a small
  F-badge mark on the rear part of the flank, and a vertical line at the fender's rear end. The separate part 53882C is
  "Seal, Front Fender Main" (53882-77010), drawn as a long vertical strip with a hooked top: it is the rubber seal that
  closes the gap between the fender's rear flange and the body / A-pillar behind the door's front shut line, not a slot
  trim [OFF part name; identity of the vertical line M]. The three smaller "Seal, Front Fender" 53883-77010 seal the
  fender's top edge [OFF name].
- Official side photographs show a continuous painted flank between the arch and the door: TPC-2015 light-5 (right
  side, viewed at full size), T_6841 (left side, mirrored, full size); the DSC_4058 side shot agrees at thumbnail size - only the chrome F badge sits there [MEAS H].
- So exterior-front.md ("no functional side vents or strakes on the front fender") is right and the EPC reading in
  official-sources.md ("front fender with a vertical exit slot behind the wheel (seal 53882)") is a misreading.
- The F badge: on the drawing's side view the fender behind the arch is clean; badge position stays as measured in the
  photos (see "Resolved contradictions").

## 7. Roof crown and roof sections

7.1 Roof crown position - settled [MEAS-OFF H]. Sub-pixel centre of the roof line on the official side view (line
~3 px thick; its outer edge is ~1.5 mm higher, i.e. 1,221):

| x | 1300 | 1350 | 1400 | 1450 | 1500 | 1550 | 1600-1800 | 1850 | 1900 | 1950 | 2000 | 2050 | 2100 | 2150 | 2200 | 2250 | 2300 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| z (line centre) | 1182.0 | 1192.8 | 1201.8 | 1209.0 | 1214.2 | 1218.0 | 1219.5 (flat) | 1218.4 | 1216.1 | 1212.4 | 1207.5 | 1201.4 | 1194.7 | 1187.5 | 1178.9 | 1170.2 | 1160.7 |

- The profile is symmetric about x ~1,700: the crown is a 200-mm flat (within 0.5 mm) from x 1,600 to 1,800, within
  5 mm of the peak from 1,500 to 1,900. Crown point: x 1,700 +/-50, z 1,220 [OFF height].
- For orientation: the windscreen header (glass top) is at x ~1,300-1,380 (z ~1,175-1,200), the roof/hatch-glass joint
  (hatch hinge line) at x ~2,220-2,230, z ~1,175 (small kink in the drawing), so the crown sits 320-400 mm behind the
  header and ~520 mm ahead of the hatch joint.
- Which file was right: exterior-side-rear.md (1,600-1,800, z 1,222) and interior-cabin.md (1,650-1,750) are right;
  identity.md's 1,450-1,650 is too far forward (z there is 1,209-1,219); exterior-front.md's +1,890 is ~190 too far
  back (z there 1,216).

7.2 Roof cross-section. The official rear and front views' silhouettes above z 1,150 are formed by the roof at its
highest station, so they are the crown section [MEAS-OFF H] (rear view, both halves agree within 2 mm):

| |y| | 0 | 100 | 200 | 300 | 400 | 450 | 480 | 500 | 550 | 556 | 584 | 600 | 620 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| z | 1,221 | 1,220 | 1,218 | 1,214 | 1,207 | 1,203 | 1,199 | 1,198 | 1,179 | 1,175 | 1,150 | 1,128 | 1,100 |

- Fit: central part |y| <= 480 is an arc of radius ~5,600-5,800 mm (drop 14 at |y| 400, 23 at 500); a shoulder of radius
  ~150-200 between |y| 500 and 600 turns the roof down into the side rail / DLO top (|y| ~567-586 at z ~1,150-1,160).
- Station by station (centre z from 7.1; roof-rail / DLO-top half-width from the side-glass band in T6827, corrected
  for height [MEAS M, +/-20]; DLO-top z from the side view [MEAS-OFF]):

| station x | centre z | half-width where z = centre - 20 | DLO top / roof-rail edge (|y|, z) | notes |
|---|---|---|---|---|
| 1,400 | 1,202 | ~500 | (586, 1,135) | just behind the header; roof widest here |
| 1,650 | 1,219 | ~500 | (567, 1,161) | crown station |
| 1,900 | 1,216 | ~495 | (559, 1,141) | narrowest roof plan (559) |
| 2,150 | 1,188 | ~490 | (565, ~1,100) | behind the DLO rear corner (x 2,050-2,069): the edge is the C-pillar / hatch-glass side; the roof panel ends at the hatch joint x ~2,225 |

  Section at any station x in 1,400-2,200: z(y) = z_c(x) - y^2 / (2 x 5,700) for |y| <= 480, then the 150-200 radius
  shoulder down to the DLO-top point in the table. The roof is almost parallel-sided in plan (1,118-1,172 across the
  rails), slightly waisted at x ~1,800-1,900.
- Surface: body-colour CFRP (RTM) roof, no channels, ridges or antenna (the antenna is printed in the rear glass).

## 8. Active rear wing (standard car)

8.1 Parts (Toyota EPC 760776A "Mudguard & Spoiler 3/3", part names from the EPC rows) [OFF artwork, REV host]:

| Part no. | EPC name | What it is | Count |
|---|---|---|---|
| 76891 | Spoiler, Rear No.1 | the blade (supplied in primer grey, painted body colour) | 1 |
| 76897 / 76898 | Spoiler, Rear Side (RH / LH) - also listed as "Protector, Rear Spoiler, Side" | the blade's end caps: flat body-colour plates that hang below each wing tip; clipped on (64189E) | 2 |
| 76791 / 76792 | Bracket, Rear Spoiler No.1 (RH / LH) | brackets under the blade that carry the link heads; 2 bolts (91551-80512) + 3 nuts each | 2 |
| 76893 / 76894 | Cover, Rear Spoiler (RH / LH) | covers over the link openings in the deck tray | 2 |
| 76892 | Spoiler, Rear No.2 | the fixed gloss-black deck tray (wing bay) with two slots for the links and fastener holes | 1 |
| 76085 | Spoiler Sub-Assy, Rear | the lift mechanism: a welded box frame spanning the deck, one central electric drive unit (motor + gearbox on the frame's centre), and a link tower at each side | 1 |
| 76781 / 76783 / 76784 | Tape, Rear Spoiler (upper / lower) | protective tapes / seals (from 11/2010 production) | - |

8.2 Planform - re-measured on T6827 (wing stowed; the wing panel is outlined by dark shut lines) [MEAS M, +/-15]:
- The stowed blade is a CRESCENT of nearly constant chord that follows the tail's plan curve: both its leading edge
  (against the hatch-glass lower edge) and its trailing edge are convex rearward.
- Corners (perspective-corrected for z ~930, magnification 1.054): leading edge x +3,165 at the centre, +3,046 at the tips;
  trailing edge x +3,408 at the centre, +3,327 at the tips; tips at y = +/-469 (span 938; exterior-side-rear.md's rear
  view gives ~960 - use 940-960). Chord 244 at the centre, 281 at the tips. Sweep of the curve: tips ~80 mm (TE) to
  ~120 mm (LE) forward of the centre.
- Side edges (to the lamp brows) are straight fore-aft lines at |y| ~469.
- Behind the blade's trailing edge a ~25-35 mm strip of the rear body (the tray's rear lip / ducktail) forms the actual
  deck trailing edge at x ~3,435-3,450, z ~933 (side view).
- Stowed surface: z 958 at the leading edge to 936 at the trailing edge on the centre line (side view: 960 at x 3,150,
  954 at 3,200, 946 at 3,250, 938 at 3,300, 930-933 at 3,350-3,450) -> upper surface slopes down ~5 deg toward the TE;
  transverse crown ~35 (rear view: 955 at the centre, ~920 at |y| 450-480).
- Gurney flap on the trailing edge (2012 brochure p.11: "Gurney flap on the trailing edge") [OFF H]: a small upturned
  lip along the TE, ~8-12 high [EST L].
- So EPC 760776A's "curved in plan" is confirmed: the blade is a constant-chord arc, not a straight blade.

8.3 Raised position and mechanism [MEAS L from T6830, T6841, LFA-servicing-64, TTAC 8543258]:
- Two links per side, at |y| ~330-380 (just inboard of the tray slots): one plain polished round rod (~14-16 dia) and
  one with a telescopic barrel and collar (gas-strut-like, ~20-22 dia over the barrel); both emerge through a rounded
  slot (~60 x 150) in the gloss-black tray and attach to the bracket under the blade near its leading edge. They are
  parallel (parallelogram), so the blade translates up and slightly aft at almost constant attitude.
- In the side view (T6841, mirrored) both links lean REARWARD going up, ~20-25 deg from vertical; spacing between the two
  links of a side ~100 mm along x.
- Blade underside above the tray surface when raised: ~120-200 (best estimate 150); total rise of the blade ~170
  +/-50; rearward travel ~50-70 (link length ~180-220 x sin 20-25 deg). The raised blade stays below roof height (T6841:
  its top is ~80 mm below the roofline in the same photo) [MEAS L].
- Attitude: no official angle of attack. The parallel links keep the stowed attitude (upper surface ~5 deg nose-up
  relative to the TE, i.e. the chord line falls toward the trailing edge); the downforce comes from the cambered section
  plus the Gurney flap [EST L].
- Motion for the model: rise in ~5 s (speed > 80 km/h in SPORT / NORMAL / WET, > 130 km/h in AUTO), lower in ~7 s
  below 40 km/h; manual switch only when stationary with the ignition ON; a manually raised wing retracts automatically
  above 25 km/h [OFF H, OM-US p.171-172, SUPP p.26-28]. Animate the links as a 4-bar parallelogram rotating ~70-80 deg
  (from nearly flat in the bay to 20-25 deg from vertical), blade translating on a circular arc.
- End caps 76897 / 76898: flat body-colour plates under each tip, ~250 long (most of the tip chord) x ~60-80 deep,
  deepest at the trailing edge, flush with the blade's outer tip face (TTAC 8543258 shows the LH cap as a large flat
  rectangle; servicing-64 the RH cap) [MEAS L].
- The manual Up/Down rocker switch: on the end (side) face of the instrument panel, exposed in the driver's door
  opening, about mid-height (OM-US p.171 figure O24-026) [OFF H].
- Vimeo 111630526 (Lexus UK Bruntingthorpe film) could not be analysed frame by frame in this run [gap].

8.4 Nurburgring Package fixed wing (EPC 760776A inset, "W (Electrical Carbon Clear and Fixed Type)") [OFF artwork]:
one-piece clear-coated carbon blade 76891 (same part-number family) with integral downturned end plates (rounded
rectangles), carried on TWO upright stays bolted through the deck panel 76892 (bolts 90119-08721), with plugs 75857
closing the unused active-wing holes. Photos T_8985-T_8990 (GU11 VLL): the blade sits well above the deck on the two
raked pylons, its top below the roof [MEAS L].

## 9. Small aero parts (EPC 760814D "Mudguard & Spoiler 2/3" and 760839 "1/3")

| Item | Part nos. (EPC name) | Where (frame) | Shape and size | Finish | Source / conf. |
|---|---|---|---|---|---|
| Front lip (standard) | 76084-77010 "Spoiler Set, Front" = strip lip + centre pad 52421-77010 (rivets 69348-77060) | under the lower central intake, x -940 ... -850, |y| <= ~600 (between the side intakes), bottom z ~115 | thin black strip ~20-30 tall, protruding ~10-20, with a flat pad under the centre | black textured resin | [OFF EPC 760839]; size [MEAS-OFF M] |
| Front wheel-opening extension pads | 53851 (RH) / 53852 (LH) "Pad, Front Wheel Opening Extension" (screw 75545L) | under the front bumper's lower corners just ahead of each front tyre: x ~-700 ... -340, |y| ~610-875, z ~98-165 (seen on SUPP p.108 front and side views as a flat box ahead of each tyre) | channel-section deflector pad (tyre spat) with a flat bottom face at z ~118-120 and its top at ~145-165; footprint in the drawing ~360 long (x) x ~260 wide (y); EPC shows a bent channel bracket with 3 holes | black resin | [OFF EPC 760814D callout 1]; size [MEAS-OFF L] |
| NBR plate on the pads | 51477 "Plate, Engine Under Cover Side" (NBR only, x2) | on the pads above | flat plate | carbon / black | [OFF EPC, marked "Nurburgring Package"] |
| A-pillar spoilers ("front pillar fins") | 76851 (RH) / 76852 (LH) "Spoiler, Front" (2 screws 90166-50004 each) | at the foot of each A-pillar where it meets the windscreen: x ~+620-720, |y| ~620-660, z ~880-920 | small fin with a base flange, fin edge standing ~25-40 above the surface, ~100-120 long, raked with the pillar | body colour or black (photo too small; OM calls it "front pillar fin") | [OFF EPC callout 2; brochure p.11 "small turbulence-reducing fins" where the A-pillar meets the windscreen; OM-US p.162]; size [EST L] |
| Wing end caps ("rear side spoilers") | 76897 / 76898 | wing tips, |y| ~469, x ~3,050-3,330 (stowed) | see 8.3 | body colour | [OFF EPC callout 3] |
| Quarter fins (option code "W (QUARTER FIN)") | 76087 / 76088 "Spoiler Sub-Assy, Rear Side" with tapes 76781-76784; needs quarter panel 61601-77040 "with quarter fin" | locator arrows point at the upper rear quarter / C-pillar region above the haunch scoop | 76087: a long curved strip-fin; 76088: a curved vertical fin | primer grey (painted) | [OFF EPC]; location and purpose [L] - probably the Nurburgring Package "fin-type side spoilers" |
| Rear wheel-house front plates | 65631 (RH) / 65632 (LH) "Plate, Rear Wheel House, Front" (3 nuts 90189-06211 + screw 75545J each) | at the rear end of the sill, ahead of each rear tyre, under the lower side intake: x ~+2,150-2,240, |y| ~800-900, z ~140-200 | long narrow plate (~250-300 long x ~50-60 wide) with a down-turned rear end, a strake that guides sill airflow into / past the rear wheelhouse | black resin | [OFF EPC callout 4]; size [EST L] |
| NBR front splitter | 76084-77020 + lip 52421-77020 (27 screws 90269-05011) | full width, wrapping round the corners with upturned end plates | exposed carbon | | [OFF EPC 760839, "Nurburgring Package"] |
| NBR canards | 52112 (RH) / 52113 (LH) "Extension, Front Bumper", each a curved blade with tapes 75925-75936 (2 bolts each) | on the bumper's side face between the side intake and the wheel arch | two-piece curved blade ~150-200 long | exposed carbon | [OFF EPC 760839 marks them "Nurburgring Package"] - settles the canard dispute |

## 10. Haunch scoop internals and rear quarter glass

10.1 Scoop ("speed hole") geometry on the official side view [MEAS-OFF M] (left side drawn; mirror for right):
- Upper lip: nearly horizontal at z 1,015-1,020 from the fin tip (x ~2,045) back to x ~2,475 (z 1,003 there), then
  running into the haunch crest.
- Hooked fin (body colour, leading edge of the scoop): tip at (2,045, 1,012), curving down and forward through
  (2,085, 985), (2,105, 950), (2,090, 920) to the beltline at (2,040, 902).
- Inner (lower) lip of the mouth: from just behind the fin tip (2,065, 1,012) running rearward and down (2,150, 1,000),
  (2,250, 980), (2,290, 958), then curling back forward to (2,240, 925) and (2,185, 917): a hook opening rearward.
- So the mouth seen from the side is the hook-shaped region between the upper lip (z ~1,017) and the inner lip curve
  (z 917-1,012), x 2,045-2,290: ~245 long, 60-95 high, facing forward-outward; the duct then dives inboard and down
  inside the haunch. Inner walls satin black.
- From the front (SUPP p.108 front view and photo T6824 through the windscreen), the scoop mouth reads as a teardrop
  opening behind the C-pillar foot at |y| ~690-823, z ~900-1,007, whose inside shows a black diamond mesh [MEAS M].

10.2 "Grille, Radiator Side" 53112 (RH) / 53113 (LH) [OFF EPC 613787 + photo T6824]:
- A separate mesh grille fastened by 2 nuts (90179-06329) to the upper quarter panel 61601 at the duct throat, about
  150-250 mm inside the mouth.
- Shape (EPC): a teardrop / leaf outline, rounded end down, pointed end up, aspect ~2:1; size ~150 wide x ~250 tall
  [EST L from the visible opening in T6824 (~130 x 140 visible past the A-pillar)].
- Mesh: square cells set at 45 deg (diamonds) in the EPC art, ~8 cells across; in T6824 the visible mesh has diamond
  cells ~15-18 mm, strand ~2 [MEAS L]; satin black resin.
- Depth of the scoop to the grille: ~150-250 [EST L]; the duct continues down and back to the radiator in the rear
  overhang (route: other briefs).

10.3 Rear quarter glass 62713 (RH) / 62714 (LH), polycarbonate [OFF SUPP p.80; EPC 613791B]:
- EPC outline: a "7"-shaped flag: straight top edge along the roof rail, straight front edge along the door-frame rear
  post, and a concave curved rear-lower edge that follows the scoop fin; a strip moulding 62129 runs along the top;
  2-4 guide pins 69998 and clips 62124.
- Placed on the side view [MEAS-OFF + EST M]: front-lower corner (2,028, 1,000); front-upper corner = DLO rear-top corner
  (2,060, 1,118); top edge along the roof rail to the rear tip (~2,210, 1,092), tip radius ~15; concave lower edge back
  through (~2,150, 1,045) and (2,080, 1,012) to the front-lower corner. Visible area only above the scoop's upper lip
  (z > ~1,017): a slim triangle ~170 x ~100; the rest is hidden behind the fin and lip. |y| ~ 640-690 (tumblehome 30-48
  deg) [EST].
- Finish: clear polycarbonate with a black frit / black-out border; the adjacent pillar has black-out tapes 75915/75921/
  75923 [OFF EPC].
- The front quarter glass is a separate part: "Window Assy, Front Side Fix" 62110 (RH) / 62120 (LH), a tall right-angled
  triangle in its own frame (moulding 62279 / 62267) at the front of the door frame [OFF EPC 613791B].

## 11. Glazing graphics

| Item | Value | Basis / conf. |
|---|---|---|
| Windscreen glass | 56101-77010 "*IRCL, T=4.76, GREEN" (IR-cut, 4.76 mm, green tint); adhesive dam perimeter ~2,883 mm | [OFF EPC, via official-sources.md] |
| Windscreen black frit, header (top) | ~20 +/-10 wide, plain band; mirror-mount pad dark area at the top centre (~60 x 40) | [MEAS L, T_6824 full size] |
| Windscreen frit, sides (along the A-pillars) | ~30 +/-10, tapering to ~20 near the header | [MEAS L] |
| Windscreen frit, base | ~60-80 (hides the wiper park and cowl junction); reads as a black band ~40-60 tall in front views | [MEAS L] |
| Windscreen geometry (centre line) | glass base (520 +/-35, 895), glass top (1,290 +/-40, 1,177); local slope 21.8 deg (x 600-800), 21.3 (800-1,000), 19.3 (1,000-1,200); chord 20.2 deg; transverse crown ~60 at x 1,000 | [MEAS-OFF M] |
| Rear (hatch) glass | 68105-77010 in the CFRP frame 68607 (weatherstrip 67881); printed defogger + antenna (OM) | [OFF] |
| Rear-glass defogger lines | 24 +/-1 transverse heater lines at ~28-29 mm pitch along the glass (period 17 px in T6827 = 30 mm raw / 1.08 height correction / cos 12.8 deg); 22-23 counted directly in the rear view T_6825 (spacing growing from 8.5 to 12 px with perspective). Lines span the clear area between vertical bus bars hidden in the side frit; slightly bowed in plan, following the glass's convex lower edge | [MEAS M] |
| Rear-glass antenna | printed elements in the forward (upper) ~100-150 mm of the glass, above the heater grid near the roof joint: 2-3 transverse lines plus a rectangular loop / feeder on one side | [OFF existence, OM; layout MEAS L from T6827] |
| Rear-glass frit | top (hinge side) ~15-20, bottom ~35-40, sides ~60-80 (the sides curve away and read wider) | [MEAS L, T_6825] |
| Door drop glass | framed (sash) door; glass ~x 1,180-2,000, base |y| ~740 at z ~880 rising to |y| ~586-560 at the DLO top (z ~1,150): chord 29-31 deg from vertical; cylindrical about a fore-aft axis with radius ~1,300-1,600 (sagitta ~6-8 over the ~315 mm chord); almost straight in plan (R > 10 m); dot-matrix frit fade along the rear edge at the door-frame post (TTAC photo) | [MEAS M for the chord, EST L for radii] |
| Front fixed quarter glass | 62110 / 62120 in its own frame, triangle x 760 -> ~1,180 at the base, apex at the A-pillar / divider top | [OFF EPC; MEAS-OFF] |
| Rear quarter glass | polycarbonate, section 10.3 | [OFF] |

## 12. Opening geometry

| Item | Hinge / axis | Opening | Supports | Source / conf. |
|---|---|---|---|---|
| Side door | two hinges 68710 / 68720 per door (upper and lower; pins 68791 x4; holders 67191 / 67193); axis near-vertical at x 730-760, |y| 865-885, hinges at z ~310 and ~640, axis leaning ~2-4 deg inboard at the top (follows the A-pillar) | swings straight out (no dihedral); max ~65 deg (T_6819 overhead photo of the open LHD door) | door check 68610 / 68620 | hinge parts [OFF EPC]; positions and angle [EST L-M] |
| Bonnet | rear-hinged; hinges 53410 (RH) / 53420 (LH) at the bonnet's rear corners under the cowl, transverse axis at x ~+500-540, z ~855-865, |y| ~520-600 | ~35-45 deg on the prop rod | CFRP support rod 53440 (stored across the bonnet underside behind the leading edge in clips 53452 x2); lower end into a slot on the RIGHT side of the engine bay near the headlamp, upper end into a slot on the bonnet underside near its front-right corner; release lever in the cabin + auxiliary catch pushed to the left; lock 53510 at the front centre | [OFF OM-US p.250-251, EPC 533346]; axis and angle [EST L] |
| Rear hatch | two upper hinges 68801 at the roof / hatch-glass joint; hinge line x ~2,225-2,235, z ~1,175-1,180 (kink in the side view), hinges at |y| ~380-450 | ~50 +/-10 deg [EST] | two gas stays 68950 (RH) / 68960 (LH) with ball studs 68961 x4, short struts near the hatch's forward sides (body end on the C-pillar inner ~x 2,350, |y| ~520, z ~1,000; hatch end on the frame ~x 2,500, |y| ~480, z ~1,110 closed) | parts [OFF EPC 676598B]; geometry [EST L] |
| Fuel lid | hinged on its FRONT edge (spring-loaded gooseneck hinge 77360-30070); left rear fender only, lid x ~2,140-2,370, z ~730-862 | swings forward ~150-170 deg (OM figures show the lid's inner face toward the viewer with the cap hung on it) | electric opener (switch on the instrument panel) + lever behind a cover in the luggage area | [OFF OM-US p.49-50 figures; EPC fuel group] |

## Resolved contradictions

Only the contradictions that touch this assignment are resolved here. "Wrong in" names the file holding the value to be
corrected later (no other file was edited).

| Topic | Correct value | Evidence | Wrong in |
|---|---|---|---|
| Windscreen base / cowl on the centre line | bonnet rear edge x ~+505 (+/-35), z ~878; glass base x ~+520 (+/-35), z ~895; glass lower corners at the A-pillar feet x ~+640-700, z ~880-890 | 5.4: SUPP p.108 side view (glass reaches z 890 at x ~512), front view (877 / 890 / 901 lines at y = 0), T6827 boundary at +500...+575 | exterior-front.md (+340, 800: x ~180 and z ~95 too low); interior-cabin.md (660, 923: ~140 too far back); exterior-side-rear.md (520, 890) is right; chassis.md "z ~900" is right for the glass base |
| Windscreen header (glass top, centre) | x ~1,290 (+/-40), z ~1,177 | front view y = 0 header line z 1,175; side-view top line reaches 1,167-1,182 at x 1,250-1,300 | exterior-side-rear.md (1,380, 1,200) gives the roof skin, not the glass top; exterior-front.md (~1,350, ~1,150) is ~60 too far back and ~25 low; interior-cabin.md (~1,300, 1,171) is right |
| Windscreen rake | chord 20.2 deg (base to header); local 21.8 deg low, 19.3 deg high | side-view top line slopes 0.40 / 0.39 / 0.35 | exterior-front.md 22 +/-2 (chord 19) and exterior-side-rear.md 19.8 are both within 1-2 deg; use the measured profile |
| A-pillar base / DLO front corner | three different points: A-pillar outer foot / windscreen corner (x ~640-700, |y| ~620-650, z ~880-890); DLO front corner = vent-glass front-bottom corner (760, |y| ~740, 854); structural A-pillar base inside the body further back | side view vertex at (760, 855); front view pillar foot at |y| ~640, z ~880 | exterior-front.md (+680, 855) mixes the two (x of one, z of the other); chassis.md x +850 is a structural (inner) point, not the skin |
| Roof peak x | crown x 1,700 +/-50, flat (+/-0.5) from 1,600 to 1,800, z 1,220 | 7.1 sub-pixel side-view profile | identity.md 1,450-1,650 (too far forward); exterior-front.md +1,890 (too far back); exterior-side-rear.md and interior-cabin.md right |
| Front-fender crest over the front axle | z 846 at x 0 (crest at |y| ~780) | 3.2 side-view silhouette + front-view crest line | exterior-front.md ~780-797 (crown point (+96, 797)) |
| Front wheel arch | opening edge r 375 (front) / 385 (top) / 393 (rear) about (0, 333), top z 718; lip-roll crest r ~408-421, top z 741 | 3.3 radial scan of the official drawing | exterior-front.md (r 370, top 705) slightly low; exterior-side-rear.md (r ~400, top ~745) is the lip-crest line, not the opening; identity.md (716; 393/375/368) matches the opening |
| Rear arch top | opening z 707 (r 374), lip crest z 730 (r 397) about (2,605, 333) | 3.4 | identity.md 700-720 = opening; exterior-side-rear.md ~735 = crest line (both right for different lines) |
| Wheel-centre height | 333 on the official drawing (loaded radius); use 333-335 | 3.1 tyre circle r 345.5 sunk 15 below ground | exterior-side-rear.md "~340 (drawing)" is a misreading of the same drawing |
| Front-fender maximum half-width | 938 at x ~+100 (1,876 across), at z ~350-650 | official front view 934-939; plan T6827 (exterior-front.md) 938 | exterior-side-rear.md 925 at x 160 (normalisation by 0.974 applied to the whole plan); identity.md 932 within tolerance |
| Rear-haunch maximum | 947.5 (official width) flat from x ~2,550 to ~2,740, centre x ~2,650; vertical flank from z 200 to 725 | T6827 upper edge minimum at x_img 735-835; official front/rear views | not a real conflict: exterior-side-rear.md's 2,550 is the start of the plateau, identity.md's 2,660 its centre |
| Tail corner plan half-width | both values lie on the same steep tail curve (slope ~-3.5 mm per mm at x ~3,450): 632 at 3,440 implies ~562 at 3,460 | interpolation of exterior-side-rear.md's table | no correction needed; identity.md (569 at 3,460) and exterior-side-rear.md (632 at 3,440) agree within ~7 |
| "F" fender badge | centre x +505 +/-20, z 685 +/-15, |y| ~920; ~73 x 25-30 | re-measured on TPC-2015 light-5 with its camera scale (490, 696, 73 x 25); earlier briefs 505-545 / 677-680 | exterior-side-rear.md x 545 is ~40 too far back; others within tolerance |
| Lowest front lip | bottom of the black lip z 115 +/-7 at x -940 ... -850 (EU); ~4 lower on US-spec | 4.2-4.4: drawing 121-124, 7.2 deg approach needs 116 | exterior-front.md z 100 (too low); exterior-side-rear.md 122 is the raw drawing value |
| Bonnet vents | symmetric pair; centroid (x +65 +/-40, |y| ~307); outline in 5.2 | T6824, TPC004 symmetric; T6827 re-traced with perspective correction; EPC axonometric explained | official-sources.md ("one forward-left of centre, one rear-centre") misreads the oblique EPC view; exterior-front.md (0, 315) and exterior-side-rear.md (140, 295) bracket the corrected value |
| Front-fender vent | none; seal 53882 is "Seal, Front Fender Main" at the fender's rear flange | section 6 | official-sources.md |
| Bonnet extent | leading edge x ~-835 (centre; slot at -845) to rear edge +505 (centre) / +540-560 (corners); edge nearly straight across | 5.4 | exterior-front.md rear edge +340 centre / +500 corners; powertrain.md underside "-820 ... +850" (the bonnet ends ~300 mm earlier) |
| Engine vs bonnet packaging | bonnet outer surface on the centre line: x -600: 720; -400: 779; -200: 815; 0: 843; +200: 863; +400: 878; +500: 880. With ~30 for the CFRP skin + inner frame and ~15 clearance, the engine envelope under the bonnet is z <= ~800 at x 0, ~820 at +200, ~835 at +400; aft of x ~+500 the cowl (z ~880-890) and dash take over | 2.1-2.3, 3.2, 7.1 (side view) | powertrain.md's surge-tank top z ~870 over x +60 ... +700 is 35-70 too high (or the tank sits further aft, under the cowl); exterior-front.md's bonnet centre line (760 at x 0) is ~80 too low, which is why the clash looked worse |
| Minimum ground clearance 110 vs 115 | both official: 110 = US "minimum ground clearance" (SUPP p.100/108); 115 = EU/JP "minimum running ground clearance" (brochure, lexus.jp, lexus.com). Same body, same overhangs; treat as a definition / market difference; model the EU car at 115 at its lowest point (x ~+550 under the floor front) | 4.1, 4.3 | none wrong; files should cite both |
| Approach / departure angles | as built (lip and diffuser included): approach 7.1-7.2 deg, break-over 11.1 deg, departure 11.6 deg (EU and US); brochure 9.4 / 19.2 deg reproduce only when measured to the painted bumper skins | 4.2 tangent-line test against the official drawing | exterior-side-rear.md (9.4 / 19.2 "govern", and its advice to raise the drawn lower rear outline) - keep the drawn outline; identity.md estimates ~10 / ~20 superseded; chassis.md 7.2 / 11.6 right |
| Door hinge axis | x 730-760, |y| 865-885, hinges at z ~310 / ~640, axis leaning ~2-4 deg inboard at the top; 2 hinges per door | 12 (EPC 676597 + door outline) | interior-cabin.md (x ~790, |y| ~900) slightly too far back and outboard; exterior-side-rear.md within range |
| Active-wing manual switch | Up/Down rocker on the side (end) face of the instrument panel, visible only with the driver's door open | OM-US p.171 figure O24-026 | interior-cabin.md (switch behind the folded passenger seat) |
| Active-wing retract speed | lowers below 40 km/h (25 mph) in every mode; rises above 80 km/h (SPORT / NORMAL / WET) or 130 km/h (AUTO); a manually raised wing retracts above 25 km/h | OM-US p.171 table | identity.md ("LFA retract speed not found") |
| Nurburgring Package canards | they exist as NBR option parts: "Extension, Front Bumper" 52112 (RH) / 52113 (LH), two-piece carbon blades, in the EPC block labelled "NURBURGRING PACKAGE" (sheet 760839) | EPC artwork | chassis.md ("canards NOT named in official releases" - true for releases, but the Toyota parts catalogue lists them) |

## Part list

Only parts not already listed in the other briefs, or corrections to their entries.

| id | name | category | zone | visible | description | key facts |
|---|---|---|---|---|---|---|
| cowl-top-panel | Cowl top panel and louvre | body | exterior | yes | Black panel between the bonnet's rear edge and the windscreen base that houses the parked wiper and lets air into the HVAC intake. | Panel, Cowl Top, Outer 55711 + louvre 55708 [OFF EPC]; centre x ~+505...+520, z ~878-895; ends turn up at the A-pillar feet |
| windscreen-frit | Windscreen ceramic frit border | glazing | exterior | yes | Black printed border that hides the bonding bead and shields it from UV. | header ~20, sides ~30, base ~60-80 [MEAS L] |
| a-pillar-spoiler | A-pillar spoiler ("front pillar fin") (L/R) | aero | exterior | yes | Small fin at the foot of each A-pillar that calms the airflow where the pillar meets the windscreen; the passenger-side one also shelters the parked wiper tip. | Spoiler, Front 76851 / 76852, 2 screws each [OFF EPC]; ~100-120 long, 25-40 tall [EST] |
| front-wheel-opening-pads | Front wheel-opening extension pads (L/R) | aero | underbody | yes | Black deflector pads under the bumper corners just ahead of the front tyres that keep air off the tyre face. | 53851 / 53852 [OFF EPC]; x -700...-340, |y| 610-875, bottom z ~118 [MEAS-OFF L] |
| rear-wheelhouse-front-plates | Rear wheel-house front plates (L/R) | aero | underbody | yes | Narrow strakes at the rear end of each sill, ahead of the rear tyres, guiding sill air past / into the rear wheelhouse. | 65631 / 65632, 3 nuts + 1 screw each [OFF EPC]; ~250-300 x 50-60 [EST L] |
| wing-end-caps | Active-wing end caps (L/R) | aero | exterior | yes | Flat body-colour plates hanging below each wing tip that act as small end plates. | 76897 / 76898 [OFF EPC]; ~250 x 60-80 [MEAS L] (replaces "wing-end-plates" in exterior-side-rear.md) |
| wing-brackets | Wing brackets and link covers (L/R) | mechanism | exterior | yes (wing up) | Brackets under the blade that carry the link heads, with covers over the tray openings. | brackets 76791 / 76792; covers 76893 / 76894 [OFF EPC] |
| wing-deck-tray | Wing deck tray (wing bay) | body | exterior | yes (wing up) | Fixed gloss-black tray under the active wing with two slots for the links. | Spoiler, Rear No.2 76892 [OFF EPC]; replaces "wing-bay" |
| wing-lift-mechanism | Wing lift mechanism | mechanism | exterior | no | Box frame across the deck with a central electric drive and a link tower each side; raises the blade on parallel links. | Spoiler Sub-Assy, Rear 76085 [OFF EPC]; links lean 20-25 deg rearward when up [MEAS L] (correction to "wing-links"/"wing-actuator": 4 links, of which 2 have telescopic barrels) |
| quarter-fins | Quarter fins (L/R, option "W") | aero | exterior | yes (option) | Optional fins on the upper rear quarters (probably the Nurburgring Package "fin-type side spoilers"). | 76087 / 76088 + quarter panel 61601-77040 [OFF EPC]; location [L] |
| haunch-scoop-grille | Haunch-scoop radiator grille (L/R) | cooling | exterior | yes (through the scoop) | Teardrop mesh at the throat of each haunch scoop that keeps debris out of the radiator duct. | Grille, Radiator Side 53112 / 53113, 2 nuts [OFF EPC]; ~150 x 250, diamond cells ~15-18 [EST L] |
| front-quarter-glass | Front fixed quarter glass (L/R) | glazing | exterior | yes | Small fixed triangular window at the front of the door frame, ahead of the drop glass. | Window Assy, Front Side Fix 62110 / 62120 with its own frame [OFF EPC] (correction: a separate assembly, not just "vent-glass" in the door) |
| rear-glass-heater | Rear-glass defogger and antenna print | glazing | exterior | yes | Printed heater lines that clear the hatch glass, plus the radio antenna elements. | 24 +/-1 lines at ~28-29 pitch; antenna in the forward ~100-150 [MEAS M/L] |
| hood-hinges | Bonnet hinges (L/R) - correction | body | engine-bay | no | Pivots at the bonnet's rear corners under the cowl. | 53410 / 53420 [OFF EPC]; axis x ~+500-540, z ~855-865, |y| ~520-600 [EST] |
| hood-lock | Bonnet lock, release lever and cable - correction | body | engine-bay | no | Front-centre lock opened by a cable from the cabin lever, with an auxiliary catch. | lock 53510, cable 53630, lever 53601 [OFF EPC] |
| hatch-stays | Rear-hatch gas stays (L/R) - correction | hardware | interior | no | Gas struts that hold the glass hatch open. | Stay Assy, Back Door 68950 / 68960, ball studs 68961 x4 [OFF EPC]; geometry [EST L] |
| fuel-lid-hinge | Fuel-lid hinge | hardware | exterior | no | Spring-loaded gooseneck hinge on the lid's front edge. | 77360-30070 spring [OFF EPC]; lid swings forward ~150-170 deg [OFF OM figures, angle EST] |
| nbr-canards-epc | Nurburgring canards - correction | aero | exterior | yes (NBR) | Two-piece carbon blades on the front bumper sides. | Extension, Front Bumper 52112 / 52113 [OFF EPC, NBR block] |

## Reference images

| URL | Shows | View | Resolution | Measurement use |
|---|---|---|---|---|
| https://assets.sia.toyota.com/publications/en/om-s/OM77021U/pdf/11LFA_OM77021U_101207.pdf (PDF p.110 = printed p.108) | OFFICIAL front view, rear view, left side elevation (drawing S401-01) | orthographic | vector; rasterise at 1200 dpi -> 6615 x 10158 | YES - best source; mappings in "How the official drawing was measured" |
| same PDF, PDF p.102 (printed p.100) | transport angles table + side sketch with the angle lines | side | vector | angle definitions |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6827.jpg | true top view (white car) | plan | 3000 x 2400 | YES with height correction (camera ~8 m; magnification 1.05 at z 880, 1.096 at z 1,150); centre line y_px ~1,061-1,072 |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6824.jpg | front, raised camera; bonnet vents, frit, haunch-scoop mesh seen through the windscreen | front | 3000 x 2400 | symmetry checks; shapes |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2015/05/Lexus-LFA-TPC-2015-004-scaled.jpg | front studio (blue UK car), bonnet vents and shut lines, EU plate | front, high | 2560 x 1703 | shapes only (heavy foreshortening) |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2015/05/Lexus-LFA-TPC-2015-light-5-scaled.jpg | right side, studio | side | 2560 x 1703 | F badge, fender flank (wheel centres (1812,1077)/(737,1061), 2.42 mm/px at the wheel plane) |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6825.jpg | rear studio; hatch glass with defogger lines and frit | rear | 3000 x 2400 | defogger count, frit |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6830.jpg | raised active wing, links, tray | rear 3/4 close | 3000 x 2400 | wing mechanism shape |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2014/03/LFA-servicing-64-scaled.jpg | raised active wing on the blue car, both link pairs, end cap, tray, HMSL, LFA badge | rear 3/4 high | 2560 px | wing / end-cap shape (best overall wing photo) |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6841.jpg | side on track with the wing raised (MIRRORED image) | side | 3000 x 2400 | link inclination, raised height (L) |
| https://cdn-fastly.thetruthaboutcars.com/media/2022/06/29/8543258/vellum-venom-2012-lexus-lfa.jpg?size=1200x1200&nocrop=1 | wing links, LH end cap, tray slot | detail | 720 x 810 | shapes |
| https://cdn-fastly.thetruthaboutcars.com/media/2022/06/29/8543234/vellum-venom-2012-lexus-lfa.jpg?size=1200x1200&nocrop=1 | haunch scoop mouth, fin, rear quarter glass, door-handle pocket, drop-glass dot frit | detail | 1200 x 675 | shapes |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6828.jpg | left haunch scoop, fin, quarter glass, fuel lid, key cylinder | high side close | 3000 x 2400 | shapes |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2011/10/T_6819-scaled.jpg | LHD door open, from above | overhead 3/4 | 2560 px | door opening (~65 deg, L) |
| https://media.lexus.co.uk/wp-content/uploads/sites/3/2014/03/LFA-servicing-46-scaled.jpg and -45-scaled.jpg | blue car from directly above (workshop) | plan | 2560 px | second plan source (not yet measured) |
| https://epc.partsbooster.com/schemas/toyota/79e4f3d7ce376a76c18653f3a058052e.png | EPC hood & front fender (vents, insulator, fender, seal 53882) | exploded | 1592 x 1099 | part break-up |
| https://epc.partsbooster.com/schemas/toyota/14e9d8e0771420f40623164119e476ff.png | EPC small aero locator (53851, 76851, 76897, 76087, 65631) | locator | 1592 x 1099 | positions of small aero parts |
| https://epc.partsbooster.com/schemas/toyota/e9b47eaf4a07d5399bfb473c51a15490.png | EPC active and fixed wings | exploded | 1592 x 1099 | wing parts |
| https://epc.partsbooster.com/schemas/toyota/6bcda2e4c022f9f7ac291680fa5b898d.png | EPC front lip (std) and NBR splitter + canards | exploded | 760 x 1112 | lip / canards |
| https://epc.partsbooster.com/schemas/toyota/e4c5f3793c8cd1e006a60910fe29ee39.png | EPC side member incl. Grille, Radiator Side 53112 | exploded | 1592 x 1099 | scoop grille shape |
| https://epc.partsbooster.com/schemas/toyota/b851b64218dafc01a82297140e6851ec.png | EPC quarter windows (front fixed 62110/62120, rear 62713/62714) | exploded | 760 x 1112 | glass outlines |
| https://epc.partsbooster.com/schemas/toyota/2a0a7bd6ec571816f91c9fedf092c92d.png ; https://epc.partsbooster.com/schemas/toyota/d6ed33fc00e8fd7eaa1f247d06ba327e.png | EPC back door glass / frame; hinges 68801, stays 68950/68960 | exploded | 760 x 1112 | hatch parts |
| https://epc.partsbooster.com/schemas/toyota/307dfd4dc205cc3b4346bfde644bdbe2.png ; https://epc.partsbooster.com/schemas/toyota/3fe7c34f0bda7f550ee1859c92f0a6d8.png ; https://epc.partsbooster.com/schemas/toyota/7a75a18eabe90adc7aef0aef111ce0b7.png | EPC hood hinges + prop rod; door hinges + regulator; cowl + windscreen | exploded | 760 x 1112 | opening hardware |
| https://assets.sia.toyota.com/publications/en/om-s/OM77006U/pdf/OM77006U.pdf (PDF p.31, 51, 173, 252-253) | hatch release, fuel lid figures, wing switch figure, bonnet opening + prop rod | line art | vector/raster | opening hardware, switch location |
| http://lfa-registry.com/images/brochures/1/2012-Lexus-LFA_Page_16.jpg and _Page_11.jpg | brochure spec page (9.4 / 19.2 deg, 115 mm) and aero page (Gurney flap TE, A-pillar fins, underbody photo) | scans | 1700 x 2200 | specs |

## Gaps and estimates

1. Feature heights on the front face come from the official drawing; photo-based heights in exterior-front.md are 30-100
   mm lower. The drawing's own front and side views agree for the side marker, but its bonnet vents are drawn ~25 mm
   higher than the side view allows - the drawing is an illustration, single features +/-15 mm.
2. The transverse sections (section 2) combine measured points (starred) with interpolated surfaces; door-scoop depth
   (~45), shoulder-shelf shape, bonnet dome and crest lateral positions are estimates (+/-20-30). A second plan source
   (LFA-servicing-45/46 overhead shots) was found but not measured.
3. Plan measurements from T6827 depend on an assumed camera height (~8 m from the haunch-width check); a different height
   shifts high features by up to ~35 mm in x. T6827 also shows the bonnet vents ~19 px off the body centre line, which the
   front photos contradict - treated as a photo artefact.
4. Bonnet-vent recess depth (~20-30) and mesh cell size (~25 x 14) are estimates.
5. Active wing: no official span, chord, incidence, raised height, travel or link dimensions. Planform (crescent,
   chord 244-281, span ~940-960) is measured [M]; raised height (~170 +/-50), rearward travel (~50-70), link lengths
   (~180-220) and inclination (20-25 deg) are photo estimates [L]. The Lexus UK Bruntingthorpe video (vimeo 111630526)
   was not analysed.
6. Small aero parts: positions come from the EPC locator (exact) and the official drawing (pads); sizes of the A-pillar
   spoilers, rear wheel-house plates and quarter fins are estimates; the quarter-fin location and its link to the
   Nurburgring "fin-type side spoilers" are unconfirmed.
7. Haunch scoop: grille 53112 size (~150 x 250), cell size and scoop depth (~150-250) are estimates; no photo looks
   straight into the duct.
8. Rear quarter glass: outline placed from the EPC shape and the drawing lines; the hidden part behind the scoop lip is
   estimated.
9. Glazing: frit widths are L (one photo per pane, perspective); defogger count 24 +/-1 and pitch ~28-29 are M; antenna
   layout L; door-glass curvature radii are estimates.
10. Opening geometry: door opening ~65 deg, bonnet ~35-45 deg, hatch ~50 deg, gas-stay mounting points, hinge heights and
    the fuel-lid swing are estimates; only the hinge part numbers/counts, hinge sides and operating sequences are official.
11. No official NBR approach angle; NBR splitter and canard sizes not re-measured here.
12. Not addressed (outside this assignment): rear-corner openings / fog lamps, exhaust tips, powertrain internals,
    interior positions (H-point, pedals), paint codes, wheels and brakes.
