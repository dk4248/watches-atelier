# ASTON MARTIN DBS 770 ULTIMATE (COUPE): OFFICIAL AND DOCUMENTARY SOURCES

(What Aston Martin itself publishes, and what is derived from its documents: press releases and
image galleries, model pages, owner's guides, configurator, heritage pages, service documents,
parts catalogues / EPC diagrams. Research date 2026-10-25.)
STATUS: complete. Sections 1-8 = official documents; section 9 = parts-catalogue hierarchy (full crawl); then Part list, Reference images, Gaps.

Conventions: mm, kg, degrees. Vehicle frame = OEM body grid: origin on the ground under the FRONT axle
centreline on the car's centre plane; +X rearward (rear axle at x = +2805), +Y to the driver's right,
+Z up; kerb ride height. Left-hand drive described; RHD differences noted where a source gives them.
Tags: [OFF] Aston Martin source (URL given), [REV] press/auction/dealer/third-party catalogue,
[MEAS] derived from other numbers (arithmetic shown), [EST] engineering estimate. Confidence H/M/L.
Sister-model rule: the DBS Superleggera (2018-2023, "DBS SL" below) is the parent car. A fact from a
DBS SL source is tagged "(DBS SL)". It is carried to the 770 Ultimate only when a 770 source confirms
it, or when no 770 source lists that item as changed (then tagged "carry-over [EST]").

## Sources (primary first)

| # | Source | URL | Status / access |
|---|---|---|---|
| S1 | 770 Ultimate launch press release, 18 Jan 2023, Gaydon (astonmartin.com news copy) | https://www.astonmartin.com/en/our-world/news/2023/1/18/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martin-s-super-gt-flagship | LIVE, plain HTML (curl works); one hero image 9000x6000 px: https://www.astonmartin.com/-/media/common/news/1f02ecce2a1246f6d8473bfab1b30b5a.jpg |
| S1a | Same release on the media site, with the 27-image gallery and a PDF | http://web.archive.org/web/20230118132822/https://media.astonmartin.com/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martins-super-gt-flagship/ | live URL 404 (media site rebuilt 2024; search for "DBS 770" returns nothing; on the 2026-10-25 re-check the live URL did not respond at all - connection timeout - treat as DEAD); archived copy complete (re-checked: 28 picids = 27 images + the PDF picid 83822); WebFetch refuses web.archive.org, curl works; the in-app browser is refused on web.archive.org |
| S2 | Teaser "DBS 770 Ultimate", 4 Jan 2023 | https://www.astonmartin.com/en/our-world/news/2023/1/4/dbs-770-ultimate (media copy: http://web.archive.org/web/20230104172334/https://media.astonmartin.com/dbs-770-ultimate/) | LIVE; hero image 9504x6336 px: https://www.astonmartin.com/-/media/common/news/6e44c07387b4eab35ad9edc897984c4e.jpg |
| S3 | "DBS 770 Ultimate raises 750,000 Swiss Francs at charity auction", 20 Feb 2023 | https://www.astonmartin.com/en/our-world/news/2023/2/20/aston-martin-dbs-770-ultimate-raises-750-000-swiss-francs-at-charity-auction | LIVE; image 2500x1667: https://www.astonmartin.com/-/media/common/news/b413b54c6c874e6d02fdec58ebd10331.jpg |
| S4 | Model page "DBS 770 Ultimate Coupe" (Engineering 5 tiles + Design 4 tiles + spec link) | http://web.archive.org/web/20231004094744/https://www.astonmartin.com/en/models/dbs-770-ultimate (also 20240828190929); tiles: .../dbs-770-ultimate/models-overlay-page---engineering-tile-1?m=1 ... -5, design-tile-1 ... -4 (archived 20240226) | removed from the live site (live URL redirects to Vanquish); spec sub-page (/specification?m=1&modelId=363fdaf2-3b13-413b-98de-83e1c4337ae4) was never archived |
| S4v | Model page "DBS 770 Ultimate Volante" | http://web.archive.org/web/20240619145044/https://www.astonmartin.com/en/models/dbs-770-ultimate-volante | archived only |
| S5 | DBS SL launch release, 26 Jun 2018, with full specification and dimension table | https://www.astonmartin.com/en/our-world/news/2018/6/26/introducing-the-new-dbs-superleggera-two-illustrious-names-one-magnificent-super-gt | LIVE |
| S6 | DBS SL Owner's Guide 20MY, English/Europe, part no. LY73-19A321-AA, Issue 1 Aug 2019, 331 pp, 37.5 MB | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf | LIVE PDF; text layer extractable (pdftotext); dimension drawings (pp. 12.42-12.43) are raster images with no text layer |
| S6a | Owner's-guide index API (JSON; the web page needs JavaScript) | https://www.astonmartin.com/api/v1/owner-guides/search?model=DBSSuperleggera&limit=200 | LIVE; 40 PDFs: 19MY (KY73-19A321/322-xx, 22 languages) and 20MY (LY73-..., 18 languages); NO 21MY-23MY and NO "DBS 770 Ultimate" guide; no rescue cards for this model |
| S7 | Aston Martin Service Policy Letter SPL-30-1299 (16 Aug 2019) "DBS Superleggera Volante - Essential Aftersales Launch Information" (filed with NHTSA) | https://static.nhtsa.gov/odi/tsbs/2019/MC-10164707-9999.pdf | LIVE PDF; proves that a Workshop Manual, an Electrical Information manual with "3D System Views, 3D Component Locations", and a Parts Manual exist, all dealer-only in "Technical Hub" (fact-check: the letter places the Electrical Information, a "3D MSP Manual" and the maintenance sheet in Technical Hub explicitly; it names the Workshop Manual and Parts Manual without giving their portal, so "Technical Hub" for those two is [EST]) |
| S8 | Aston Martin configurator | https://configurator.astonmartin.com/ | LIVE; Angular single-page app + cloud-streamed real-time 3D (stream host gorilla.streaming-services.astonmartin.com); today offers only DBX, Vantage, Vanquish, DB12, Valhalla: no DBS of any kind |
| S9 | Aston Store (Nicholas Mee & Co., independent Aston Martin parts specialist) "DBS Superleggera Parts (2018-2024)" catalogue: 15 systems, 277 group pages (228 with part tables, 3489 rows, 2559 part numbers; totals approximate, see §9.0 re-crawl), 177 distinct 1080x1080 OEM-style EPC illustrations | https://www.astonstore.co.uk/product-category/complete-catalogue-new/aston-martin-dbs-superleggea-parts/ | LIVE, plain HTML (curl works). Includes 770-specific groups ("DBS 770 Bonnet Vents", "DBS 770 Front Bumper"). Table-to-diagram mapping is loose (see §9). [REV] for the tables; illustrations are OEM-style catalogue renders |
| S10 | Heritage "Past models" pages | https://www.astonmartin.com/en/models/past-models | LIVE; only the 1967 DBS (/past-models/dbs) and the 2007 DBS (/past-models/dbs-dbs-volante) exist; no DBS SL or 770 page |
| S11 | NHTSA recall records for DBS SL (passenger/front-seat airbag fasteners) | https://api.nhtsa.gov/recalls/recallsByVehicle?make=ASTON%20MARTIN&model=DBS%20SUPERLEGGERA&modelYear=2019 | LIVE; campaigns 19V806000 and 20V604000; none for 2023 DBS / 770 |
| S12 | Eurospares Aston Martin EPC (interactive exploded diagrams) | https://www.eurospares.co.uk/aston-martin/dbs | LIVE (JS; cookie wall); covers only the 2007-2014 DBS, NOT the DBS SL/770; useful only for generic Ford-era fasteners |

Search-budget note: the shared web-search budget for this run ran out part-way; after that only
direct fetches of known URLs were used (no search-engine queries). Gaps this caused are listed at
the end.

======================================================================
## 1. Identity, production and the official 770-specific facts
======================================================================

All rows [OFF] S1 (live) unless tagged otherwise. Confidence H.

| Item | Official value / text |
|---|---|
| Name | "DBS 770 Ultimate" (also printed "DBS770 Ultimate"); body styles Coupe and Volante |
| Announcement | Teaser 4 Jan 2023 (S2: "Only 499 examples. Uncaged early 2023"); full reveal 18 Jan 2023, Gaydon, UK; the Volante was ANNOUNCED in the same 18 Jan release ("Available in both Coupe and Volante form", S1); a separate Volante image release in Apr 2023 is [REV, unverified - fact-check 2026-10-25 could not confirm the date] |
| Run | 499 total = 300 Coupes + 199 Volantes; "all examples sold ahead of release"; "Order book already closed" |
| Production / delivery | Production from Q1 2023; first deliveries Q3 2023; "marks the end of current DBS production" |
| Plant | Gaydon (dateline; owner's guide address Banbury Road, Gaydon, Warwick CV35 0DB) |
| Car No. 1 | first hand-built Coupe, Ultramarine Black paint, Trophy Silver livery touches, Q by Aston Martin "Cote d'Azure Blue" interior; auctioned 750,000 CHF, Gstaad, Feb 2023 (S3) |
| Engine | quad-cam 60 deg 5.2-litre twin-turbo V12; 770 PS at 6500 rpm; 900 Nm from 1800 to 5000 rpm; "modified air and ignition pathways", "7% increase in maximum turbo boost pressure" |
| Top speed / 0-62 mph | 211 mph; 3.4 s Coupe, 3.6 s Volante (model-page JSON: maxPower "770", topSpeed "211", acceleration "3.4"/"3.6") [OFF S4, S4v]. Note (fact-check): 211 mph and 3.4 s / 3.6 s are IDENTICAL to the DBS SL figures (S5: 211 mph, 0-62 3.4 s; S6 p.12.41: Coupe 3.4 s, Volante 3.6 s), so Aston Martin claimed no gain in top speed or 0-62 for the 770 |
| Transmission | ZF 8-speed automatic + mechanical LSD "mounted at the rear of the car"; unique calibration for faster shifts |
| Brakes | Carbon Ceramic Brakes, SAME as DBS: 410 x 38 mm front discs, 360 x 32 mm rear |
| Steering | NEW solid-mounted steering column |
| Structure | front-end lateral stiffness +25% via "enhanced front cross member" and "thicker rear undertray" ("thicker rear sheer [shear] panel undertray", S4 tile 4); global torsional stiffness +3% |
| Dampers | Adaptive Damping System with unique damper calibration and software |
| Exterior changes | new front splitter integrating two new outboard vents; clamshell bonnet with "horse-shoe" engine vent; 2x2 twill carbon fibre cantrail, windscreen surround, mirror caps and fender louvre as standard; new carbon-fibre sill element ("visually lowers the side profile towards the rear wheel"); unique rear diffuser ("deeper rear diffuser" in the summary bullets) |
| Wheels / tyres | new 21-inch multi-spoke wheel "inspired by Valkyrie and Victor" ("honeycomb" per S4 design tile 1), finishes: Satin Silver, Satin Black, optional Satin Black with Diamond Turned; Pirelli P Zero 265/35 R21 front, 305/30 R21 rear |
| Interior | Sports Plus Seats in full semi-aniline leather and Alcantara with "fluted" quilt and perforation as standard; Aston Martin performance seat optional (S4 tile: "Carbon fibre seats"); bespoke trim split with contrast welt and stitching; strap-and-buckle badge with laser-etched "DBS 770 Ultimate" logo on the centre armrest; carbon-fibre gearshift paddles standard; unique sill plaques with Aston Martin wings, DBS 770 Ultimate logo and "x of 300" / "x of 199" numbering |
| Q options | Q liveries with graphics, painted wheels, tinted carbon fibre, woven leather seat inserts, trim inlays, carbon-fibre steering wheel |
| Mass | S4 engineering tile 5: "reins in 1945kg of muscle mass with carbon ceramic brakes" [OFF, M] - see §3.4 (conflict) |
| Brake temperature | S4 tile 5: carbon ceramic discs work "up to 800 deg C" [OFF] |

## 2. What changed from the DBS Superleggera (difference table)

"Same" means a 770 source says so; "carry-over [EST]" means no 770 source lists a change.

| System | DBS SL (2018-2023) | DBS 770 Ultimate | Source |
|---|---|---|---|
| Engine output | 725 PS @6500, 900 Nm @1800-5000 | 770 PS @6500, 900 Nm @1800-5000 (+7% max boost) | S5, S1 |
| Engine hardware visible | 5.2 V12 twin-turbo, 2 water-to-air charge coolers | same block; intake/ignition paths modified (no visible part named) | S6 p.12.39, S1 |
| Gearbox | ZF 8HP95 rear-mounted, final drive 2.93 | ZF 8-speed rear, unique calibration; ratios not restated (carry-over [EST]) | S6, S1 |
| Steering column | conventional column (isolated mounting implied by the 770 wording [EST]), electric reach+tilt | "new solid mounted steering column" | S1 |
| Front cross member | DB11-derived | "enhanced" (stiffer) | S1 |
| Rear undertray | standard | thicker | S1 |
| Dampers | ADS GT/Sport/Sport+ | same hardware, unique calibration | S1 |
| Brakes | CCB 410x38 / 360x32, 6-pot / 4-pot | same | S1, S6 |
| Wheels | 21" Y-spoke forged (std) or twin-spoke forged | new 21" multi-spoke (honeycomb-style) wheel | S5, S1 |
| Tyres | Pirelli P Zero "A7" 265/35R21 on 9.5J, 305/30R21 on 11.5J | same sizes; rim widths not restated (carry-over [EST]) | S5, S1 |
| Bonnet | carbon clamshell, two "flared nostril" vents with louvres | carbon clamshell with horseshoe vent (separate EPC group "DBS 770 Bonnet Vents") | S5, S1, S9 |
| Front splitter / bumper | splitter + airdam | new splitter with two outboard vents (EPC group "DBS 770 Front Bumper") | S1, S9 |
| Side | side strake, "open stirrup" + curlicue | + carbon sill element; fender louvre in 2x2 twill carbon as standard | S5, S1 |
| Rear diffuser | double diffuser | new "deeper" diffuser design | S5, S1 |
| Carbon trim | "2x2 Carbon Fibre gloss exterior body pack" STANDARD (tinted-black body pack optional); mirror caps body colour, side louvre Gloss Black, roof and roof strake body colour as standard, each with 2x2 carbon as an option (corrected from "body pack optional" - S5 Standard Specification list) | cantrail, windscreen surround, mirror caps, fender louvre standard in 2x2 twill | S5, S1 |
| Seats | Sports Plus, quilt optional | Sports Plus with fluted quilt standard; performance (carbon) seat option | S5, S1 |
| Paddles | fixed full-length column paddles; silver, champagne or matt-black finishes (EPC) | carbon-fibre paddles | S5, S1 |
| Armrest | plain | strap-and-buckle badge | S1 |
| Sill plaques | standard | numbered 770 plaques | S1 |
| Infotainment | central 8.0-inch LCD screen (S5 standard spec), control dial + touch pad (S5, S6); Mercedes-derived system [REV] | carry-over [EST]; EPC shows "Centre Console (From 22MY)" and "Instrument Panel (From 22MY)" groups, so 2022+ cars (incl. all 770s) use the later console/IP parts | S6, S9 |

======================================================================
## 3. Dimensions, masses and the frame (DBS SL official, carried over)
======================================================================

### 3.1 External dimensions [OFF S5 "Aston Martin DBS Superleggera Specification"] (DBS SL)
No 770 source gives dimensions. The 770 changes (splitter, sill, diffuser) alter the lower outline
only, so these are carried over [EST, H for wheelbase/track/height, M for length/overhang].

| Item | Value | Frame position |
|---|---|---|
| Length | 4712 | nose x = -915, tail x = +3800 [MEAS: -915 + 2805 + 995 = 4715 vs 4712 official: 3 mm rounding] |
| Width incl. mirrors | 2146 | mirror tips y = +/-1073 |
| Width excl. mirrors, rear | 1968 | rear haunch max y = +/-984 |
| Width excl. mirrors, front | 1942 | front arch max y = +/-971 |
| Height | 1280 | roof crown z = 1280 |
| Wheelbase | 2805 | front axle x = 0, rear axle x = +2805 |
| Front overhang | 915 | |
| Rear overhang | 995 | |
| Ground clearance | 120 excl. air dam; 90 incl. air dam | lowest body z = 120; lowest air-dam lip z = 90 |
| Front track | 1665 | front wheel centre planes y = +/-832.5 |
| Rear track | 1645 | rear wheel centre planes y = +/-822.5 |
| Approach angle | 9.5 deg | [MEAS] line from front contact patch: z at nose x = -915 is 915*tan 9.5 = 153, so the splitter leading edge (x ~ -880) sits at z >= ~148; the 90 mm air-dam low point must lie within 90/tan 9.5 = 538 mm ahead of the front axle |
| Departure angle | 13 deg | [MEAS] z at tail x = +3800 is 995*tan 13 = 230 |
| Turning circle | 12.4 m (S5) vs 12.3 m (S6 p.12.15) | conflict; S6 (owner's guide, later document) kept: 12.3 m |
| Steering | 13.09:1 rack; 2.4 turns lock-to-lock (S5) vs 2.27 (S6) | S6 kept: 2.27 turns |

Interior dimensions [OFF S6 p.12.41] (DBS SL Coupe):
| Item | Value |
|---|---|
| Front effective headroom | 980 |
| Front effective leg-room | 1145 |
| Front effective shoulder-room | 1380 |
| Rear effective headroom | 635 |
| Couple distance (front H-point to rear H-point, along x) | 635 |
| Rear effective shoulder-room | 1235 |
| Luggage volume | 270 L Coupe, 260 L Volante (Volante +~40 L with the variable load divider raised, S6 p.3.37) |
| Max luggage load | 40 kg, evenly distributed |

### 3.2 Wheels and tyres [OFF S5, S6 p.12.17; 770 tyres S1]
| Item | Front | Rear |
|---|---|---|
| Rim | 9.5J x 21 (width 241.3) | 11.5J x 21 (width 292.1) |
| Tyre | Pirelli P Zero 265/35 R21 | Pirelli P Zero 305/30 R21 |
| Unloaded diameter [MEAS] | 533.4 + 2 x 0.35 x 265 = 718.9 | 533.4 + 2 x 0.30 x 305 = 716.4 |
| Wheel-centre height [EST: unloaded radius minus ~12 mm deflection] | z ~ 347 | z ~ 346 |
| Pressure | 2.6 bar (38 psi) | 2.8 bar (42 psi) |
| Load rating | >= 825 kg, LI 101 | >= 925 kg, LI 105 |
| Fixing | 5 wheel bolts (not studs/nuts), torqued 70 Nm then 150 Nm in a star sequence; optional locking bolt | same |
Note: DBS SL Pirelli P Zero carry the "A7" (Aston Martin) homologation mark [OFF S5]. Tyre foam noise
absorber inside the tyre [OFF S5].

### 3.3 Brakes, suspension, steering [OFF S5, S6 p.12.15-12.16; 770: S1]
- Front: ventilated carbon-ceramic disc 410 x 38, six-piston caliper. Rear: ventilated carbon-ceramic
  360 x 32, four-piston caliper. Separate electrically operated park-brake calipers on each rear disc.
- Front suspension: independent double aluminium (forged) wishbones, anti-dive geometry, coil-over
  aluminium monotube dampers, anti-roll bar.
- Rear: multi-link with hollow-cast lower control arms and hot-forged aluminium link arms, coil-over
  aluminium monotube dampers, anti-roll bar.
- Steering: electrically assisted, speed-sensitive rack and pinion (EPAS), column reach and tilt
  (electric, with memory and Easy Entry/Exit). 770: column now solid-mounted.
- Rides 5 mm lower than DB11 (DBS SL, S5).

### 3.4 Masses
| Item | Value | Source |
|---|---|---|
| DBS SL dry weight | 1693 kg ("72 kg lighter than the DB11") | [OFF S5] H |
| DBS SL kerb weight | Coupe 1845 kg, Volante 1945 kg | [OFF S6 p.12.41] H |
| DBS SL GVW | Coupe 2265, Volante 2365 | [OFF S6] |
| DBS SL weight distribution | 51:49 (F:R) | [OFF S5] |
| 770 Ultimate Coupe | S4 tile 5 says "1945kg" | [OFF S4] M |
Conflict: 1945 kg equals the DBS SL VOLANTE kerb weight, and no 770 change adds 100 kg. The tile text is
marketing copy and probably reuses the Volante figure. Chosen for the Coupe model: 1845 kg kerb
(+ a few kg for the thicker undertray and stiffer cross-member) [EST M]; flag for the fact-checker.
Fact-check 2026-10-25: the tile text was re-read in the archive and does say "reins in 1945kg" and calls the
car "A luxury coupe", so the quote is accurate. Independent support for ~1845 kg on the 770 Coupe: evo's
770 Ultimate review gives "1,845kg" (https://www.evo.co.uk/aston-martin/dbs/770-ultimate) [REV]. The
1845 kg choice for the Coupe stands; confidence raised to M-H.

### 3.5 Capacities and fluids [OFF S6 p.12.13] (DBS SL; carry-over [EST])
| Fluid | Capacity / spec |
|---|---|
| Fuel tank | 80 L max / 75 L usable; min 95 RON, 98 RON recommended |
| Engine sump incl. filter | 10.8 L, fully synthetic 0W-20 (API SN, ILSAC GF5); ~2 L from Min to Max on the dipstick |
| Engine coolant (incl. transmission cooling) | 29.7 L |
| Automatic gearbox incl. cooler | 9.6 L |
| Rear differential | 1.1 L |
| Screen-washer reservoir | 3.5 L |
| Brake fluid | DOT 4 |
| A/C refrigerant | HFC134A or HFO1234YF (market dependent) |

### 3.6 Powertrain specification [OFF S6 p.12.39-12.41] (DBS SL; 770 differs only in tune)
| Item | Value |
|---|---|
| Engine | all-alloy 48-valve twin-turbo V12, independent quad-variable cam timing, cylinder deactivation, stop/start, twin water-to-air charge-air coolers |
| Capacity / bore / stroke / CR | 5204 cc; 89.0 mm; 69.7 mm; 9.2:1 (S6 p.12.39). Conflict found by fact-check: the 2018 launch spec (S5) states "Compression ratio 9.3:1"; the owner's guide value 9.2:1 is kept (later, technical document) [OFF, M] |
| Firing order | 1-7-5-11-3-9-6-12-2-8-4-10 |
| Fuel / ignition / lube | multi-point sequential injection; coil-on-plug; wet sump |
| Emissions | 4 oxygen sensors (2 per bank), 2 catalytic converters (1 per bank), evaporative purge |
| Idle / max speed | 650 rpm; 7200 rpm |
| DBS SL output (guide) | 533 kW / 715 bhp at 6500; 900 Nm from 1800 |
| Transmission | "Touchtronic IV": rear-mounted ZF 8HP95 eight-speed automatic, shift-by-wire; front-mounted transmission radiator + transmission-mounted heat exchanger and pump |
| Ratios | 1st 5.000, 2nd 3.200, 3rd 2.143, 4th 1.720, 5th 1.313, 6th 1.000, 7th 0.823, 8th 0.640, R 3.478 |
| Final drive | 2.93, limited-slip differential with integrated coolant jacket |
| Driveline | cast aluminium torque tube with carbon-fibre propeller shaft (engine to rear transaxle) |
| Exhaust | fully catalysed stainless-steel system with cross pipes, active valves, quad tailpipes (S5) |
| Kinematics for the model [MEAS] | at 6500 rpm in 8th: wheel rpm = 6500 / (0.640 x 2.93) = 3466 rpm; tyre circumference 716.4 x pi = 2.251 m: 468 km/h theoretical, so V-max (340 km/h) is drag-limited, not rev-limited. Propshaft turns at engine speed (torque tube, gearbox at rear). |

======================================================================
## 4. Press releases, kits and image galleries (media.astonmartin.com + astonmartin.com)
======================================================================

### 4.1 Releases that concern the 770
| Date | Title | Where | Notes |
|---|---|---|---|
| 2023-01-04 | "DBS 770 Ultimate" (teaser) | S2 live; media copy archived | one image 9504x6336 |
| 2023-01-18 | "Unleashing DBS 770 Ultimate: A ferocious farewell to Aston Martin's Super GT flagship" | S1 live; media copy S1a archived | 27-image gallery + PDF "DBS 770_Ultimate_Unveil_FINAL_180223" (download picid=83822; never archived) + embedded video player (YouTube; ID not recoverable from the archive) |
| 2023-02-20 | "Aston Martin DBS 770 Ultimate raises 750,000 Swiss Francs at charity auction" | S3 live | car No. 1 spec |
| 2023-04 [date unverified] | DBS 770 Ultimate Volante reveal (note: the Volante was already announced, with its 199-car run, in the 18 Jan 2023 release S1) | NOT on astonmartin.com news (sitemaps of /en, /en-gb, /en-us checked) and NOT captured on the media site | no official release text found; reprints only ([REV] motor1, evo India, Motor Authority). Official Volante facts come from the archived Volante model-page tiles (S4v): 199 cars, roof with 8 layers of insulation, 260 mm stack height, 14 s open / 16 s close, 0-62 mph 3.6 s |
Related DBS SL releases on astonmartin.com (live, useful for carry-over parts): 2018/4/17 "An iconic name
for the ultimate flagship: DBS is back"; 2018/6/26 launch (S5); 2018/9/17-26 colour galleries (Hyper Red,
Satin Xenon Grey, White Stone); 2018/11/16 UK photography; 2019/4/24 and 2019/04/30 DBS SL Volante;
2019/2/26 TAG Heuer edition; 2019/5/22 OHMSS edition; 2019/11/26 Concorde edition. All at
https://www.astonmartin.com/en/our-world/news/<y>/<m>/<d>/<slug> (slugs in the /en sitemap
https://www.astonmartin.com/en/astonmartin.sitemap.xml).

### 4.2 The 18 Jan 2023 media gallery (S1a) - 27 images
Media-site derivatives are 1500 px wide (originals were larger; the hero original on astonmartin.com is
9000x6000, 3:2). Every 1500-px file is archived (Wayback timestamps 20230118-20230119). URL pattern:
http://web.archive.org/web/<ts>im_/https://media.astonmartin.com/wp-content/uploads/2023/01/<hash>-<size>.jpg
The original-size files on the media site are gone (host now times out / 404), and the hashes do NOT
resolve on astonmartin.com/-/media/common/news/ (302), except the hero.
I could not view the images (no viewer allowed for archived files in this run), so content is unknown;
orientation from size: 3:2 landscape unless noted.

| No. | picid | hash | archived size | orientation |
|---|---|---|---|---|
| 01 | 83762 | 532831a0e63d0398d65199facbb47381 | 1500x1000 | landscape |
| 02 | 83766 | a7879a44d242be9413eae304735dff23 | 1500x1000 | landscape |
| 03 | 83778 | e6ec59e52dae94b5ad25b316cfbbf43d | 1500x1000 | landscape |
| 04 | 83782 | 82c2f5807db20a7188a15576143dc5a8 | 1500x1000 | landscape |
| 05 | 83786 | 9035a636be708af4f389c89fd5344157 | 1500x1000 | landscape |
| 06 | 83787 | ee6b9f3a8065c1790ac057c52eeafa6e | 1500x1814 | portrait (detail) |
| 07 | 83791 | 8fb150468f3c848ef1934b80b6806c39 | 1500x1800 | portrait (detail) |
| 08 | 83792 | 0d19df0a0e4456ca6c0ef9089e8ac263 | 1500x1000 | landscape |
| 09 | 83796 | dd3a29dd97b1f806f112008a9b580869 | 1500x1000 | landscape |
| 10 | 83800 | c840f5dbe7999053451a54329250222f | 1500x1800 | portrait (detail) |
| 11 | 83804 | bc2f14fe9ab7d883cfadc3e11f3f052a | 1500x1000 | landscape |
| 12 | 83806 | 2e8d351e55a992cb02fd656c556e1b11 | 1500x1000 | landscape |
| 13 | 83807 | eb8676e697f099c1939020a63da9e4f5 | 1500x1000 | landscape |
| 14 | 83811 | 296d3ecbd7932108401a9ca7c76520d0 | 1500x1000 | landscape |
| 15 | 83815 | dbf3ab3f99b10f38dd0670e8e4c059f5 | 1500x1000 | landscape |
| 16 | 83818 | 57e5f100dc5ba9480597d008b1d0363b | 1500x1000 | landscape |
| 17 | 83823 | 2334abcfcd7ce7c2d6edc8974075f522 | 1500x1000 | landscape |
| 18 | 83824 | 01247cbcedfbb3699aa9169f322deba6 | 1500x1000 | landscape |
| 19 | 83827 | ad539bcb44d18705469bc05895391a9f | 1500x1000 | landscape |
| 20 | 83828 | 5b04e79ad334046bf1440e5cf3083d25 | 1500x1000 | landscape |
| 21 | 83831 | 5bf4a56ad9185c96ecc429cd5d6061f0 | 1500x2250 | portrait 2:3 |
| 22 | 83832 | 60d8ea7b0ca7467fee2102629c418715 | 1500x1000 | landscape |
| 23 | 83838 | 074df6dd65a69fd56c0e047e22433354 | 1500x1000 | landscape |
| 24 | 83840 | 5f15b7aab320995291ffbb889e7727f8 | 1500x1000 | landscape |
| 25 | 83842 | 3b1799dcdacdecdd65b5c722b2f33a1d | 1500x1000 | landscape |
| 26 | 83846 | d6bd3aca8f1ddde7ca7a37b543b04392 | 1500x2250 | portrait 2:3 |
| 27 | 83847 | 926bf83689981b6601ed529527cabb6f | 1500x1000 | landscape |
Featured/hero: 1f02ecce2a1246f6d8473bfab1b30b5a (9000x6000 on astonmartin.com, S1).
No phantom/X-ray/cutaway, no bare-structure image and no dimensioned drawing was published for the 770
(the release has no technical-illustration section; the media site never had a 770 "technical" gallery).
The OEM phantom-car renders that DO exist are the parts-catalogue illustrations in §9.

### 4.3 astonmartin.com model-page assets (S4, all LIVE on the CDN, verified 200)
Base: https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/
| Path | Size | Shows (from page context) |
|---|---|---|
| desktop/dbs-ultimate-hero.jpg | 1920x1080 | hero ("FEROCITY. DRIVEN.") |
| scroll-design/desktop_new/dbs-ultimate-design.jpg | 1920x1080 | Design section background |
| scroll_engineering_performance/desktop/dbs-ultimate-enpv2.jpg | 1920x1080 | Engineering section background |
| tiles/design/wheels_new.jpg | 740x1040 | 21-inch wheel close-up |
| tiles/design/horseshoe-bonnet_new.jpg | 740x1040 | horseshoe bonnet vent |
| tiles/design/carbon-fibre-seats_new.jpg | 740x1040 (assumed, same tile size) | seats |
| tiles/design/interior-jewellery_new.jpg | 740x1040 (assumed) | armrest buckle badge, sill plaque |
| tiles/engineering-and-performance/engine_new.jpg | 740x1040 | V12 |
| tiles/engineering-and-performance/transmission_new.jpg, handling_new.jpg, dynamics.jpg, brakes_new.jpg | 740x1040 (assumed) | tiles |
| desktop/dbs-quote.jpg, mobile/* | - | quote banner, mobile crops |
Tile texts (archived 2024-02-26), modelling-relevant phrases: wheels "inspired by the same lightweight
honeycomb perfection as Aston Martin Valkyrie and Victor. Dressed in Satin black or silver"; bonnet
"gives the first impression of a wider, more muscular" front; seats "trio of leather, carbon fibre and
Alcantara ... new fluted quilt seats"; jewellery "centre armrest is bound with a buckle badge bearing
the DBS 770 Ultimate name ... unique sill plaque emblazoned with the Aston Martin wings and a
limited-edition number"; structure "25% increase in local front end lateral stiffness ... enhanced front
cross member stiffness and thicker rear sheer panel undertray"; aero "extended front splitter and iconic
horseshoe bonnet improve airflow and enhance cooling"; brakes "1945kg", "up to 800 deg C".

Volante model page (S4v) overlay images, all LIVE, 980x1200 each, base
https://www.astonmartin.com/-/media/dbs-770-ultimate-volante-new-model-page-design/final-images/overlays/ :
exterior/open-top-roof.jpg, exterior/ultimate-wheel.jpg, exterior/horseshoe-bonnet.jpg,
interior/carbon-fibre-seats.jpg, interior/interior-jewellery.jpg, interior/interior-environment.jpg,
engeneering-and-performance/engine-01.jpg, engine-02.jpg, transmission-01.jpg, handling-01.jpg,
handling-02.jpg, brakes.jpg. Coupe overlay: https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/overlays/engineering-and-performance/brakes.jpg (980x1200).
Volante tile texts [OFF S4v, en-gb archive 2023-12-08]: roof "reinforced with eight layers of insulation",
"class-leading stack height of 260mm", "14 seconds to open and 16 seconds to close"; headlining "Header
and visor dressed in Alcantara or leather"; sill plaque "Only 199 made".
Fact-check note: no 770 source lists a roof change, so these roof figures are the DBS SL Volante (DB11-derived)
roof carried over, not 770-specific hardware [carry-over EST]; the quoted text itself was re-read and is exact.

### 4.4 What the viewed official images show (for modellers)
| Image | View | What it shows | Measurement use |
|---|---|---|---|
| S1 hero 1f02ecce...jpg (9000x6000; EXIF: Sony ILCE-7RM4, photographer Dominic Fraser) | front 3/4 LEFT, low camera, teal studio | near-black green car; honeycomb grille; new splitter with bright-edged triangular outboard corner vents; horseshoe vent on the bonnet; carbon fender louvre behind the front wheel with small fender badge; carbon sill; carbon mirror caps; honeycomb wheels; LED headlamp DRL strip | shapes only (perspective) |
| model page desktop/dbs-ultimate-hero.jpg (1920x1080) | rear 3/4 LEFT from above | roof, rear deck, slim LED tail-lamp blade across the decklid, "ASTON MARTIN" script on the decklid, display number plate reading "DBS 770 ULTIMATE", quad tailpipes in 2 pairs, carbon diffuser, carbon sill | shapes only |
| model page scroll-design/desktop_new/dbs-ultimate-design.jpg (1920x1080) | RIGHT side profile, camera at about wheel-centre height, long lens | full side silhouette, wheelbase, overhangs, glasshouse, sill blade, side strake | BEST official image for a side-elevation trace (scale from wheelbase 2805 mm; check perspective with the two wheel ellipses) |
| Volante overlay exterior/horseshoe-bonnet.jpg (980x1200) | front 3/4 LEFT close-up, red Volante | horseshoe vent leg with louvres over the left front wheel, fender louvre, "DBS" fender badge, splitter corner | shapes |
| Volante overlay exterior/ultimate-wheel.jpg (980x1200) | side, wheel close-up | 21-inch wheel: centre cap with AM wings, 5 wheel bolts in a pentagon, 5 short petal spokes from the hub branching into a honeycomb lattice of roughly 10 large windows (inner ring) and about 20 smaller windows (outer ring at the rim); Pirelli P ZERO sidewall; carbon-ceramic disc and caliper visible | counts [MEAS M]; shape |
| EPC Coupe-DBS-770-Bonnet-Vents.jpg (1080x1080) | phantom car, front 3/4 from above | the horseshoe vent as a separate carbon assembly: a U-shaped frame crossing the bonnet front, louvred legs over each front wheel, a small separate bracket | layout of the horseshoe (relative, not dimensioned) |
| EPC Coupe-Front-Bumper.jpg | exploded, isolated | front bumper shell (body colour) + separate black carbon splitter blade + meshes + corner pieces | part split |
| EPC Coupe-Rear-Bumper.jpg | exploded, isolated | rear bumper shell, diffuser, undertray panel, heatshields, side corner pieces, tailpipe finishers | part split |
| EPC Coupe-Rear-Spoiler.jpg | isolated | single curved carbon spoiler blade with 5 fixing studs | shape of the AeroBlade lip |
| EPC Coupe-Body-and-Side-Trim.jpg | phantom car | sill claddings (red), side strakes, cantrail and window trims, door waist finishers | layout |

### 4.5 Videos
- The 18 Jan 2023 media page embedded one YouTube video (player id pid=83754, "Aston Martin DBS 770
  Ultimate"); the YouTube ID is generated by script and is not in the archived HTML. The official
  channel is https://www.youtube.com/@astonmartin. Jalopnik called the reveal film "a truly bizarre
  video" (https://jalopnik.com/2023-aston-martin-dbs-770-ultimate-final-edition-1849948467) [REV].
  Not useful for measurement; no official technical/engineering film for the 770 was found.

======================================================================
## 5. Owner's guides and handbooks
======================================================================

### 5.1 Availability [OFF S6a]
| Guide | Part no. | Pages / size | Notes |
|---|---|---|---|
| 20MY DBS SL, English/Europe | LY73-19A321-AA | 331 pp, 37.5 MB | best text source; covers Coupe and Volante |
| 20MY DBS SL, English/North America | LY73-19A321-HA | 32.6 MB | US version |
| 20MY DBS SL, English/Asia (RoW) | LY73-19A322-AA | - | |
| 19MY DBS SL, English/Europe | KY73-19A321-AA | 27.1 MB | |
| other 19MY/20MY languages | KY73/LY73-19A321/322-xx | - | 40 files total |
| 21MY, 22MY, 23MY DBS / DBS 770 Ultimate | not published | - | guessed URLs MY73/NY73/PY73/RY73-19A321-AA/HA/AB.pdf all 404 |
| Rescue card (DBS SL / 770) | not published | - | the page title promises "Rescue Cards" but none is listed for DBS SL |
| Workshop manual, wiring/"3D component locations", Parts Manual | dealer-only "Technical Hub" | - | S7 |
Part-number logic [MEAS from the list]: prefix letter = model year (K = 2019, L = 2020, M = 2021),
"Y73" = DBS SL programme code ("Y53" = DB11, "Y63" = Vantage), "19A321" = owner's guide. The same
logic applies to every DBS SL part number in §9 (e.g. KY73-2D007-AB front brake pads).

### 5.2 Modelling data extracted from LY73-19A321-AA (DBS SL; carry-over [EST] unless 770-changed)
Controls and interior (chapter 1, 4; page refs in brackets):
| Area | Items (numbered as in the guide) |
|---|---|
| Key fob (1.2) | 3 buttons: [1] lock, [2] unlock, [3] deck-lid open; keyless-go; global open/close by holding |
| Seat switches (1.3) | on the seat side: [1] bolster/lumbar selector (optional), [2] 4-way directional pad, [3] seat position (fore/aft, height, cushion tilt), [4] backrest; [5] memory-position buttons (seat, column, mirrors) |
| Door switch pack (1.4) | [A] mirror L/R selector, [B] mirror 4-way pad, [C] window switches, [D] deck-lid release; door pockets both doors; rear-seat access strap (A) on seat back |
| Centre stack (1.6, 4.5) | [1] ENGINE START/STOP; [2] P, R, N, D push buttons (upper centre stack, S5); [3] heating/cooling (touch-sensitive HVAC, lower part); [4] infotainment buttons; [5] stop/start; [6] master lock/unlock; [7] hazard switch; [8] park-assist (PDC / 360 camera); [9] passenger-airbag status lamp; volume slider |
| Control dial unit (1.7, 4.6) | [1] rotary/press control dial, [2] touch pad (handwriting), [3] favourite, [4] quick-access menu, [5] back |
| Steering wheel (1.8-1.9, 4.11) | spoke buttons (side not stated in the text; see the guide's figure): [1] adaptive-damping mode, [2] voice start, [3] menu home, [4] drive mode, [5] menu scroll wheel, [6] call, [7] menu back, [9] end voice, [10] end call, [11] volume roller; [8] horn pad centre; column-fixed paddles [1] downshift (left), [2] upshift (right); both paddles together = Neutral |
| Stalks (1.10, 4.18) | indicator/beam stalk: up = right turn, down = left, push = main beam, pull = flash; wiper control with rotary speed selector (A): off, 2 intermittent (rain-sensor) levels, slow, fast, single wipe/wash |
| Lighting switch (4.17) | rotary master lamp switch on the IP: [1] left park, [2] right park, [3] side lamps, [4] auto, [5] dipped beam; push button [6] rear fog |
| Interior lamps (4.19) | two touch-bezel reading lamps in the front header, one rear reading lamp in the rear header centre; illumination dial; twilight sensor at top of windscreen |
| Instrument display (4.2-4.3) | left TFT window for warnings (EPB, lamp failure, belt, ORC, EPAS, MIL, TPMS, ESP, ABS, brake); right window = message centre/range; hooded binnacle (S5) |
| Storage (3.34-3.38) | trinket tray under the centre console; powered storage box / armrest with 3 positions (0 closed, 1 = tray with 2 cup holders + emergency ignition slot, 2 = large tray with SD port, 2 USB, 12 V socket); 12 V socket < 10 A; optional lighter/ashtray |
| Climate vents (6.8) | vents with a single knob (A): push up/down = blades, left/right = vent angle, rotate = open/close |
| Bonnet release (12.9) | button on the driver's end of the instrument panel (moves with hand of drive); 2 emergency release cables either side of the IP; bonnet held by 2 gas struts |
| Audio, standard (8.3) | Aston Martin Premium 10-channel 640 W: 2 x 25 mm tweeters, 1 x 100 mm dual-voice-coil centre mid, 2 x 165 mm footwell woofers in enclosed cabinets, 1 x 100 mm mid in each front door, 100 mm mid + 19 mm tweeter in each rear quarter panel, 1 x 200 mm DVC subwoofer in the rear environment (= 12 drivers: 2 + 1 + 2 + 2 + 4 + 1; corrected from "11" - arithmetic on S6 p.8.3) |
| Audio, B&O option (8.3) | 13-channel 1000 W: 2 x 19 mm soft-dome tweeters with Acoustic Lens Technology, centre 100 mm mid + 19 mm tweeter, 2 x 160 mm footwell woofers, door 100 mm mids, rear quarter 100 mm mid + 19 mm tweeter each, 1 x 200 mm subwoofer |
| Media inputs (8.2) | 2 USB + SD reader in centre storage tray; CD/DVD slot in centre stack; DAB/AM/FM; Bluetooth |
| Door handles (2.5) | flush handle: push at point (A) and the release emerges; front edge = unlock switch, rear edge = lock switch; white LED in each handle on unlock (40 s) |
| Tool kit (12.7) | in the boot: tyre-repair kit (no spare wheel), towing eye (LEFT-hand thread, screws in through the grille), emergency fuel funnel, optional locking-bolt key and first-aid kit |
| VIN (p.4) | lower left corner of the windscreen; plate on the passenger door shut panel; laser-etched on the right footwell floor |
| Fuel filler (p.3, 12.48) | flap at the REAR RIGHT of the car, push to open; capless restricted neck with a drained filler bowl |
| Battery (12.30) | Banner 92 Ah, behind a trim panel in the "right rear environment" (rear cabin/rear-seat area), plus battery-disconnect switch; jump-start terminal in the engine bay main fuse bank |
| Fuse boxes (12.23-12.30) | engine primary (A), IP (B), right powerhold (C), right engine (D), left engine (E), left powerhold (F), rear primary (G, H), rear boxes I, J, K |
| Lamps (12.33) | ALL exterior lamps LED in sealed clusters (not repairable): headlamps (with cornering LEDs driven by steering angle), front indicator + park, side repeaters IN THE DOOR MIRRORS, stop/tail, CHMSL, number-plate lamps, rear fog, reverse; all interior lamps LED |
| Vehicle body (12.15) | "extruded aluminium bonded monocoque body structure"; "Curlicue front and Aston Martin AeroBlade rear integrated aerodynamics" |
| Volante roof (11.2-11.3) | roof switch in the centre console (push = raise, pull = lower); needs 1795 mm headroom to operate; tonneau panel; rear quarter windows; 7-minute auto-relax |

### 5.3 Dimension drawing
S6 pp. 12.42-12.43 ("External Dimensions - Coupe, all dimensions shown in mm") are raster drawings
(front, side, top elevations with dimension lines). They are the only official dimensioned drawing of
the DBS SL. Their numbers are not in the PDF text layer, so they were not transcribed here; open
https://www.astonmartin.com/guides/LY73-19A321-AA.pdf at PDF page 250-251 to read them. They should
match the S5 table in §3.1.

======================================================================
## 6. Configurator
======================================================================
- URL: https://configurator.astonmartin.com/ (region paths /INT/, /GB/; models by code, e.g.
  /INT/model-select/M200/AM578; saved builds are long LZ-compressed tokens in the URL).
- Technology [OFF page source + REV]: Angular single-page app; the 3D car is a cloud-streamed real-time
  render (config "stream: { url: https://gorilla.streaming-services.astonmartin.com }", Gorilla
  Streaming), built by MHP on Epic Unreal Engine with NVIDIA RTX on Google Cloud (MHP press release
  https://www.mhp.com/fileadmin/www.mhp.com/NEWS/pics/MHP_en_press_release_Google_Cloud_Space_Aston_Martin_Konfigurator.pdf;
  launch reported 21 Jul 2021, https://autovista24.autovistagroup.com/news/aston-martin-launches-online-retail-configurator/
  [DEAD LINK on 2026-10-25: redirects to https://www.jdpower.com/business/insights/ which returns 403; the date is unverified]).
  Nothing (meshes, textures) is downloadable: the client receives video frames only.
- DBS 770 Ultimate: the archived model page had a "Configure / Start configuration" button and a model
  id 363fdaf2-3b13-413b-98de-83e1c4337ae4 (Coupe), 91d8e931-c495-493e-bd51-bb23912e03b9 (Volante). The
  live configurator description lists only "DBX, Vantage, Vanquish, DB12 and Valhalla"; no DBS model code
  is present in the current bundle. As a visual reference it is therefore unusable today; the 2023
  options it showed are known only from the release (paint, 3 wheel finishes, badges chrome/black,
  carbon packs, Q options) [REV press].

======================================================================
## 7. Brochures, technical illustrations, heritage
======================================================================
- No DBS 770 Ultimate brochure PDF was found on astonmartin.com (sitemap and model-page asset lists
  checked); the car sold out before release, so it seems no public brochure existed. The release PDF
  "DBS 770_Ultimate_Unveil_FINAL_180223" (S1a, picid 83822) was a press-kit copy of the release; it was
  not archived.
- Accessories brochure (all models): https://www.astonmartin.com/en/models/accessories-downloadable-pdf (sitemap entry; not checked in detail).
- Technical illustrations: none published for the 770 (no phantom, X-ray, cutaway, chassis or engine
  section). For DBS SL the launch gallery is photographic only. The best "X-ray" material is the
  parts-catalogue phantom renders (§9).
- Heritage: no DBS SL or 770 page (S10).

======================================================================
## 8. Other official/documentary records
======================================================================
- Recalls (S11): 19V806000 (2019 DBS SL coupe: passenger airbag locking-nut fasteners may not be
  tightened), 20V604000 (2019 DBS SL, 2020 DBS SL Volante: front-seat airbag fasteners). None for 2023 DBS.
- Service bulletins indexed for 2019 DBS SL [REV index https://www.calemonlaw.com/tsb/make-ASTON+MARTIN/DBS+SUPERLEGGERA/2019/]:
  SB-01-1094 "Deployable Spoiler wear inspection - annual check" (title only; the DBS SL EPC lists only
  a FIXED spoiler blade, so this may be a DB11/Vantage bulletin cross-listed to the DBS SL [EST]), OTH-30-1158 "DBS Superleggera Service Check Sheet", SPL-30-1163 "Essential Aftersales Launch
  Information", SA/QN-03-1169 ECM software, SB-03-0450V2 secondary-air codes. None indexed for 2023.
- S7 (SPL-30-1299) also names special supports: Folding Roof Support 43-28490 and Tonneau Cover Service
  Support 43-28493 (Volante).

======================================================================
## 9. Parts catalogues / EPC diagrams
======================================================================

### 9.0 What exists and how usable it is
| Catalogue | URL | Coverage | Diagrams | Access | Verdict |
|---|---|---|---|---|---|
| Aston Martin Parts Manual (EPC) in "Technical Hub" | dealer portal (named in S7) | every DBS SL / 770 part | yes (OEM) | dealer login only | not accessible; do not try |
| Aston Store (Nicholas Mee & Co.) "DBS Superleggera Parts (2018-2024)" | https://www.astonstore.co.uk/product-category/complete-catalogue-new/aston-martin-dbs-superleggea-parts/ | 15 systems, 277 group pages, 228 with part tables, 3489 table rows, 2559 distinct part numbers (crawled 2026-10-25) | 177 distinct 1080x1080 JPEG illustrations: OEM-style phantom-car renders (transparent body with the assembly shown solid and exploded) or isolated exploded parts | public HTML, no JS needed; diagram URL pattern https://www.astonstore.co.uk/wp-content/uploads/2024/06/<Name>.jpg | BEST public source. Caveats below |
| Eurospares | https://www.eurospares.co.uk/aston-martin/dbs | DBS 2007-2014 only | interactive exploded | JS + cookie wall | not the DBS SL |
| Aston Workshop (astonparts.com) | https://www.astonparts.com/ | heritage + DBS (2008) | no | public | not the DBS SL |
Fact-check re-crawl (2026-10-25): 15 system pages confirmed; an independent crawl with a stricter
part-number pattern found 221 pages with part tables, 2844 part rows and 2226 distinct numbers (HY53 1106,
KY73 371, KY53 246, LY73 86, KY63 81, PY73 49), i.e. the same structure and prefix ranking but lower totals
than the 3489 / 2559 above; the totals depend on the parsing rule, so treat them as approximate [REV M].
All PY73 numbers in §9.1 were found, with the 770 names and L/R assignments as listed.
Caveats on the Aston Store data (verified by reading the tables against the diagrams):
1. The diagrams look like Aston Martin's own parts-catalogue art (same phantom-car style across all
   models), but the site is an independent dealer: tag the hierarchy [REV], confidence M.
2. The "Number on Diagram" column is EMPTY for all 3489 rows, so callout numbers cannot be matched.
3. In "Exterior Trim" the part tables are shifted relative to the group names (e.g. the 770 bonnet-vent
   assembly is listed under "Rear Spoiler", 770 sill cladding under "Radiator Grille", the wheel-arch
   liners under "Bonnet Vents"); use part NAMES, not group placement, in that system.
4. Some diagrams are borrowed from sister cars (file names "2019-Vantage-V12-Front-Electrical-Wiring",
   "DB11-V12-Exhaust-Pipe-and-Shield"), and many parts are DB11 parts (prefix HY53/JY53/KY53/NY53;
   1130 of 2559 numbers are HY53). That is genuine sharing: the DBS SL is built on the DB11 platform.
5. Two model-year splits exist: "Centre Console", "Instrument Panel", "Steering assembly" each have an
   "Up to 22MY" and a "From 22MY" branch. All 770 Ultimates are 2023 cars, so use the "From 22MY" branch.

Part-number decoding [MEAS from 2559 numbers + S6a]: <year letter><programme>-<base>-<suffix>.
Year letter: H 2017, J 2018, K 2019, L 2020, M 2021, N 2022, P 2023. Programme: Y73 DBS SL, Y53 DB11,
Y63 Vantage (also used for the DB12 by the store), Y83 DBX. Ford-style base numbers keep their meaning
(e.g. 16612 bonnet, 17626 front splitter, 8A100 radiator grille, 13W029/13W030 headlamps, 18B036 front
spring/damper, 18W002 rear spring/damper, 3C662 steering column shaft, 9351 fuel pump, 33612 diffuser).
Prefix distribution: HY53 1130, KY73 375, KY53 246, LY73 86, KY63 84, 4G43 (Ford-era DB9) 67, PY73 50,
JY53 41, others.

### 9.1 Parts that exist only on the DBS 770 Ultimate (PY73 = 2023 DBS programme) [REV S9, H for names/numbers]
Positions are given in the vehicle frame from the press photos and §3 (EST M).
| Part no. | Catalogue name | Where (frame) | Notes |
|---|---|---|---|
| PY73-16612-AB | 770 Ultimate Bonnet Assembly | x ~ -700..+1150, full width between the wings, z ~ 760-1000 | carbon clamshell with the horseshoe opening |
| PY73-16A758-AA / -BA | Carbon Gloss / Gloss Tint Bonnet Vent Assembly | front of bonnet: U ("horseshoe") from y ~ -450 to +450 around x ~ -300, legs running back to x ~ +500 | the horseshoe vent frame (EPC diagram "Coupe-DBS-770-Bonnet-Vents": one-piece U-shaped carbon frame, louvred legs over each front wheel, separate small bracket) |
| PY73-16C692-AA/BA, PY73-16C693-AA/BA | Left / Right Carbon Bonnet Vent | the two louvred legs of the horseshoe, over the front wheels | replaces the DBS SL "flared nostril" vents KY73-16C692-AB |
| PY73-54450-AA / -BA | Carbon Gloss (Tint) Bonnet Flip | bonnet front lip | small carbon flip/gurney on the bonnet |
| PY73-02418-AA, PY73-02419-AA | Right / Left Water Shedder | under the bonnet vents | drains water entering the horseshoe vent |
| PY73-17626-AA / -BA | Carbon Gloss (Tint) Front Splitter | x ~ -900..-650, nearly full front width; leading edge z >= ~148 by the approach angle, lowest point (air-dam line, z ~ 90) further back (§3.1) | "new front splitter" |
| PY73-07762-AA | Front Splitter top-coated paint-protection film | on the splitter top | |
| PY73-018B71-AA, PY73-018B70-AA | Left / Right Front Bumper Corner Duct | outer corners of the bumper, y ~ +/-750, z ~ 250 | the "two new outboard vents" |
| PY73-8157-AA, PY73-8156-AA | Left / Right Front Bumper Mesh | the outboard vent openings | honeycomb mesh |
| PY73-33612-AA / -CA | Carbon Gloss (Tint) Rear Bumper Diffuser | x ~ +3500..+3800, z ~ 150-350 | "deeper diffuser" |
| PY73-14G361-AA/BA, PY73-14G360-AA/BA | Left / Right Carbon (Tinted) Rear Diffuser Cladding | outer flanks of the diffuser | |
| PY73-17D837-AA, PY73-17D836-AA | Left / Right Rear Bumper Heatshield | above the diffuser, near the tailpipes | |
| PY73-15A282-AA/BA, PY73-15A281-AA/BA | Left / Right Rear Bumper Corner Cover (RoW / USA) | rear bumper corners | US and RoW differ (side markers/reflectors) |
| PY73-23935-AA/BA, PY73-23934-AA/BA | Left / Right Carbon (Tinted) Sill Cladding | sill, x ~ +500..+2400, z ~ 130-280 | "new carbon fibre sill element" |
| PY73-10609-AA, PY73-10608-AA | Left / Right Sill Applique | sill | |
| PY73-10624/10625-AB/BB | Rear sill applique / film, top-coated or matt PPF | rear end of sill ahead of the rear wheel | |
| LY73-280B63-AC, LY73-280B62-AC; LY73-289B90-AB, LY73-289B91-AB | 770 Ultimate Left/Right Side Strake; Left/Right Side Strake Wing | behind the front wheel, x ~ +450..+1100, z ~ 450-700 | numbered LY73 (2020 base) but named 770 |
| PY73-407A74-AA / -BA | Large AM wings badge, white-and-black / Union Jack | bonnet nose badge or fender (S1 photos: wings badge on the nose) | 770 options |
| PY73-80-10027 | 770 Ultimate Front Sill Nameplate | door sill, inside | "x of 300" numbering |
| PY73-132A51-HA | Name plate front door scuff | door sill | |
| PY73-43548-AA | Centre Console Buckle | centre armrest | the strap-and-buckle badge (S1) |
| PY73-045K06-AAW | Console lid assembly | centre armrest lid | carries the buckle strap [EST] |
| PY73-045A02-DAW | IP closing bezel, top trim | instrument panel | 2023 trim |
| PY73-10A668-BA | 770 Ultimate Battery Clamp | rear "environment", right side | |
| PY73-9351-AA | 770 Ultimate Fuel Pump and Carrier | in the fuel tank (ahead of the rear axle) | higher-flow pump for 770 PS [EST] |
| PY63-600C14/15-xB, PY63-60008/60009-BAW, PY63-605W01, PY63-621A64 | Lightweight seat frames, lower seat assemblies, release straps | front seats | the optional "performance seat" (carbon-backed lightweight seat, shared with Vantage) |
| PY73-L1900-DAW | Tonneau trim assembly | Volante only | |
Steering: the "From 2022 MY" column group adds new column shafts MY63-3C662-AB (LHD) and -BB (RHD) on
top of the DB11 column assemblies; this is the most likely home of the 770's "solid mounted" column
[EST L]. Sports steering wheels from 22MY: NY63-3600-AA/BA/DA and NY73-3600-DA.

### 9.2 Carry-over parts that matter for modelling (selected numbers) [REV S9]
| Assembly | Part no. | Name |
|---|---|---|
| Headlamps | KY73-13W030-BC / KY73-13W029-BC (LHD L / R); -AC RHD; -CC USA | DBS SL headlamp assemblies (LHD and RHD lamps differ in beam pattern only) |
| Tail lamps | "2019 Red Lens" and "2019 Smoked Lens" L/R tail lamp assemblies (4 numbers each) | LED tail-lamp clusters (sealed, S6); Coupe CHMSL sits under a carbon/primed "CHMSL rear roof cover" at the rear edge of the roof (EPC) |
| Radiator grille | KY73-8A100-AB (RoW), -BB (USA), -CB (OHMSS edition) | honeycomb grille |
| Rear spoiler | KY73-442A92-BC / -CB | Carbon satin / gloss tint "Fixed Spoiler Blade" (the AeroBlade lip) |
| Front spring/damper | KY73-18B036-CA | coil-over |
| Rear spring/damper | KY73-18W002-CA (Coupe), LY73-18W002-DA (Volante) | coil-over |
| Front subframe / rear frame | HY53-5019-AC (DB11 V12 front subframe), KY53-5R003-AD (rear frame) | |
| Engine mounts | KY73-6A003-AA / -BA (DB11 V12 AMR L/R) | |
| Transmission mount brackets | KY73-7M125-BB / KY73-7M124-BB ("2022") | |
| Transmission | "Transmission ZF 8HP95", "8HP to Differential Shaft", "FNL DRIVE UNIT" | rear transaxle stack |
| Brake pads | KY73-2D007-AB (front), KY73-2C562-AB (rear) | |
| Paddles | KY63-7L237-CA (carbon 2x2 twill), -AA silver, -BA matt black; JY53-7L237-BB champagne | 770 standard = carbon |
| Wheel bolts | HY53-1K024-AB / -BC "Bolt Wheel M14x1.5" | 5 per hub |
| Infotainment screen | "Eizo Display Screen" + light guide | central screen |
| Engine | "AE31a Engine"; AE31A con-rod NY73-6200-AA; "Am31 Piston Assembly"; oil cooler & filter NY73-8B512-AA | engine family code AE31 / AE31a |

### 9.3 Hierarchy: system > group (diagram) > parts
This is the backbone list of "every part of the car" available publicly. Rows from the Aston Store
catalogue [REV S9, M]; group names are theirs; "Up to 22MY" branches and Volante duplicates of Coupe
groups are omitted (Volante-only roof groups kept); 770-only parts are listed in §9.1 instead.

#### 9.3.1 Body System Coupe (70 groups listed, 1161 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| Body Closures > Boot Lid (Coupe-Boot-Lid) | 11 | Decklid Gas Strut; Decklid L/R Hinge Assembly; Decklid Assembly; Lower Outer Decklid Assembly; M5X10 Head Flange Lo; + fasteners x5 |
| Body Closures > Front Door Closure (Coupe-Front-Door-Closure) | 11 | Front Door Gas Strut; L/R Lower Door Hinge Assembly; L/R Upper Door Hinge Assembly; L/R Front Door Assembly; + fasteners x4 |
| Body Closures > Fuel Filler Flap (Coupe-Fuel-Filler-Flap) | 4 | Fuel Filler Flap Panel; Assembly Hinge Fuel Flap Flap; + fasteners x2 |
| Body Structure > Body Ancillary (Coupe-Body-Ancillary) | 21 | L/R Access Cover Panel; L/R Toe Board Panel; Fuel Line Protector; Sill Applique Bracket; Centre Tunnel Brace; Purge Line Bracket; L/R Rear Damper Closer; Volante Service Access Plate; Front Door Striker Shim 1mm; Plug Blanking; + fasteners x7 |
| Body Structure > Front Bumper Armature (Coupe-Front-Bumper-Armature) | 7 | Towing Recovery Eye; Structual Bolster; Front Bumper Armature; China Front Bumper Armature; + fasteners x3 |
| Body Structure > Front Structure (Coupe-Front-Structure) | 10 | Nitto Foam Gasket Front; Nutplt Head Housing Mounting Bd; L/R Radiator Mount Bracket; Bracket Head Hinge Mounting L/R; + fasteners x4 |
| Body Structure > Rear Bumper Armature (Coupe-Rear-Bumper-Armature) | 4 | Rear Bumper Armature; China Rear Bumper Armature; + fasteners x2 |
| Body Structure > Rear End (Coupe-Rear-End) | 16 | L/R Hinge Mounting; Panel Rear Quarter Interior L/R; L/R Rear Lamp Infill Panel; Reinforcement Hinge Mounting; Reinforcement Hinge Mounting L/R; L/R Boot Closing Plate; + fasteners x6 |
| Body Structure > Roof Panel (Coupe-Roof-Panel) | 4 | Roof Foam Pad 250x25; Pad-Chmsl On Rear Hdr; Roof Panel Carbon; + fasteners x1 |
| Body Structure > Side (Coupe-Side) | 4 | Tls Drain Plug; External Fender Clips for Vehicles; + fasteners x2 |
| Bumpers > Front Bumper (Coupe-Front-Bumper) | 18 | Front Bumper Assembly; L/R Front Bumper Mesh; Carbon Front Splitter; Front Bumper Tolerance Compensating Fixing; L/R Bumper Corner Duct; + fasteners x1 |
| Bumpers > Front Number Plate Plinths (Coupe-Front-Number-Plate-Plinths) | 7 | Number Plate Plinth; Front Number Plate Plinth; China Number Plate Plinth; Japan Number Plate Plinth; + fasteners x2 |
| Bumpers > Rear Bumper (Coupe-Rear-Bumper) | 81 | Rear Bumper Centre Bracket; L/R Carbon Rear Bumper Diffuser Cover; Carbon Rear Bumper Diffuser; L/R Rear Bumper Heatshield; Carbon Rear Bumper Insert Assembly; China Carbon Rear Bumper Insert Assembly; Rear Bumper Mesh Assembly; L/R Rear Bumper Cover Overrider; L/R with Mesh Inboard Tailpipe Finisher; L/R no Mesh Inboard Tailpipe Finisher; L/R Bright Inboard Tailpipe Finisher; ...; + fasteners x17 |
| Bumpers > Rear Number Plate Plinths (Coupe-Rear-Number-Plate-Plinths) | 5 | China Rear Licence Plate Bracket; Japan License Plate Bracket; Rear License Plate Bracket; + fasteners x2 |
| Centre Console (From 22MY) > Centre Stack (From 22MY) (Coupe-Centre-Stack-up-to-22MY) | 13 | Centre Console Matched Pair Tamo Ash Veneer Kit; Centre Console Satin Chopped Carbon Veneer Kit; Sat Navigation Rear Substrate; Centre Stack Finisher; Centre Console Support Moulding; Centre Stack Lower Support Moulding; L/R Centre Console Satin 2x2 Twill Carbon Veneer; + fasteners x4 |
| Centre Console (From 22MY) > Floor Console (From 22MY) (Coupe-Floor-Console-up-to-22MY) | 38 | LID ASY CNSL; M8 Flexitol; Centre Console Emergency Ignition Switch Cap; Rear Seatbelt Bezel; Rear Centre Console Subwoofer Speaker Grille; Tag Buckle; Stowage Compartment Lid Track Assembly; Centre Console Touch Pad Closing Panel; Trinket Tray E-Call; Centre Console Trinket Tray; ASY CNSL UPR RR; Centre Console Lower Wrist Rest Carrier; Centre Console Buckle; Centre Console Can Holder Divison Bar; ...; + fasteners x19 |
| Exterior Trim > Badging (Coupe-Badging) | 28 | Db11 Carbon Fibre Wing Badge; M5X16 Hex; CHMSL Primed Rear Rood Cover; CHMSL Rear Rood Cover; L/R Sill Applique Bracket; L/R Inlet Decklid Duct Seal; L/R Bodyside Support Vent Seal; L/R Upper C-Duct Finisher; Waist Finisher Bush; Chome Wings Badge; C Duct Inlet Sill; L/R Centre High Mount Stop Lamp Cover; L/R Cantrail Seal; L/R Door Waist Finisher; Door Waist Finisher L/R; L/R Bodyside Exit Duct; L/R Bodyside Duct; ...; + fasteners x3 |
| Exterior Trim > Body & Side Trim (Coupe-Body-and-Side-Trim) | 72 | L/R Bodyside Waist Finisher; 007 Bond Edition Fender Badge; L/R Front Wing Gloss PPF; L/R Front Wing Matt PPF; Front Applique L/R Gloss PPF; Front Applique L/R Matt PPF; L/R Front Wheelarch Liner; L/R Leaf Screen End; Rear Sill Applique L/R Gloss PPF; Rear Sill Applique L/R Matt PPF; Rear Quarter Panel Upper L/R Gloss PPF; Rear Quarter Panel Upper L/R Matt PPF; Carbon CHMSL Rear Roof Cover; Script Badge; ...; + fasteners x5 |
| Exterior Trim > Bonnet Vents (Coupe-Bonnet-Vents) | 9 | L/R Centre Wheelarch Liner; L/R Rear Wheelarch Liner; Radiator Grille; OHMSS Edition Radiator Grille; Carbon Fixed Spoiler Blade |
| Exterior Trim > C Duct System (Coupe-C-Duct-System) | 22 | Wings Badge in Chrome; Holder Cmr Front Facing; Leaft Screen Drain Tube; Leaf Screen Blank Insert; Inlet Blank Leafscreen; Leaft Screen Main Body Assembly; HVAC Upper Duct; Manifold Wings Badge; Chrome Large Script Badge; Script Badge; Union Jack Wings Badge Assembly; + fasteners x9 |
| Exterior Trim > DBS 770 Bonnet Vents (Coupe-DBS-770-Bonnet-Vents) | 11 | Carbon CHMSL Rear Roof Cover; L/R Rear Wheelarch Liner; Wings Badge; Chrome Large Script Badge; L/R Carbon Bonnet Vent; + fasteners x5 |
| Exterior Trim > Front Wheelarch Liners (Coupe-Front-Wheelarch-Liners) | 10 | L/R Inboard Bonnet Mesh; Head Mesh Inb L/R; Screen M6 X 14 Head Interior; + fasteners x5 |
| Exterior Trim > Leaf Screen (Coupe-Leaf-Screen) | 6 | RR SILL FILM L/R MATT; RR SILL FILM L/R TC |
| Exterior Trim > Radiator Grille (Coupe-Radiator-Grille) | 5 |  |
| Exterior Trim > Rear Spoiler (Coupe-Rear-Spoiler) | 5 |  |
| Exterior Trim > Rear Wheelarch Liners (Coupe-Rear-Wheelarch-Liners) | 5 | Carbon Fixed Spoiler Blade |
| Frame & Mounting (Coupe-Frame-and-Mounting) | 18 | Front Subframe; L/R Transmission Mount Bracket; Rear Frame; Reinforcement Subframe to Body; Dual Isolated Transmission Mount; AMR L/R Engine Mounting; + fasteners x10 |
| Front Cabin Interior Trim (Coupe-Front-Cabin-Interior-Trim) | 42 | Standard Sill Plaques; Drivers Footrest Bracket; Drivers Footrest Cover Plate; L/R Lap Pretensioner Bracket; L/R Carbon Front Sill Nameplate; Name Plate Front Door Scuff; OHMSS Front Sill Nameplate; Drivers Footrest Pad Assembly; Heel Support Panel; L/R Sill Scuff Plate; Front Cabin Carpet Bracket; Front Cabin L/R Carpet Assembly; L/R Carpet Assembly; Front Cabin Carpet Assembly; Floor Pan Cover; ...; + fasteners x9 |
| Front End > Bonnet (Coupe-Bonnet) | 17 | Bonnet Gas Strut; L/R Bonnet Hinge Assembly; Hinge Assembly Hood L/R; Support Bonnet Bumper To Co; Adjustable Stop; Bonnet Assembly; + fasteners x8 |
| Front End > Front End Module (Coupe-Front-End-Module) | 21 | Grille Upper L/R Foam; Front End Upper L/R Foam; Front End Centre Foam; L/R Upper Intake Foam; Radiator Grille Lower Intake Foam; Centre Radiator Grille; L/R Radiator Grille Panel; L/R Air Vent Panel; Radiator Support Beam Lower; Radiator Support; Headlamp Nutplate Bracket; Small Fir Tree Fasteners 6.4×2.3; + fasteners x4 |
| Front End > Front Wing (Coupe-Front-Wing) | 25 | L/R Louvre Wing; L/R Carbon Louvre Wing; L/R Front Wing Panel Assembly; Boot Front Fender Pillar Mounting L/R; L/R Front Wing to Sill Bracket; Bracket Front Fender Pillar Mounting; Bracket Washer Bot Retainer; + fasteners x7 |
| Front End > Grille Opening Panel (Coupe-Grille-Opening-Panel) | 13 | Grille Opening Panel L/R Panel; L/R Auxiliary Radiator Duct; L/R Front Brake Duct; L/R Rear Brake Duct; L/R Front Bumper Foam; + fasteners x3 |
| Glass > Front Door Glass (Coupe-Front-Door-Glass) | 1 | L/R Front Door Glass Assembly |
| Glass > Quarterlight Glass (Coupe-Quarterlight-Glass) | 6 | Rear Quarterlight Glass Weatherstrip Finisher; B-Pillar Foam Upper Gasket; Bumpon Pads; Bumpon 11x 1x5mm; + fasteners x2 |
| Glass > Rear Window Glass (Coupe-Rear-Window-Glass) | 2 | Rear Glass Lower Finisher; Rear Glass Top and Sides Finisher |
| Glass > Window Regulator (Coupe-Window-Regulator) | 3 | L/R Front Door Window Regulator Assembly; + fasteners x1 |
| Glass > Windscreen Glass (Coupe-Windscreen-Glass) | 3 | Front Windscreen Finisher; Front Windscreen Lower Extrusion Weatherstrip; Windshield Foam Strip |
| Handles & Locks > Bonnet Latch (Coupe-Bonnet-Latch) | 6 | Bonnet L/R Striker; Bonnet Latch Assembly; Bonnet Latch Reinforcement Bracket; + fasteners x2 |
| Handles & Locks > Door Latch (Coupe-Door-Latch) | 28 | L/R Front Door Exterior Handle Mechanism; Front Door Handle Assembly; L/R Front Door Interior Mechanism Handle; L/R Front Door Latch Assembly; Vehicle Lock Set; Front Door Striker with Seal; Front Door Interior Handle; Front Door Interior Handle Release Cable; Front Door Striker Shim 1mm; Front Door Handle Light Lens; L/R Carbon Door Handle Blade; + fasteners x10 |
| Handles & Locks > Fuel Filler System (Coupe-Fuel-Filler-System) | 3 | Fuel Filler Emergency Release; Fuel Filler Tappet; Fuel Filler Actuator |
| Handles & Locks > Rear Closure Latch (Coupe-Rear-Closure-Latch) | 11 | 22Mm Dmd Body Pg; Dckld Ltch Mtg Bracket; Volante Rear Striker Extrusion; Rear Striker Extrusion; Decklid Emergency Release Handle Latch; Rear Latch Striker; + fasteners x5 |
| Instrument Panel (From 22MY) > Cross Car Beam (From 22MY) (Coupe-Cross-Car-Beam-up-to-22MY) | 23 | HVAC Blanking Plate; HVAC Unit Support Bracket; M8 Flexitol; Plenum Instrument Panel Cup Locator; Steering Column Support Adaptor; L/R Tunnel Mount Bracket; Cross Car Beam CCB Plenum Brace; Cross Car Beam Assembly; Driver End Panel Bracket; Driver Knee Energy Absorption Bracket; M8 Flexitol Tol Adjuster; + fasteners x6 |
| Instrument Panel (From 22MY) > Instrument Hood (From 22MY) (Coupe-Instrument-Hood-up-to-22my) | 6 | ; + fasteners x6 |
| Instrument Panel (From 22MY) > Instrument Panel (From 22MY) (Coupe-Instrument-Panel-Assembly-up-to-22MY) | 68 | Passenger Hush Panel Infill; HVAC Duct Foam Seal; Hush Panel Support Bracket; Cluster Surround Bezel; Rear Cluster Bezel; Instrument Panel Lower Driver Closure Panel; Instrument Panel Lower Passenger Closure Panel; Premium Audio Instrument Panel Top Pad NVH; Instrument Panel Plastic Upper Centre Support Bracket; IP CLS BZL TP TR; Knee Bag Deflector Bracket; Air Register L/R Outer Regulator Bezel; ...; + fasteners x14 |
| Interior Door Trim (Coupe-Interior-Door-Trim) | 59 | L/R Front Door Inner Mirror Door Sail; Front L/R Door Air Duct; Front Side Door B&O Speaker Grille; Standard Front Side Door Speaker Grille; Front L/R Door NVH; Front Side Door Satin Chopped Carbon Pair of Door Veneers; Pair Front Door Veaners; Panel Front Door Veneers Piano; Front Side Door Plastic Grained Release Cap Assembly Lever; Front Side Door Leather Trimmed Release Leaver Cap Assembly; ...; + fasteners x7 |
| Labels (Coupe-Labels) | 46 | Final Inspection Plaque; Fuel Advice Label; Fuel Comsum S Africa; Fuel Label; Air Con Japan Label 850g, R135a Gas; Label Emc Comply; Label Emissions; Label Vehicle Emmissions Control; Label-Emergency Brakedown- South Africa; Label-Emergency Brakedown-Aus; Emissions Label; Label-Vehicle Emissions Control; MAN PLT HDLP ANG EUR; Manual Plate + Hdlm; Manual Plate Hdlp Ang Eur; Manual Plate +Hdlm Ang; Number Plate China; ... |
| Lightweight Seating (Coupe-Sports-Seating) | 22 | Front Lower Seat Assembly Lhs; Front Lower Seat Assembly Rhs; Driver Lightweight Seat Frame; Passenger Lightweight Seat Frame; Front Lower Seat Driver Assembly L/R; Passenger Lightweight Seat Frame - Top Teather; Lower Seat Bkrst Release Strap; Lower Seat Cushion Release Strap; Lightweight Seat L/R Spacer Assembly; L/R Seat Front Seatbelt Guide; L/R Rear Seatbelt Guide; Passengers Front Seat Module; ...; + fasteners x1 |
| Luggage Compartment (Coupe-Luggage-Compartment) | 17 | Boot Floor Carpet; L/R Boot Side Trim Panel; Boot Stowage Box Door; Boot Front Carpet Assembly; Lower Compartment Carpet Side Panel L/R; Load Compartment Retention Strap Assembly; Boot First Aid Storage Box; Carpet Trunk Lid; Small Fir Tree Fasteners 6.4×2.3; Foam Block; A Pillar Foam Block Insert; + fasteners x4 |
| Occupant Restraining Device > Actuation Sensor (Coupe-Actuation-Sensor) | 5 | Occupant Restraints Controller; Side Impact Pressure Sensor; Acclerometer Sensor; + fasteners x2 |
| Occupant Restraining Device > Airbag (Coupe-Airbag) | 6 | L/R Airbag Chute; + fasteners x4 |
| Occupant Restraining Device > Front Seatbelt (Coupe-Front-Seatbelt) | 5 | Front Seatbelt Buckle; D Loop Seatbelt Assembly; Tie Wrap; + fasteners x2 |
| Occupant Restraining Device > ISOfix Device (Coupe-ISOfix-Device) | 3 | ISOfix Inner Lower Anchor Bracket; ISOfix Outer Lower Anchor Bracket; + fasteners x1 |
| Occupant Restraining Device > OCS (Coupe-OCS) | 3 | OCS Link Lead; Sports Seat OCS Service Assembly with no Ventilation; Sports Seat OCS Service Assembly with Ventilation |
| Occupant Restraining Device > Rear Seatbelt (Coupe-Rear-Seatbelt) | 3 | Rear Seatbelt Retractor Jacket NVH; Rear Seatbelt Buckle; + fasteners x1 |
| Rear Cabin Interior Trim (Coupe-Rear-Cabin-Interior-Trim) | 15 | L/R Rear Quarter Interior NVH; L/R Rear Cabin Seatbelt Bezel; Screw and Washer Assembly M5x16mm; Rear Cabin B&O Speaker Grille; Dark Centre Speaker Grille; Velour Anti-Squeak Tape; Foam Block; + fasteners x3 |
| Rear View Mirrors > Exterior Mirror (Coupe-Exterior-Mirror) | 27 | L/R Wing Mirror Convex Glass with Blind Spot Monitoring; L/R Wing Mirror Convex Glass; L/R Wing Mirror Scalp; L/R Carbon Wing Mirror Scalp; L/R Gloss Wing Mirror Scalp; L/R Carbon Tint Mirror Scalp; L/R Wing Mirror Assembly with Camera; + fasteners x3 |
| Rear View Mirrors > Interior Mirror (Coupe-Interior-Mirror) | 3 | Interior Mirror with Auto Dip; Interior Mirror with Auto Dip & Garage Door Opener |
| Sealing (Coupe-Sealing) | 41 | Door Window channel seal L/R; L/R Door Aperture B-Pillar Waist Finisher Panel; A-Pillar Water Management Foam Strip; L/R Front Trim Moulding Assembly; Nitto Foam Strip Cantrail Seal; Front L/R Door Window Weatherstrip Assembly; Front Margin Weatherstrip Assembly; Bonnet Side Weatherstrip; Weatherstrip Bd Sd-Dlid L/R; L/R Inner Door Weatherstrip Assembly; Front L/R Door Lower Margin Weatherstrip; L/R Door Waist Seal; ...; + fasteners x3 |
| Sound & Heat Control > Front Sound Insulation (Coupe-Front-Sound-Insulation) | 17 | L/R Fender Baffle NVH; Front Bulkhead Bottom NVH; L/R Top Front Bulkhead NVH; Front Tunnel Baffle NVH; L/R Interior Front Bulkhead NVH; NVH Interior Front L/R Drive L/R S; Engine Bay NVH Kit; Plenum Baffle NVH; Vacuum Pump Jacket NVH; Sound Regulator Jacket NVH; Small Fir Tree Fasteners 6.4×2.3; + fasteners x2 |
| Sound & Heat Control > Heatshields (Coupe-Heatshields) | 15 | Front Bulkhead Heatshield; Steering Rack Heatshield; L/R Aero Duct; L/R Standard Finish Bonnet Heatshield; L/R Gold Finish Bonnet Heatshield; Boot Floor Insulation; Heatshield Support Bracket; Basotec Brake Booster Heatshield; + fasteners x3 |
| Sound & Heat Control > Rear Sound Insulation (Coupe-Rear-Sound-Insulation) | 36 | L/R B-Pillar NVH; B-Pillar Lower Cavity NVH; Cantrail Baffle NVH; L/R Exterior Transmission NVH; L/R Exterior Transmission NVH); L/R Exterior Tunnel NVH; L/R Front Footwell NVH; L/R Rear Footwell NVH; Upper Fuel Tank NVH; Heel Board NVH; Front Interior Tunnel NVH; Interior Rear Bulkhead NVH; Interior Transmission NVH; Door Panel NCH Panel; L/R Front Floor NVH Panel; Roof Panel NVH; L/R Tunnel NVH Panel; ...; + fasteners x3 |
| Sports Seating (Coupe-Sports-Seating) | 55 | Fm Assembly Cushion; Sport Seat Squab Foam; Sports Seat Squab Foam Assembly; Passenger Seat Frame with Isofix; Passenger Seat Frame with Adjustable Bolster; Standard Passenger Seat Frame; Passenger Seat Frame with Top Teather; Passenger Seat Frame with Top Teather & Adjustable Bolster; Sports Seat Front L/R Carbon 2x2 Twill Back Shell Veneer; Sports Seat Chopped Carbon Back Shell Veneer; ...; + fasteners x8 |
| Undertrays > Front Undertrays (Coupe-Front-Undertrays) | 10 | Front Mid Undertray; Volante Front Mid Undertray; Front Undertray Airdam; Front Undertray; Scrivet-6 - 14 Mm; L/R Venturi Vane; + fasteners x3 |
| Undertrays > Mid Undertrays (Coupe-Mid-Undertrays) | 3 | Rear Mid Undertray; + fasteners x2 |
| Undertrays > Rear Undertrays (Coupe-Rear-Undertrays) | 3 | Shield Rear Bumper Opg; Rear Undertray; + fasteners x1 |
| Upper Cabin Interior Trim > A Pillar & Cantrail (Coupe-A-Pillar-and-Cantrail) | 6 | Roof Foam Block; Nitto Foam Strip Cantrail Seal; Pre Cut Anti-Squeak Tape; + fasteners x3 |
| Upper Cabin Interior Trim > Headliner (Coupe-Headliner-1) | 19 | Gasket; M5X20 Stainless Pil; Microphone Bezel; L/R Mirror Foot Cover; Rain Sensor Cover; Roof Damping Panel; Sunvisor Assembly L/R; Anti Rattle Holder; Interior Lamp Ambient Bezel; Foam Strip, 276mm Long; Scrivet; Anti-Rattle Foam Strip; + fasteners x3 |
| Wipers & Washers > Rain Sensor (Coupe-Rain-Sensor) | 1 | Rain and Daylight Sensor |
| Wipers & Washers > Windscreen Washer (Coupe-Windscreen-Washer) | 10 | Washer Jet Assembly; Windscreen Washer Tube Assembly; Washer Filler Neck Assembly; Windscreen Wash Reservoir Assembly; + fasteners x6 |
| Wipers & Washers > Wiper (Coupe-Wiper) | 8 | Replacement Wiper Blades; Wiper Spindle Cap; L/R Wiper Arm Assembly; Wiper Arm Restrictor; L/R Wiper Motor Assembly; + fasteners x1 |

#### 9.3.2 Body System Volante (9 groups listed, 145 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| Convertible Roof > Folding Roof Stowage (Volante-Folding-Roof-Stowage) | 8 | Volante L/R Roof Stowage Microswitch Assembly; Microswitch Bracket L/R; Volante Roof Stowage Trimmed Divider Assembly; Volante Roof Stowage Gas Strut Divider; Conicaliper Bump Stop; Small Fir Tree Fasteners 6.4×2.3; + fasteners x2 |
| Convertible Roof > Roof Assembly (Volante-Roof-Assembly) | 48 | Volante Convertible Roof Assembly in Alantic and; Volante Convertible Roof Assembly in Alantic and Tailors; Volante Convertible Roof Assembly in Alantic and Light Tan; Volante Convertible Roof Assembly in Sandstorm and; Volante Convertible Roof Assembly in - and Moonshadow; Volante Convertible Roof Assembly in - and; Volante Convertible Roof Assembly in Bordeaux and Light Tan; ... |
| Convertible Roof > Roof Control Module (Volante-Roof-Control-Module) | 5 | Volante Convertible Roof Module; Volante Roof Convertible Module Bracket; Anti-Rattle Foam Strip; + fasteners x2 |
| Convertible Roof > Roof Electrical (Volante-Roof-Electrical) | 13 | Volante Roof Hydraulic Oil; Volante Roof Hydraulic Pump Unit; Volante Roof Hydraulic Reservoir Cap; Volante Complete Hydraulic System; Volante Roof Hydraulic System Fixing Kit; Volante Roof L/R Main Cylinder; Volante Roof Pump Insulation Jacket; Volante Roof L/R Tension Bow Cylinder; Volante L/R Tonneau Cylinder; Volante Roof Wiring Harness |
| Convertible Roof > Roof Mechanisms (Volante-Roof-Mechanisms) | 15 | Volante Front Header Latch Kit; Volante Roof Hall Sensor and Flylead; Volante Latch Motor Assembly; Volante Latch Striker Microswitch Kit; Volante Roof L/R Latch Striker; Volante Microswitch Harness Assembly; Volante Roof Small Parks Kit including Buffers, Hinges and Guides; Scw-M8X1.25 Pan Torx; Volante L/R C-Flap Assembly; Volante C-Flap Cable Assembly; Volante Roof Manual Winder Emergency Tool; + fasteners x2 |
| Convertible Roof > Roof Panel (Coupe-Roof-Panel) | 3 | Roof Foam Pad 250x25; Pad-Chmsl On Rear Hdr; Roof Panel Carbon |
| Convertible Roof > Roof Trim (Volante-Roof-Trim) | 33 | Volante Header Trim Plug; Volante Tailers Header Trim Plug; Volante Obsidian Header Trim Plug; Volante Light Tan Header Trim Plug; Volante Chancellors Header Trim Plug; Volante Moonshadow Header Trim Plug; Volante Header Trim Fixing Kit; Volante Obsidian Header Trim Kit; Volante Header Trim Kit; Volante Tailers Header Trim Kit; Volante Light Tan Header Trim Kit; Volante Moonshadow Header Trim Kit; ... |
| Convertible Roof > Tonneau Cover (Volante-Tonneau-Cover) | 19 | Volante Tonneau Inner Bumpstop Bracket; Volante Tonneau Outer Bumpstop Bracket; Volante Tonneau Hinge; Volante Tonneau Emergency Release Cable; Volante L/R Tonneau Mechanism; Volante Tonneau L/R Microswitch Assembly; Volante Tonneau Small Parts Kit; Assembly Tonneau; Volante Tonneau Bumpstop Bracket; Bump Assembly; Fixed Door Bumpstop; + fasteners x6 |
| Convertible Roof > Wind Deflector (Volante-Wind-Deflector) | 1 | Wind Deflector Kit |

#### 9.3.3 Brake (8 groups listed, 154 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| Brake Actuation & Pedal (Brake-Actuation-and-Pedal) | 10 | Pedal Accelerator; Brake Pedal and Bracket; Brake Pedal Sensor; + fasteners x4 |
| Brake Kits (Front-Brake-Pads-Set-for-DBS-Superleggera) | 5 | Carbon Ceramic Brake Discs; Brake Pads; Front Brake Pad Wear Sensor Lead; Rear Brake Pad Wear Sensor Lead; + fasteners x1 |
| Brake Line & Hose (Brake-Line-and-Hose) | 22 | L/R Front Brake Pipe; Front Modulator to L/R Wheel Brake Pipe; L/R Front Brake Hose Assembly; Rear Brake Hose Assembly 308mm; Rear Brake Hose Assembly 288mm; Master Cylinder to ABS Modulator Brake Pipe; L/R Rear Bulkhead Pipe; Front L/R Brake Hose to Body Mounting Bracket; Rear L/R Hose to Body Mounting Bracket; L/R Modulator to Rear Brake Pipe; + fasteners x2 |
| Electronic Brake Control (Electronic-Brake-Control-1) | 3 | ABS Modulator Service Part; ABS Modulator Bracket; + fasteners x1 |
| Front Brake (Front-Brake-1) | 56 | Carbon Ceramic Brake Discs; Brake Pads; Front L/R Brake Caliper; Front Brake Pad Wear Sensor Lead; Front L/R Brake Shield; Front Brake Dust Boot Kit; Front Brake Caliper Springs and Pin Kit; Volante Front L/R Brake Caliper; L/R Front Wheel Caliper Assembly; L/R Anodised Front Wheel Caliper Assembly; L/R AMR Lime Front Wheel Caliper Assembly; L/R Front Wheel Brake Caliper; L/R Vivd Front Wheel Caliper Assembly; + fasteners x1 |
| Handbrake (Handbrake) | 5 | L/R Parking Brake Caliper; Slider Kit Parking Brake Bushes and Pins Kit; Handbrake Caliper Bolts for Vehicles; Axle Set Parking Brake Pads Kit |
| Power Brake (Power-Brake) | 14 | Brake Vacuum Pump Lower Bracket; Power Brake Vacuum Sensor; Brake Reservoir Kit; Brake Vacuum Pump Upper Bracket; Bk Bst & Master Cylinder; Bk Bst And Master Cylinder; Brake Fluid Reservoir Filler Cap; Power Brake Vacuum Brake Hose; Electronic Brake System Vacuum Pump; + fasteners x4 |
| Rear Brake (Rear-Brake) | 39 | Brake Pads; Carbon Ceramic Brake Discs; Brake Disc Retaining Bolts; L/R Rear Brake Caliper; Rear Brake Pad Wear Sensor Lead; Rear Brake Spring And Pin Kit; L/R Rear Wheel Brake Disc Shield; ABS Sensor; Bleed Screw Kit; Dust Boot Kit Rear Caliper; + fasteners x3 |

#### 9.3.4 Climate Control (7 groups listed, 105 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| Air Con Lines for LHD (Air-Con-Lines-for-LHD) | 20 | Air Con Compressor to Block Tube Assembly; Air Con Condenser to Block Tube Assembly; Air Con Block to LHX Tube Assembly; Air Con Compressor Inlet Tube Assembly; Air Con LHX Tube Assembly; Air Con Evaporator Inlet Tube Assembly; Air Con Evaporator Outlet Tube Assembly; Air Con Pressure Sensor; Air Con Condenser Service Kit; Air Conditioning Condenser Assembly; + fasteners x8 |
| Air Con Lines for RHD (Air-Con-Lines-for-LHD) | 26 | Air Con Compressor to Block Tube Assembly; Air Con Condenser to Block Tube Assembly; Air Con Block to LHX Tube Assembly; Air Con Evaporator Inlet Tube Assembly; Air Con Compressor Inlet Tube Assembly; Air Con LHX Tube Assembly; Air Con Evaporator Outlet Tube Assembly; Air Con Pressure Sensor; Air Conditioning Condenser Assembly; Oil Cooler Mounting Buffer; + fasteners x12 |
| Air Distribution (Air-Distribution) | 15 | L/R Outer HVAC Duct; Lower Driver Duct; Lower Passenger Duct; L/R Window De-Mist Adaptor Duct; M4X20 Patch Lock; + fasteners x6 |
| Air Extraction (Air-Extraction) | 3 | Air Exterior Vent Adaptor Plate; Air Con Rear Outer Air Vent Grille; + fasteners x1 |
| Air Intake (Air-Intake) | 5 | Air Inlet Duct; Heater Inlet Duct; + fasteners x1 |
| Climate Control Sensor (Climate-Control-Sensor) | 6 | HVAC Electronic Climate Control Unit; HVAC Outer Foot Duct Sensor; HVAC Cabin Temperature Sensor; HVAC Air Quality Sensor; HVAC Ambient Temperature Sensor |
| HVAC Unit (HVAC-Unit) | 30 | Air Pollen Filter for + Models; HVAC Gasket Kit; HVAC Seal; HVAC Stepper Motor Flap and Vent Actuator; HVAC Heater Core Assembly; HVAC Pipeline Kit; HVAC Assembly; HVAC Motor And Fan Blower Assembly; HVAC Blower Regulator Parts Kit; HVAC Temperature Sensor; Drain Tube Assembly; HVAC Wiring Harness; HVAC Side Cowl Duct; hvac PTC Frame Cover Kit; L/R HVAC Inner Panel Opening Cover; HVAC Blanking Plug; HVAC Evaporator; ...; + fasteners x4 |

#### 9.3.5 Driver Information (5 groups listed, 35 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| Owners Guide (Coupe-Owners-Guide) | 1 | Owners Guide Handbook |
| Driver Information Display (Driver-Information-Display) | 6 | IC Speaker without Capacitor; Driver Information Module Cluster; Driver Information Cluster Cooling Fan Assembly; + fasteners x2 |
| Horn Assembly (Horn-Assembly) | 3 | Horn Mounting Bracket; Traffic Horn Assembly And Bracket; + fasteners x1 |
| Parking Aid (Parking-Aid) | 16 | Parking Aid Module; Parking Aid Sensor Speaker; Rps Module; Rps Speaker Bracket; Parking Aid Speaker Bracket; Sensor Parking Aid; Front Short Range Parking Aid Sensor; Front Long Range Parking Aid Sensor; Coupling Snaploc 7mm; Decoupling Ring; Parking Sensor Inboard Rear Sensors Heatshield; Transmission Oil Cooler Mounting Isolator; + fasteners x4 |
| Parking Camera (Parking-Camera) | 9 | Front Parking Camera Bracket; Front Parking Camera; Svs Camera Module; Rear Parking Camera Bezel; Rear Parking Camera Bracket; Rear Parking Camera; + fasteners x3 |

#### 9.3.6 Electrical (23 groups listed, 303 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| Alarm System (Alarm-System) | 11 | Interior Scanning Sensor; Alarm Module; Alarm Siren Bracket; L/R Alarm Sensor Bracket; Anti-Theft Alarm Siren; + fasteners x4 |
| Battery Electrical Wiring (Battery-Electrical-Wiring) | 20 | Battery Front Stud Bracket; Transmission Earth Strap 6.4mm Eyelets; Transmission Earth Strap 8.5mm Eyelets; Spring Wash-M8-S/St; Battery Cable Mounting Block; Battery Cable Assembly plus to PSS; Clean & Dirty Feed Battery Cable; Engine Bay Battery Cable; + fasteners x11 |
| Blind Spot Monitoring (Blind-Spot-Monitoring) | 2 | Blindspot Monitoring Module Assembly; + fasteners x1 |
| Cabin & Instrument Panel Harness Connector (Cabin-and-Instrument-Panel-Harness-Connector) | 5 | Harness Repair Kit; Wiring Connector; Socket Hose 22p 180 Code A; Socket Hose 12p Y29 |
| Car Battery (Car-Battey) | 10 | Trickle Charger Socket Assembly; Battery Clamp; Battery Vent Tube; Intelligent Battery Monitor System; Battery Vent Elbow; Battery Vent Tube 390mm For; + fasteners x3 |
| Cat 5 Tracker (Cat-5-Tracker) | 7 | e-Call Tracker Module; GPS and Emergency Antenna; GSM Diagnosable Antenna; Gps Antenna; RF Tag Antenna; Cat 5 Id Tag |
| Cabin Electrical Wiring (Coupe-Cabin-Electrical-Wiring) | 54 | Fuse-20A-U-J Case; Fuse-30A-K-J Case; Fuse-40A-G-J Case; Fuse-50A-R-J Case; Fuse-60A-Y-J Case; ASK Cabin Harness; B&O Cabin Harness; Japan B&O Cabin Harness; Japan ASK Cabin Harness; Drivers Door Harness; Passenger Door Harness; Passengers Door Link Harness; Rear Lamp Link Harness; Relay Plug-In; Relay-5 Way-Micro; Relay-Bcr Control; Blanking Plug Dmtl; L/R Rear Cabin Harness Inline Bracket; ...; + fasteners x5 |
| Electrical Switches > Auxiliary Socket (DBS-Superleggera-AuxiliarySocket) | 4 | Auxiliary Socket; Auxiliary Socket Blanking Plug; Cigarette Lighter Element; Glowring And Lamp Assembly |
| Electrical Switches > Centre Stack Switches (DBS-Superleggera-Centre-Stack-Switches) | 9 | Centre Stack Neutral Switch; Centre Stack Park Switch; Centre Stack Reverse Switch; Centre Stack Drive Switch; Engine Dashboard Start and Stop Switch for + Models; Centre Stack Assembly with Heated Seats; Centre Stack Assembly with Heated & Vented Seats; + fasteners x2 |
| Electrical Switches > Console Mounted Switches (DBS-Superleggera-Console-Mounted-Switches) | 11 | Centre Console Control C Assembly; L/R Control Centre Bracket; Centre Console Touchpad Module; Centre Console Armrest Control Switch; Centre Console Front Control Bezel; Centre Console Control Bezel; Convertible Roof Switch; Emergency Call Switch; + fasteners x2 |
| Electrical Switches > Door Switches (DBS-Superleggera-Door-Switches) | 3 | Drivers Door Switch; Passenger Door Switch |
| Electrical Switches > IP Mounted Switches (DBS-Superleggera-IP-Mounted-Switches) | 6 | Master Light Switch; Cabin Bonnet Release Switch; IP Mounted Master Light Switch; Electronic Parking Brake Switch; Passenger Airbag Deactivation Switch |
| Electrical Switches > Steering Column Switchgear (DBS-Superleggera-Steering-Column-Switchgear) | 10 | Paddleshift Assembly; Top Paddleshift Bracket; Carbon 2x2 Twill Paddleshift Assembly; Lower Paddleshift Bracket; Steering Column Switch Assembly; + fasteners x2 |
| Electrical Switches > Seat Switches (DBS-Superleggera-Seat-Switches) | 9 | L/R Lumbar Seat Adjustment Switch; L/R Lumbar and Bolster Seat Adjustment Switch; L/R Lumbar and Bolster Seat Adjustment Sietch; 12 L/R Seat Adjustment; + fasteners x1 |
| Front Electrical Wiring (2019-Vantage-V12-Front-Electrical-Wiring-Parts) | 23 | Front Bumper Harness; Fuse 40 Amp; Fuse-100A-Bk-Idi; Fuse-150 Amp Midi; Fuse-50A-Midi; Heatsink-Solid State; Forward Harness; Fuse Box Lid; Pre-Fusebox Cover; Relay Plug-In; Spring Wash-M8-S/St; Water Pump Link Harness; Blanking Plug; L/R Lower Engine Bay Fusebox Bracket; L/R Upper Engine Bay Fusebox Bracket; EPAS Harness Assembly; Fuse10 Amp; + fasteners x3 |
| Instrument Panel Electrical Wiring (Instrument-Panel-Electrical-Wiring) | 21 | Harness Repair Kit; IP Main Facia Harness; Volante IP Main Facia Harness; Volante Japan IP Main Facia Harness; Japan IP Main Facia Harness; L/R Drive Instrument Panel Link; Volante Instrument Panel Facia Link Harness; Mini Fuse-10A Pack 10; Mini Fuse-15A Pack 10; Mini Fuse-20A Pack 10; Mini Fuse-5A Pack 10; Mini Fuse-7.5A Pack 10; + fasteners x1 |
| Key Fob (Key-Fob) | 1 | ECU Plastic Key Fob – |
| Multi-Function Module (Multi-Function-Module) | 13 | Body Module Bracket; Module-Body Control; Rear Body Control Module Bracket; Rear Body Control Module; L/R Door Module Bracket; L/R Door Control Module; Drive Unit Module; Door Switch Latch Encoder; + fasteners x2 |
| ODOS Telemetrics (ODOS-Telemetrics) | 2 | Anti-Rattle Foam Strip; + fasteners x1 |
| Rear Electrical Wiring (Rear-Electrical-Wiring) | 26 | Front Header Link Harness; L/R Rear Support Harness Bracket; Rear Bumper Harness; Volante Rear Bumper Harness; L/R Antenna Harness Link; Japan L/R Antenna Harness Link; L/R Antenna Link Harness; Japan L/R Antenna Link Harness; Antenna Harness; Japan Antenna Harness; Transmission Harness; Volante Transmission Harness; Blanking Plug; L/R Rear Body Harness Link; L/R Decklid Harness; Japan L/R Decklid Harness; ...; + fasteners x6 |
| Remote Keyless Entry (Remote-Keyless-Entry) | 6 | Electronic Ignition Switch; Keyless Ignition Module; Keyless Go Antenna; + fasteners x3 |
| Toll Reader (Toll-Reader-1) | 3 | Japan Toll Reader Bracket; + fasteners x2 |
| Cabin Electrical Wiring (Coupe-Cabin-Electrical-Wiring) | 47 | Volante Header Pod Harness; Volante Japan Header Pod Harness; Fuse-20A-U-J Case; Fuse-30A-K-J Case; Fuse-40A-G-J Case; Fuse-50A-R-J Case; Fuse-60A-Y-J Case; Volante Header Pod Harness Bracket; Volante B&O Cabin Harness; Volante ASK Cabin Harness; Volante Japan B&O Cabin Harness; Passengers Door Link Harness; Rear Lamp Link Harness; Relay Plug-In; Relay-5 Way-Micro; Relay-Bcr Control; Volante Japan ASK Cabin Harness; ...; + fasteners x4 |

#### 9.3.7 Engine (23 groups listed, 426 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| Engine Air Cleaner & Emission > Engine Air Cleaner (Engine-Air-Cleaner-and-Emission) | 11 | L/R Airbox Assembly; MAF Sensor; L/R Inlet Pump Hose; L/R Clean Air Duct; + fasteners x4 |
| Engine Air Cleaner & Emission > Engine Breather System (Engine-Breather-System) | 12 | Breather System Front Oil Separator Gasket; Crankcase Breather Hose Assembly; Hose Clamp 25mm x 7mm; Hose Clamp 35mm x 7mm; Breather System Rear Oil Separator Gasket; Oil Separator Assembly; L/R Rear Breather Pipe; L/R Front Breather Pipe; + fasteners x2 |
| Engine Air Cleaner & Emission > Engine Charge Air Cooler (Engine-Charge-Air-Cooler) | 14 | Recirculation Valve; WCAC L/R Return Tube; L/R Turbo to WCAC Hose; Water-Cooled Aftercooler Assembly L/R; Front WCAC Bracket; Bush; Front WCAC Front Bush; + fasteners x4 |
| Engine Air Cleaner & Emission > Engine Secondary Air System (Engine-Secondary-Air-System) | 19 | L/R Secondary Air Feed Tube; Front L/R Side Air Intake Engine Hose; L/R Front SAI Hose; Secondary Air Gasket; L/R Secondary Air Pump Delivery Hose; Secondary Air L/R Pump Delivery Hose; Secondary Air ACV L/R Vaccum Harness; L/R Secondary Air Pump; Vacuum Solenoid; Secondary Air Control Valve; Secondary Air Wiring Harness Carrier Bracket; Secondary Air Main Vaccum Harness; Vacuum Tank; + fasteners x4 |
| Engine Air Cleaner & Emission > Engine Throttle Body (Engine-Throttle-Body) | 12 | Plastic L/R Inlet Manifold Adaptor; Purge Valve Assembly; Throttle Body L/R Support; L/R Throttle Body Assembly; Throttle Cuff; Throttle Body Air Intake Charge Adaptor; Duct to Throttle Seal; + fasteners x3 |
| Engine Camshaft & Timing AE31 (Engine-Camshaft-and-Timing-AE31) | 22 | Inlet Valve; L/R Inlet Camshaft; Engine Valve Lash Adjuster Assembly; Engine Timing Chain Arm Assembly; Engine Rocker Arm Assembly; L/R Exhaust Camshaft; Exhaust Valve; Engine Timing Chain; Cam Timing Assembly - Engine Variable Exhaust; Cam Timing Assembly - Engine Variable Intake; Guide Assembly Timing Chain; Guide Assembly Timing Chain for Vehicles; Engine Valve Spring Key; Engine Valve Stem Seal Assembly; ...; + fasteners x4 |
| Engine Camshaft & Timing AE31a (Engine-Camshaft-and-Timing-AE31) | 21 | Inlet Valve; L/R Inlet Camshaft; Engine Valve Lash Adjuster Assembly; Engine Timing Chain Arm Assembly; Engine Rocker Arm Assembly; L/R Exhaust Camshaft; Exhaust Valve; Engine Timing Chain; Cam Timing Assembly - Engine Variable Exhaust; Cam Timing Assembly - Engine Variable Intake; Guide Assembly Timing Chain; Guide Assembly Timing Chain for Vehicles; Engine Valve Spring Key; Spring Valve; ...; + fasteners x4 |
| Engine Cooling System > Engine Cooling Fan (Engine-Cooling-Fan) | 4 | Cooling Fan Assembly; + fasteners x3 |
| Engine Cooling System > Engine Heater Hoses (Engine-Heater-Hoses) | 5 | Heater Inlet Hose Assembly; Heater Outlet Hose Assembly; + fasteners x1 |
| Engine Cooling System > Engine High Temperature System (Engine-High-Temperature-System) | 58 | Oil Cooler Return Pipe Assembly; Coolant Pipe Assembly; L/R Turbo Inlet Pipe Assembly; L/R Turbo Return Pipe Assembly; Supply Tank Hose Assembly; Heater Inlet Hoses Pipe Assembly; Cooling Pack Mounting Rubber; L/R Radiator Seal; Overflow Hose; Oil Cooler Feed Pipe; Pressure Cap Assembly 180Kpa; Coolant Temperature Sensor; Thermostat Assembly; Top Hose Assembly; to L/R Turbocharger Crossover Pipe Assembly; ...; + fasteners x15 |
| Engine Cooling System > Engine Low Temperature System (Engine-Low-Temperature-System) | 15 | Radiator Pack 400mm Rubber Seal; WCAC Feed Pipe Assembly; WCAC Return Pipe Assembly; AC Condenser Rubber Seal; E-Pump Retaining Strap; WCAC Harness to L/R Radiator Return Hose Assembly; Wacac Outlet Hs Assembly L/R; Auxilary Hx Outlet H Assembly L/R; L/R Auxiliary Radiator; Base Bracket Epump Comm; WCAC Hose Support Bracket; Low Temperature System Radiator Assemblt; L/R E-Pump Outlet Hose Assembly; ...; + fasteners x1 |
| Engine Cover (Engine-Cover) | 30 | Engine Front Cover; Oil Cooler Heatshield; Vent Pipe; Rear Main Bearing Seal Assembly; Thermostat Connection Bracket; WCAC Hose Support Bracket; Theromstat Bracket; HEGO Wiring Bracket; HEGO Sensor Clip Tie Wrap; L/R Solenoid Cover; Engine Gasket Sealing Kit; Engine L/R Front Cover Gasket; Engine Centre Front Cover Gasket; Oil Filler Cap; Front Crankshaft Oil Seal; Rear Crankshaft Oil Seal; + fasteners x12 |
| Engine Crankshaft & Piston (Engine-Crankshaft-and-Piston) | 19 | Grade 2 Lower Main Bearing; Grade 3 Green Lower Main Bearing; Grade 1 Orange Upper Main Bearing; Grade 2 Upper Main Bearing; Grade 3 Green Upper Main Bearing; Grade 1 Orange Lower Main Bearing; Upper Compression Ring; Lower Compression Ring; Oil Control Ring; Thrust Bearing; AE31 Engine Crankshaft TV Damper; Am31 Piston Assembly; AE31A Engine Con-Rod Assembly; Connector Rod Bearing; + fasteners x5 |
| Engine Electrical > Electronic Engine Control (Electronic-Engine-Control-1) | 15 | Knock Sensor Link Lead; Oil Pressure Sensor; Secondary Air Pressure Sensor; Crankshaft Timing Sensor Assembly; AM29 Camshaft Timing Sensor Assembly; Engine Intake Temperature and Pressure Sensor; Knock Sensor Connector Bracket; Sensor Assembly-Knock; Sensor Assembly-Engine Spark K; VCT Solenoid; + fasteners x4 |
| Engine Electrical > Engine Management (Engine-Management) | 10 | L/R ECU Bracket; CPC Module; CPC CAT 5 Tracker Bracket; Am31 Engine Harness; Engine Control Module; + fasteners x4 |
| Engine Electrical > Engine Oxygen Sensor (Engine-Oxygen-Sensor) | 3 | O2 Exhaust Sensor For; HEGO Sensor for Vehicles; + fasteners x1 |
| Engine Exhaust Manifold & Turbo (Engine-Exhaust-Manifold-and-Turbo) | 30 | Gasket Comp-In Duct; Turbocharger Oil Drain Gasket; Exhaust Manifold Centre Heatshield; L/R Exhaust Manifold Heatshield; L/R Turbocharger; L/R Turbocharger Oil Pipe Feed; L/R Turbocharger Oil Pipe Assembly Drain; WCAC L/R Return Tube; L/R Turbo to WCAC Hose; Turbo to Manifold Gasket; Vee Band Clamp Compressor; Exhaust Manifold Catalyst; Exhaust Manifold Gasket; + fasteners x12 |
| Engine Fuel Injection System (Engine-Fuel-Injection-System) | 8 | Fuel Injector Assembly; AE31 Engine L/R Fuel Rail; Fuel Pressure and Temperature Sensor; + fasteners x4 |
| Engine Harness Connector (Engine-Harness-Connector) | 16 | Retaining Plate-105P; Retaining Plate-91P; Sec.Locking Cavities; Socket Housing; Cover 3P; Cover-105P; Cover-91P |
| Engine Ignition (Engine-Ignition) | 3 | NGK Spark Plug; Ignition Coil Assembly for; + fasteners x1 |
| Engine Sound Control (Engine-Sound-Control) | 8 | Engine Sound Regulator; Engine Cobra Duct; Cabin Side Outlet Hose; Engine Actuator Assembly; + fasteners x4 |
| Engine Structure (Engine-Structure) | 48 | Engine Inlet Manifold Gasket; Front Cover Crkc Vent; Breather System Front Oil Separator Gasket; Fuel Vapour Purge Bracket; Manufactor Intake Upper L/R; Oil Restrictor To Camshaft; Oil Squirt Jet; Plug 3/4 inches X 14 Pipe; Plug Assembly Intake Manufactor; Plug-Int Hex Dryseal; Rear Cover Crkc Vent; Breather System Rear Oil Separator Gasket; Valley Brace; AE31a Engine; Anti-Drain Valve; ...; + fasteners x19 |
| Engine Sump (Engine-Sump) | 43 | Oil Drainage Sump Plugs for Engines; Fir Tree Con Insert; Oil Cooler Adaptor to Cylinder Block Gasket; Oil Pan Gasket; One Way Valve; Oil Cooler and Filter Assembly; Oil Pump Solenoid Bracket; Plug-Tapped Oil; Shield Oil Pump Pickup; Solenoid Oil Valve; L/R Inner Drain Pipe Assembly; Oil Dipstick Tube; Oil Return L/R Turbo Oil Return Tube; Windage Tray Assembly; Am31 Oil Pan Assembly; Am31 Oil Pump Assembly; ...; + fasteners x14 |

#### 9.3.8 Fuel and Exhaust (7 groups listed, 98 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| Evaporative Emission (Evaporative-Emission) | 17 | Fuel Vapour Storage Canister Filter; Volante Tank to Canister Fuel Vapour Line; Tank to Canister Fuel Vapour Line; Volante Canister to Filter Hose; Carbon Canister Assembly; Carbon Canister Bracket; Carbon Canister to Filter Hose; Carbon Canister; Volante Carbon Canister Assembly; Rubber Bush; On-Board Diagnostic Leake Check Pump; + fasteners x2 |
| Exhaust Emission Control (Exhaust-Emission-Control) | 6 | O2 Exhaust Sensor For; Rear Breather Plate Gasket; V Band Clamp; HEGO Sensor for Vehicles; Clip Harness Retainer; + fasteners x1 |
| Exhaust Pipe & Shield (DB11-V12-Exhaust-Pipe-and-Shield-Parts) | 32 | Front Inter Exhaust; Heat Shield Mfloor; Heat Shield Underbody; Muffler Quad Ss; Muffler Ti; Spring-Exhaust Clamp D; Exhaust Stub Pipe; L/R Stainless Steel Outer Tail Pipe; L/R Titanium Outer Tail Pipe; L/R Exhaust Mounting Bracket; Bracket Heat Shield; L/R Rear Muffler Bracket; Bracket Support; Exhaust Pipe Clamp; Exhaust Actuator; Exhaust Bracket L/R Db; Exhaust Bracket L/R D; Exhaust Centre; Exhaust Centre Ti; ...; + fasteners x5 |
| Fuel Distribution (Fuel-Distribution) | 6 | Engine Fuel Line Assembly; Fuel Line Feed; Fuel Line Hanger Plate; Under Floor Rear Fuel Line Assembly; Fuel Vapour Line |
| Fuel Filler (Fuel-Filler) | 10 | Fuel Filler Pipe Assembly; Volante Fuel Filler Pipe Assembly; Fuel Tank Filler to BIW Gaiter; Hose Clamp-12Mm Wide; Tls Drain Plug; + fasteners x2 |
| Fuel System Control Module (Fuel-System-Control-Module) | 5 | Volante Fuel System Module Mounting Bracket; Fuel System Control Module; + fasteners x3 |
| Fuel Tank Assembly (Fuel-Tank-Assembly) | 22 | Fuel Filter Assembly; Fuel Pump PRV Assembly; Fuel Pump Prv; Fuel Tank Assembly; Volante Fuel Tank Cover Plate; L/R Fuel Tank Lower Packer; L/R Fuel Tank Support Strap; L/R Fuel Tank Upper Packer; Fuel Tank Cover Plate Gasket; Fuel Tank Remote Jet Pump; Fuel Tank Rear Rubber Isolating Strip; Front Rubber Insulating Strip; Fuel Tank Sender Unit; Fuel Tank Cover Plate; Fuel Tank Clamp Plate; Fuel Tank Cover Gasket; + fasteners x2 |

#### 9.3.9 In Vehicle Entertainment (10 groups listed, 80 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| ASK Amplifer (ASK-Amplifer) | 3 | P3 Amplifier Bracket; Audio Amplifier Ask; + fasteners x1 |
| B & O Amplifer (B-and-O-Amplifer) | 4 | B&O P3 Amplifier; P3 Amplifier Bracket; Audio Amplifier Ask; + fasteners x1 |
| Antenna (Coupe-Antenna) | 32 | L/R FM2 Radio Antenna; Japan L/R FM2 Radio Antenna; L/R Radio Antenna Bracket; GPS Nav Antenna; Harness Clip 6.4; SDARS Antenna; SDARS BASEPLATE; Japan Radio TV/FM Antenna; Radio Antenna Wavetrap Filter 42 Amp; L/R Antenna Radio Wavetrap Bracket; FM2/DAB Antenna; AM Radio Amplifier; Dab Antenna; Japan L/R Radio Antenna 315Mhz; L/R Radio Antenna 433Mhz; China L/R Radio Antenna 315Mhz; Bluetooth Antenna; ...; + fasteners x5 |
| Digital Tuner (Digital-Tuner) | 4 | SDARS Digital Tuner; DAB Digital Tuner; Japan TV/DAB Digital Tuner; + fasteners x1 |
| Display Screen (Display-Screen) | 3 | Eizo Display Screen Light Guide; Eizo Display Screen; + fasteners x1 |
| Infotainment Head Unit (Infotainment-Head-Unit) | 5 | Infotainment Head Unit; Japan Infotainment Head Unit |
| Microphone (Microphone) | 2 | Telephone Microphone 125mm; Microphone Assembly |
| Speakers (Speakers) | 24 | B&O Audio Centre Speaker; B&O Audio L/R Door Speaker; L/R B&O Audio Rear Speaker; Volante B&O Audio Rear Subwoofer; L/R B&O Woofer; Instrument Panel Mounted Tweeter; ASK Audio Centre Speaker; Volante Premium ASK Audio Rear Subwoofer; Premium ASK Audio Rear Subwoofer; L/R ASK Audio Rear Speaker; B&O Basalt Acoustic Lens Tweeter; L/R ASK Audio Woofer; ASK Audio L/R Door Speaker; + fasteners x5 |
| USB & SD Port (USB-and-SD-Port) | 1 | Centre Stack USB Miltimedia Input |
| Antenna (Coupe-Antenna) | 2 | Volante GPS Antenna Baseplate; DAB Laird Radio Antenna |

#### 9.3.10 Lighting (4 groups listed, 54 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| Front Lighting (Front-Lighting-1) | 11 | L/R Front Side Marker; L/R Headlamp Assembly; Headlamp Adjuster M20; + fasteners x2 |
| Interior Lighting (Interior-Lighting) | 8 | Interior LED Lamp; Light Guide Short; Capactive Map Lamp; LED Map Lamp Lens And Bezel Assembly; Led Ambient Lamp; Interior Lamp PCB Housing Assembly; + fasteners x2 |
| Rain & Daylight Sensor (Rain-and-Daylight-Sensor) | 1 | Rain and Daylight Sensor |
| Rear Lighting (Rear-Lighting) | 34 | Number Plate Lamp Assembly; Rear Fog/Reverse Lamp; L/R Rear Side Marker; Tail Lamp Fix Seal; Lens L/R Tail Lamp Assembly; Smoked Lens L/R Tail Lamp Assembly; Tail Lamp Adjuster; Centre High Mounted Stop Lamp; Volante Centre High Mounted Stop Lamp; Decklid Lamp Rose; Decklid Lamp Smoke; L/R Rear Reflex Reflector; Fixing Seal for Rear Lamp Assembly; + fasteners x11 |

#### 9.3.11 Steering (5 groups listed, 52 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| Driveline (Driveline) | 16 | Transmission Converter Access Plug; L/R Rear Halfshaft; Rear Outer Sleeve Bearing; TORQUE TUBE ASSY; Anti-Fretting Pase 500g; Rear Driveshaft Assembly to Rear Hub Nut for Vehicles; Torque Converter Access Plug; + fasteners x8 |
| Steering Assembly from 2022 Vehicles > Steering Column (From 2022 MY) (DBS-Superleggera-Steering-Column-Assembly) | 10 | Steering Column Shaft Assembly; Steering Column Shaft; Steering Upper Column Assembly; Steering Column Bulkhead Blanking Cap; Steering Shaft Gaiter; Steering Column Lock Module; + fasteners x2 |
| Steering Assembly from 2022 Vehicles > Steering Cowl (From 2022 MY) (DBS-Superleggera-Steering-Column-Cowl) | 7 | Steering Stalk Finisher Assembly; Steering Rear Stalk Finisher; + fasteners x5 |
| Steering Assembly from 2022 Vehicles > Steering Rack (From 2022 MY) (DBS-Superleggera-Steering-Rack-Assembly) | 6 | Steering Gear Assembly Electric L/R Drive; Steering Track Rod End; + fasteners x3 |
| Steering Assembly from 2022 Vehicles > Steering Wheel (From 2022 MY) (DBS-Superleggera-Steering-Wheel) | 13 | GT & Heated Steering Wheel; L/R & Steering Wheel Switch; Steering Wheel Airbag Wiring Assembly; Carbon and Sports Steering Wheel; and Sports Steering Wheel; Sports Steering Wheel; Steering Wheel ECU; + fasteners x2 |

#### 9.3.12 Suspension (8 groups listed, 56 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| Front Damper (Front-Damper) | 2 | Front Spring And Damper Assembly; + fasteners x1 |
| Front Stabiliser (Front-Stabiliser-1) | 3 | Front Anti-Roll Bar Link; Front Anti Roll Brake Bush Db; Front Anti Roll Brake |
| Front Suspension (Front-Suspension) | 12 | Front Wheel Hub and Bearing Assembly; L/R Suspension Upper Arm and Bush Assembly; Carbon Brakes L/R Knuckle Assembly; Front Suspension L/R Lower Arm and Bush Assembly; Arm & Bush Assembly - L/R; Front Lower Suspension Arm Cam Bolt Assembly M12; Front Lower Suspension Arm Cam Bolt Assembly M14; + fasteners x3 |
| Rear Damper (Rear-Damper) | 5 | Volante Rear Spring and Damper Assembly; Rear Spring And Damper Assembly; + fasteners x3 |
| Rear Stabiliser (Rear-Stabiliser) | 6 | Rear Suspension Anti-Roll Bar Link; Rear Anti-Roll Bar; Rear Anti-Roll Bar Bush; Front Anti-Roll Bar Strap; + fasteners x2 |
| Rear Suspension (Rear-Suspension) | 18 | Rear Suspension Hub and Bearing Assembly; Rear Suspension L/R Wheel Knuckle Assembly; Rear Suspension L/R Rear Wheel Knuckle Assembly; Rear Suspension Toe Control Arm; Rear Suspension Torque Reaction Link; Rear Suspension Upper Arm Assembly; L/R Rear Suspension Lower Arm and Bush Assembly; Hex Flange M14; + fasteners x9 |
| Ride Height Control (Ride-Height-Control) | 6 | Ride Height Sensor Assembly; Low-G Acclerometer; Adaptive Damping Control Module; Damper Control Adaptor; + fasteners x2 |
| Tyre Pressure Monitoring (Tyre-Pressure-Monitoring) | 4 | Tyre Pressure Monitoring System 433 Mhz; Tpms Front Bracket; Tyre Pressure Monitoring System 315 Mhz; + fasteners x1 |

#### 9.3.13 Transmission (3 groups listed, 50 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| Differential Assembly (Differential-Assembly) | 17 | FNL DRIVE UNIT; Differential Oil Temperature Sensor; Differential Plastic Coolant Cover; Differential Pipe Clip Bracket; Automatic Differential Breather; Manual Transaxle Breather Pipe Adaptor; Differential Cover; Axle Cooler Elbow; Differential Breather Pipe; Drain Plug M22; L/R Ouput Shaft Seal; + fasteners x6 |
| Transmission Assembly (Transmission-Assembly) | 16 | Flexplate Adaptor; Output Shaft Seal; Torque Converter Replacement Kit; Transmission ZF 8HP95; Transmission Oil Pan; Transmission Mechatronic Sealing Kit; Transmission Oil Filter Kit; Automatic Transmission Tube Assembly; 8HP to Differential Shaft; Hose Clamp and Park Brake Release Bracket; + fasteners x6 |
| Transmission Cooling (Transmission-Cooling) | 17 | Transmission Cooling Rear Heat Exchanger Outlet Hose; Transmission Cooling Heat Exchanger Assembly; Transmission Cooling Rear Heat Exchanger; HX Inlet Hose Assembly; HX Outlet Hose Assembly; Transmission Rear Oil Pipe Assembly; Front Pipe Assembly; Inlet Mid Pipe Assembly; Outlet Mid Pipe Assembly; Transmission Cooling Rear Pipe Assembly; E-Pump Retaining Strap; Water Pump Outlet Hose; ...; + fasteners x4 |

#### 9.3.14 Wheel and Tyre (1 groups listed, 11 catalogue rows)
| Group (diagram file) | Rows | Distinct parts (colour/market/L-R variants merged; fasteners counted) |
|---|---|---|
| DBS Superleggera Wheel and Tyre Parts (DBS-Superleggera-Wheel-and-Tyre-Parts) | 11 | Wheels; Wheel Centre Caps - In Various Colours & Sets; Carbon Fibre Wheel Centre Caps - Set of 4; Locking Wheel Bolts; Car Tyre Repair Kit; Tyre Pressure Monitoring System Valve & Transmitter 315Mhz; Tyre Pressure Monitoring System Valve & Transmitter 433Mhz; Tyre Inflation Valve Assembly; + fasteners x3 |

======================================================================
## Part list
======================================================================
The full system > group > part hierarchy is §9.3 (14 systems, ~180 groups, 3489 catalogue rows,
2559 part numbers) and the 770-only parts are §9.1. Below: proposed registry entries for the parts
that the OFFICIAL sources in this report name or describe (the other research topics refine shapes).
Zones: exterior / interior / engine-bay / underbody / chassis.

| id | name | category | zone | visible | description | key facts |
|---|---|---|---|---|---|---|
| body-in-white | Bonded aluminium body structure | structure | chassis | no | Extruded aluminium bonded monocoque derived from the DB11 that carries every other part. | "extruded aluminium bonded monocoque" (S6); 770: global torsional stiffness +3% |
| front-subframe | Front subframe / cross member | structure | chassis | no | Carries the front suspension and engine; on the 770 it is stiffened for steering feel. | HY53-5019-AC (DB11 V12 base); 770 "enhanced front cross member", front lateral stiffness +25% |
| rear-frame | Rear frame | structure | chassis | no | Rear subframe carrying the transaxle and rear suspension. | KY53-5R003-AD |
| rear-undertray | Rear undertray / shear panel | aero-structure | underbody | yes (from below) | Flat panel closing the rear underbody that also stiffens it. | 770: thicker "rear sheer panel undertray" (S1, S4) |
| bonnet-770 | Clamshell bonnet (770) | body panel | exterior | yes | Carbon clamshell bonnet hinged at the rear, held by 2 gas struts. | PY73-16612-AB; 2 struts, 2 hinges, 1 latch + 2 strikers (EPC); release button on driver's IP end (S6) |
| horseshoe-vent | Horseshoe bonnet vent | aero | exterior | yes | U-shaped carbon vent frame with louvred legs that pulls hot air out of the radiator area. | PY73-16A758-AA (gloss) / -BA (gloss tint); legs PY73-16C692/16C693 |
| bonnet-flip | Bonnet flip | aero | exterior | yes | Small carbon lip on the bonnet. | PY73-54450-AA/BA |
| front-bumper | Front bumper shell | body panel | exterior | yes | Painted front fascia around the grille, with tolerance-compensating fixings. | DBS SL part carried over; outboard vent openings new on 770 |
| front-splitter-770 | Front splitter (770) | aero | exterior | yes | Carbon blade under the bumper giving downforce and feeding the outboard vents. | PY73-17626-AA/BA; ground clearance 90 incl. air dam (S5, DBS SL) |
| front-corner-duct | Front bumper corner ducts and meshes (L/R) | aero | exterior | yes | The two new outboard vents in the bumper corners. | PY73-018B70/71-AA ducts, PY73-8156/8157-AA meshes |
| radiator-grille | Honeycomb radiator grille | trim | exterior | yes | Large honeycomb-mesh grille in the Aston Martin outline. | KY73-8A100-AB (RoW) / -BB (USA) |
| headlamp | LED headlamp (L/R) | lighting | exterior | yes | Sealed LED unit with DRL, indicator and cornering LEDs. | KY73-13W029/13W030-BC (LHD); all lamps LED, not serviceable (S6) |
| front-wing | Front wing (fender) panel (L/R) | body panel | exterior | yes | Carbon front wing with the side louvre. | EPC "Front Wing Panel Assembly"; louvre in 2x2 twill carbon standard on 770 |
| fender-louvre | Fender louvre (L/R) | aero/trim | exterior | yes | Louvred vent behind the front wheel letting air out of the wheel arch. | EPC "Carbon Louvre Wing"; 770 standard 2x2 twill |
| side-strake | Side strake and strake wing (L/R) | aero | exterior | yes | Blade behind the front wheel ("curlicue"/"open stirrup") guiding air along the flank. | LY73-280B62/63-AC, LY73-289B90/91-AB (named 770) |
| sill-cladding-770 | Carbon sill cladding (L/R) | aero/trim | exterior | yes | New carbon sill element that visually lowers the side towards the rear wheel. | PY73-23934/23935-AA (carbon) / -BA (tinted) |
| front-door | Front door (L/R) | closure | exterior | yes | Door on an upper and a lower hinge with a gas strut; drop glass on a regulator. | EPC: upper + lower hinge, door gas strut; regulator; flush handle with LED (S6) |
| door-handle | Flush door handle (L/R) | closure | exterior | yes | Push-to-present handle with lock/unlock touch switches and a white LED. | S6 p.2.5 |
| mirror | Exterior mirror (L/R) | mirror | exterior | yes | Door mirror with integrated side indicator; carbon cap standard on 770. | width over mirrors 2146 (S5) |
| windscreen | Windscreen and surround | glazing | exterior | yes | Bonded screen; 770 has a 2x2 twill carbon surround. | VIN visible bottom-left of screen (S6) |
| cantrail | Cantrail trim (L/R) | trim | exterior | yes | Roof-side trim strip; carbon 2x2 twill standard on 770. | S1 |
| roof-panel | Roof panel | body panel | exterior | yes | Carbon roof panel (painted or exposed carbon options). | EPC "Roof Panel Carbon"; height 1280 (S5) |
| decklid | Decklid (boot lid) | closure | exterior | yes | Rear lid with integrated AeroBlade outlet and gas strut. | EPC decklid assembly + 2 hinges + 1 gas strut; luggage 270 L |
| rear-spoiler | AeroBlade spoiler blade | aero | exterior | yes | Carbon lip on the decklid trailing edge (fixed blade; SB-01-1094 refers to a deployable spoiler annual check). | KY73-442A92-BC/CB |
| c-duct | C-pillar AeroBlade duct system (L/R) | aero | exterior | yes (inlets) | Ducts from intakes at the C-pillar base to the decklid outlet. | EPC "C Duct System" |
| tail-lamp | LED tail lamp (L/R) and CHMSL | lighting | exterior | yes | Sealed LED tail clusters (red or smoked lens) plus centre high-mount stop lamp. | EPC 4 numbers each lens; CHMSL rear roof cover |
| rear-bumper | Rear bumper shell and corner covers | body panel | exterior | yes | Rear fascia; 770 corner covers differ RoW/USA. | PY73-15A281/282-AA/BA |
| diffuser-770 | Rear diffuser and claddings | aero | exterior | yes | Deeper carbon diffuser with side claddings and heatshields. | PY73-33612-AA/CA, PY73-14G360/361, PY73-17D836/837 |
| exhaust | Exhaust system with quad tailpipes | exhaust | underbody | yes (tips) | Stainless system with cross pipes, active valves, quad tailpipes (2 per side). | S5; EPC stainless or titanium outer tailpipes, actuator |
| wheel-770 | 21-inch honeycomb wheel | wheel | chassis | yes | Forged multi-spoke wheel inspired by Valkyrie/Victor. | 9.5J front, 11.5J rear (DBS SL, carry-over); 5 M14x1.5 bolts; Satin Silver / Satin Black / Satin Black DT |
| tyre | Pirelli P Zero | tyre | chassis | yes | High-performance tyre with noise foam. | 265/35 R21 F, 305/30 R21 R; 2.6/2.8 bar |
| brake-front | Front carbon-ceramic brake | brake | chassis | yes | Ventilated CCB disc with 6-piston caliper. | 410 x 38 mm; caliper colours: black, red, grey, yellow, bronze, etc. (EPC) |
| brake-rear | Rear carbon-ceramic brake + EPB caliper | brake | chassis | yes | Ventilated CCB disc, 4-piston caliper, separate electric park-brake caliper. | 360 x 32 mm |
| front-suspension | Front double wishbone suspension (L/R) | suspension | chassis | partly | Forged aluminium upper/lower wishbones, knuckle, hub, coil-over damper, anti-roll bar. | KY73-18B036-CA spring/damper |
| rear-suspension | Rear multi-link suspension (L/R) | suspension | chassis | partly | Hollow-cast lower arm, forged links, toe link, coil-over damper, anti-roll bar. | KY73-18W002-CA spring/damper |
| steering-column | Solid-mounted steering column | steering | interior | partly | Electrically adjustable column, now rigidly mounted on the 770 for feel. | 2.27 turns lock-to-lock (S6); 13.09:1 rack (S5) |
| steering-rack | EPAS rack | steering | chassis | no | Electric power-assisted rack and pinion. | speed-sensitive |
| engine-v12 | 5.2 twin-turbo V12 (AE31a) | engine | engine-bay | yes | Front-mid-mounted 60 deg V12 with two turbochargers and two water-to-air charge coolers. | 5204 cc, 89 x 69.7, CR 9.2, 770 PS/900 Nm; firing order 1-7-5-11-3-9-6-12-2-8-4-10 |
| turbo | Turbocharger (L/R) | engine | engine-bay | partly | One turbo per bank, fed by the exhaust manifolds. | +7% max boost on 770 |
| wcac | Water-to-air charge cooler (L/R) | engine | engine-bay | partly | Cools intake air after the turbos, on its own low-temperature circuit. | S6 + EPC "Water-Cooled Aftercooler Assembly" |
| airbox | Airbox (L/R) | engine | engine-bay | yes | Two air cleaners feeding the two banks. | EPC L/R airbox |
| engine-cover | Engine covers | engine | engine-bay | yes | Visible covers over the V12. | EPC group "Engine Cover" |
| cooling-pack | Radiators and fans | cooling | engine-bay | partly | Main high-temp radiator, auxiliary radiators L/R, low-temp radiator, A/C condenser, fan. | coolant 29.7 L; pressure cap 180 kPa |
| torque-tube | Torque tube with carbon propshaft | driveline | underbody | no | Cast aluminium tube joining engine to rear gearbox, carbon shaft inside at engine speed. | S6 |
| transaxle | ZF 8HP95 + LSD (rear) | transmission | underbody | no | Rear-mounted 8-speed automatic with mechanical LSD and coolant jacket. | ratios 5.000..0.640, FD 2.93 |
| fuel-tank | Fuel tank with 770 pump | fuel | underbody | no | 80 L tank with in-tank pump carrier (position ahead of the rear axle [EST]). | PY73-9351-AA pump; filler flap rear right |
| battery | 12 V battery | electrical | interior | no | Banner 92 Ah behind a trim panel in the right rear cabin. | PY73-10A668-BA clamp |
| instrument-panel | Instrument panel with cross-car beam | interior | interior | yes | Dashboard on a cross-car beam (separate LHD/RHD beams); hooded binnacle; central screen. | EPC "From 22MY" branch; Eizo screen |
| centre-stack | Centre stack | interior | interior | yes | Stack with start button, PRND buttons, touch HVAC and infotainment keys. | 9 items (S6 p.1.6) |
| floor-console | Floor console and armrest with buckle badge | interior | interior | yes | Console with control dial, touch pad, powered storage box and the 770 strap-and-buckle badge. | PY73-43548-AA buckle |
| seats-sports-plus | Sports Plus seats (fluted quilt) | interior | interior | yes | Standard 770 seat in semi-aniline leather and Alcantara with fluted quilt. | S1 |
| seats-performance | Lightweight performance seat (option) | interior | interior | yes | Carbon-backed lightweight seat option. | PY63 seat frames (EPC) |
| rear-seats | 2+2 rear seats | interior | interior | yes | Small rear seats; rear headroom 635. | couple distance 635 (S6) |
| steering-wheel | Sports steering wheel with paddles | interior | interior | yes | Faceted sports wheel; column-fixed carbon paddles on 770. | NY63/NY73-3600 (22MY); paddles KY63-7L237-CA |
| door-trim | Door trim panel (L/R) | interior | interior | yes | Leather/Alcantara door card with pocket, armrest, speaker grille, switch pack. | EPC group "Interior Door Trim" |
| sill-plaque-770 | Numbered sill plaque | interior | interior | yes | Plaque with AM wings, 770 logo and "x of 300". | PY73-80-10027 |
| headliner | Headliner, A-pillar and cantrail trims | interior | interior | yes | Alcantara or leather headlining with reading lamps. | 2 front + 1 rear reading lamp (S6) |
| audio | Audio system (ASK 10-ch or B&O 13-ch) | electrical | interior | partly | Speakers in dash, doors, footwells, rear quarters and a rear subwoofer. | 12 drivers (std; corrected from 11) / 13 drivers B&O with ALT tweeters (S6) |

======================================================================
## Reference images
======================================================================
| # | URL | Shows | View | Resolution | Measurement? |
|---|---|---|---|---|---|
| R1 | https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/scroll-design/desktop_new/dbs-ultimate-design.jpg | 770 Coupe, dark car | RIGHT side profile, long lens | 1920x1080 | YES: best official side elevation; scale with wheelbase 2805 |
| R2 | https://www.astonmartin.com/-/media/common/news/1f02ecce2a1246f6d8473bfab1b30b5a.jpg | 770 Coupe hero | front 3/4 left, low | 9000x6000 (use ?mw=1920 for a resized copy) | shapes; splitter, vents, grille detail at full res |
| R3 | https://www.astonmartin.com/-/media/common/news/6e44c07387b4eab35ad9edc897984c4e.jpg | teaser image (4 Jan 2023) | not inspected | 9504x6336 | unknown |
| R4 | https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/desktop/dbs-ultimate-hero.jpg | 770 Coupe | rear 3/4 left, high | 1920x1080 | shapes: tail lamps, diffuser, tailpipes, roof |
| R5 | https://www.astonmartin.com/-/media/dbs-770-ultimate-volante-new-model-page-design/final-images/overlays/exterior/ultimate-wheel.jpg | 21-inch wheel | side close-up | 980x1200 | wheel lattice counts and proportions (near face-on) |
| R6 | https://www.astonmartin.com/-/media/dbs-770-ultimate-volante-new-model-page-design/final-images/overlays/exterior/horseshoe-bonnet.jpg | bonnet vent leg, fender louvre | front 3/4 left close-up | 980x1200 | shapes |
| R7 | https://www.astonmartin.com/-/media/dbs-770-ultimate-volante-new-model-page-design/final-images/overlays/interior/carbon-fibre-seats.jpg ; .../interior/interior-jewellery.jpg ; .../interior/interior-environment.jpg | seats, armrest buckle + sill plaque, cabin | interior details | 980x1200 each | shapes, trim split, quilting (not inspected in detail) |
| R8 | https://www.astonmartin.com/-/media/dbs-770-ultimate-new-model-page-design/tiles/design/*.jpg and tiles/engineering-and-performance/*.jpg | wheels, horseshoe bonnet, seats, jewellery, engine, brakes | tiles | 740x1040 | shapes |
| R9 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-DBS-770-Bonnet-Vents.jpg | horseshoe vent assembly on phantom car | front 3/4 above | 1080x1080 | layout only |
| R10 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Front-Bumper.jpg ; Coupe-Rear-Bumper.jpg ; Coupe-Body-and-Side-Trim.jpg ; Coupe-Rear-Spoiler.jpg ; Coupe-Bonnet.jpg ; Coupe-Front-Wing.jpg ; Coupe-Front-End-Module.jpg ; Coupe-Grille-Opening-Panel.jpg | exploded/phantom EPC art of the body parts | 3/4 views | 1080x1080 | part splits, layout |
| R11 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Engine-Structure.jpg ; Engine-Exhaust-Manifold-and-Turbo.jpg ; Engine-Charge-Air-Cooler.jpg ; Engine-High-Temperature-System.jpg ; Transmission-Assembly.jpg ; Differential-Assembly.jpg ; Driveline.jpg ; Front-Suspension.jpg ; Rear-Suspension.jpg ; Front-Brake-1.jpg ; Rear-Brake.jpg ; Fuel-Tank-Assembly.jpg ; DB11-V12-Exhaust-Pipe-and-Shield-Parts.jpg | mechanical assemblies (EPC art; the engine/driveline art is shared with DB11 V12) | 3/4 views | 1080x1080 | layout of the mechanicals for X-ray/exploded views |
| R12 | https://www.astonstore.co.uk/wp-content/uploads/2024/06/Coupe-Instrument-Panel-Assembly-up-to-22MY.jpg ; Coupe-Floor-Console-up-to-22MY.jpg ; Coupe-Sports-Seating.jpg ; Coupe-Interior-Door-Trim.jpg ; Coupe-Headliner-1.jpg ; DBS-Superleggera-Steering-Wheel.jpg ; DBS-Superleggera-Centre-Stack-Switches.jpg | interior assemblies | 3/4 views | 1080x1080 | part splits |
| R13 | https://www.astonmartin.com/guides/LY73-19A321-AA.pdf PDF pages 250-251 | official dimensioned drawing (front/side/top) | orthographic | raster in PDF | YES: the only official dimension drawing (DBS SL) |
| R14 | same PDF, pages 13-20, 88-105 (controls figures), 214 (jacking points), 218 (engine-bay service points), 231-238 (fuse-box locations) | numbered control and engine-bay figures | various | raster in PDF | positions of controls (relative) |
| R15 | http://web.archive.org/web/<ts>im_/https://media.astonmartin.com/wp-content/uploads/2023/01/<hash>-1500x1000.jpg (27 files, table §4.2) | 770 launch gallery | not inspected | 1500 px wide | unknown; inspect before use |

======================================================================
## Gaps and estimates
======================================================================
1. No 770-specific dimensions, kerb weight or technical drawing exist in any public official source.
   Dimensions are the DBS SL figures (S5) carried over; kerb weight is in conflict (S4 tile 1945 kg vs DBS
   SL Coupe 1845 kg, S6); 1845 kg + a few kg chosen [EST M]. (Fact-check: evo's 770 Ultimate review also
   gives 1,845 kg for the Coupe [REV], supporting this choice.)
2. The DBS SL dimension drawing (owner's guide pp.12.42-12.43) is a raster image; its numbers were not
   transcribed (could not be read from the text layer). Open the PDF to read them.
3. No owner's guide for 21MY-23MY DBS / 770 is published; controls/capacities are 20MY DBS SL. The 2022+
   cars changed the centre console, instrument panel and steering branches (EPC), so infotainment/console
   details may differ slightly from the 20MY guide [EST].
4. The 27-image launch gallery (archived, 1500 px) and the 4 Jan teaser image were not inspected visually;
   their content (views) is unknown. Originals (>1500 px) are gone from the media site.
5. No official Volante 770 press release text was found (not on astonmartin.com news nor archived on the
   media site); Volante facts here come from the archived Volante model-page tiles (S4v) only.
6. The configurator no longer offers any DBS; there is no archived 3D content to use.
7. EPC: OEM Parts Manual is dealer-only. The public Aston Store catalogue has empty "number on diagram"
   fields and shifted group tables in Exterior Trim; group placements there are unreliable [REV M].
   The location of the 770 "solid mounted" column in the EPC is a guess (MY63-3C662 shafts) [EST L].
8. Positions given in §9.1 for 770 parts are estimates from the press photos and §3 [EST M]; the
   exterior topic should replace them with measured outlines (R1 side profile is the recommended base).
9. The web-search budget for this run was exhausted part-way, so no further searches were made for: a
   770 brochure PDF, official YouTube video IDs, rescue cards, homologation/type-approval documents,
   and third-party mirrors of the 27 gallery images. These can be looked for in a follow-up.
10. Wheel lattice counts (about 10 inner + 20 outer windows, 5 petals) were read from one official close-up
    at an angle [MEAS M]; confirm on a face-on image.

======================================================================
## Verification (2026-10-25)
======================================================================
Independent fact-check. Live pages, PDFs and archived pages were read again directly (curl to stdout);
the web-search budget was already used up, so independent secondary checks were limited to known URLs
(Wikipedia, evo).

| Claim | Verdict | Evidence URL |
|---|---|---|
| Run 499 = 300 Coupes + 199 Volantes, all sold; production Q1 2023, deliveries Q3 2023 | confirmed | S1 re-read; independent: https://www.evo.co.uk/aston-martin/dbs/770-ultimate (300 + 199, all sold); https://en.wikipedia.org/wiki/Aston_Martin_DBS_Superleggera |
| 770 PS @ 6500, 900 Nm 1800-5000, 211 mph, +7% boost | confirmed | https://www.astonmartin.com/en/our-world/news/2023/1/18/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martin-s-super-gt-flagship ; teaser S2 "770PS" |
| CCB discs 410 x 38 / 360 x 32, same as DBS | confirmed | S1; diameters also in S5 and S6 p.12.16 (thickness only in S1) |
| Front lateral stiffness +25%, torsional +3%, solid-mounted column | confirmed | S1 (evo independently: +25% front lateral stiffness) |
| Tyres P Zero 265/35 R21 / 305/30 R21 | confirmed | S1; S6 p.12.17; evo |
| 0-62 mph 3.4 s Coupe / 3.6 s Volante (model-page JSON) | confirmed (note added: identical to DBS SL figures) | http://web.archive.org/web/20231004094744/https://www.astonmartin.com/en/models/dbs-770-ultimate ; http://web.archive.org/web/20240619145044/https://www.astonmartin.com/en/models/dbs-770-ultimate-volante ; S6 p.12.41 |
| 770 tile "1945kg" = DBS SL Volante kerb; DBS SL Coupe 1845 kg | confirmed (tile text and guide values exact; 1845 kg for the 770 Coupe supported by evo) | http://web.archive.org/web/20240226185124/https://www.astonmartin.com/en/models/dbs-770-ultimate/models-overlay-page---engineering-tile-5?m=1 ; https://www.astonmartin.com/guides/LY73-19A321-AA.pdf ; https://www.evo.co.uk/aston-martin/dbs/770-ultimate |
| DBS SL 4712 / 2146 / 1968 / 1942 / 1280 / 2805 mm | confirmed | S5 spec table re-read (Wikipedia's 4715 / 2145 are not official) |
| Overhangs 915/995, tracks 1665/1645, clearance 120/90, approach 9.5, departure 13 | confirmed | S5 |
| Dry weight 1693 kg ("72kg lighter than the DB11"), 51:49 | confirmed | S5 |
| V12 5204 cc, 89 x 69.7, CR 9.2:1, firing order, idle 650, max 7200 | confirmed, with a conflict added (S5 says CR 9.3:1) | S6 p.12.39-12.41; S5 "Compression ratio 9.3:1" |
| ZF 8HP95 ratios, R 3.478, FD 2.93; torque tube + carbon propshaft | confirmed | S6 p.12.40; S5 (FD 2.93:1, "Alloy torque tube with Carbon Fibre propeller shaft") |
| Wheels 9.5J / 11.5J x 21; 2.6 / 2.8 bar; bolts 70 then 150 Nm | confirmed | S6 p.12.17-12.18; S5 (rim widths) |
| Capacities 80/75, 10.8, 29.7, 9.6, 1.1, 3.5 L | confirmed | S6 p.12.13 |
| Owner's-guide API: only 19MY + 20MY, 40 PDFs, no 770 | confirmed (22 KY73 + 18 LY73; other model keys for 770 return nothing; PY73/NY73 guide URLs 404) | https://www.astonmartin.com/api/v1/owner-guides/search?model=DBSSuperleggera&limit=200 |
| Workshop / Electrical (3D) / Parts manuals dealer-only in Technical Hub | confirmed, wording narrowed (portal stated explicitly only for Electrical Information, 3D MSP Manual, maintenance sheet) | https://static.nhtsa.gov/odi/tsbs/2019/MC-10164707-9999.pdf |
| Archived media release: 27-image gallery (picids 83762-83847) + PDF; live URL dead | confirmed (28 picids incl. PDF 83822; video pid 83754); live URL now times out | http://web.archive.org/web/20230118132822/https://media.astonmartin.com/unleashing-dbs-770-ultimate-a-ferocious-farewell-to-aston-martins-super-gt-flagship/ |
| Hero 9000x6000; teaser 9504x6336 | confirmed (also S3 image 2500x1667, model-page 1920x1080, tiles 740x1040, overlays 980x1200, EPC 1080x1080 all measured) | https://www.astonmartin.com/-/media/common/news/1f02ecce2a1246f6d8473bfab1b30b5a.jpg ; https://www.astonmartin.com/-/media/common/news/6e44c07387b4eab35ad9edc897984c4e.jpg |
| Configurator: gorilla streaming host; only DBX, Vantage, Vanquish, DB12, Valhalla | confirmed (meta description; host found in a lazy-loaded chunk; no DBS string in the bundles) | https://configurator.astonmartin.com/ |
| Volante roof 8 layers, 260 mm, 14 s / 16 s | confirmed as quoted; flagged as DBS SL Volante carry-over, not 770-specific | http://web.archive.org/web/20231208193905/https://www.astonmartin.com/en-gb/models/dbs-770-ultimate-volante/models-overlay-page---exterior-tile-1?m=1 |
| Aston Store: 277 pages, 3489 rows, 2559 part numbers, 177 diagrams | unverifiable as exact totals (method-dependent; re-crawl gave 221 table pages, 2844 rows, 2226 numbers; 15 systems confirmed) | https://www.astonstore.co.uk/product-category/complete-catalogue-new/aston-martin-dbs-superleggea-parts/ |
| 770 PY73 part numbers (bonnet PY73-16612-AB, vent PY73-16A758-AA, splitter PY73-17626-AA, diffuser PY73-33612-AA, sills PY73-23934/23935, pump PY73-9351-AA) | confirmed (names "DBS Superleggera 770 Ultimate ..." and L/R assignments checked) | https://www.astonstore.co.uk/product-category/complete-catalogue-new/aston-martin-dbs-superleggea-parts/dbs-superleggera-body-system-coupe-parts/ |
| Audio: 10-ch 640 W standard, B&O 13-ch 1000 W, 200 mm rear subwoofer | confirmed; driver count corrected 11 -> 12 (standard) | S6 p.8.3 |
| Car No. 1: Ultramarine Black, Trophy Silver, Q Cote d'Azure Blue, 750,000 CHF, Gstaad | confirmed | https://www.astonmartin.com/en/our-world/news/2023/2/20/aston-martin-dbs-770-ultimate-raises-750-000-swiss-francs-at-charity-auction |
| Turning circle 12.4 (S5) vs 12.3 m (S6); 2.4 vs 2.27 turns; guide kept | confirmed (both values exist as stated) | S5; S6 p.12.15 |
| DBS SL "body pack optional" (§2) | corrected: 2x2 gloss carbon exterior body pack is STANDARD on DBS SL; mirror caps / side louvre / roof carbon are options | S5 Standard Specification |
| Volante "shown Apr 2023" (§1, §4.1) | unverifiable (search budget exhausted); note added that the Volante was announced on 18 Jan 2023 | S1 |
| MHP/autovista configurator launch reference | autovista link dead (redirect to jdpower.com 403) | https://autovista24.autovistagroup.com/news/aston-martin-launches-online-retail-configurator/ |
| Arithmetic (frame positions, tyre diameters 718.9/716.4, rim widths, approach/departure heights 153/230, 8th-gear 468 km/h) | confirmed (recomputed) | - |

Links spot-checked (HTTP 200 unless noted): S1, S2, S3, S5, S6 (37.5 MB), S6a, S7, S10 (+ /dbs, /dbs-dbs-volante),
S11, S9 and its body-coupe page, configurator, LY73-19A321-HA (32.6 MB), LY73-19A322-AA, KY73-19A321-AA (27.1 MB),
MHP PDF, Jalopnik (redirects to www.jalopnik.com), calemonlaw TSB index (all 5 bulletin numbers present),
accessories page, astonparts.com, YouTube channel, R1, R2, R3, R4, R5, R6, R7 (interior-jewellery), R8
(wheels_new, carbon-fibre-seats_new), R9, R10 (Coupe-Front-Bumper), R11 (Engine-Structure), Volante
engine-01 overlay, Coupe brakes overlay, one archived 1500x1000 gallery file. Dead or changed: media.astonmartin.com
live release URL (timeout), autovista24 link (redirect to 403), astonmartin.com/en/models/dbs-770-ultimate (redirects
to /en/models/vanquish, as the report says), eurospares (307 bot challenge, consistent with "JS; cookie wall").

Summary: The report holds up well. Every headline 770 figure (499 = 300 + 199, 770 PS / 900 Nm, 211 mph,
+7% boost, CCB 410x38 / 360x32, +25% / +3% stiffness, solid-mounted column, 265/35 + 305/30 R21 tyres,
3.4 / 3.6 s) was re-read in the primary Aston Martin documents, and the DBS SL dimensions, masses, capacities,
gear ratios and engine data were re-read in the 2018 release and the 20MY owner's guide; the arithmetic is
correct. Corrections made: the standard-audio driver count (12, not 11), the DBS SL carbon body pack (standard,
not optional), and a compression-ratio conflict that the report missed (9.2:1 in the guide vs 9.3:1 in the 2018
release). Notes added: the 770's claimed 0-62 and top speed are unchanged from the DBS SL; the Volante roof
figures are DBS SL carry-over; the Volante was announced on 18 Jan 2023 (the separate April date is
unverified); the 1945 kg tile quote is accurate but evo independently gives 1845 kg for the Coupe, which
supports the report's choice. The Aston Store catalogue totals could not be reproduced exactly (they depend
on the parsing method), though every PY73 770 part number checked out. One cited link (autovista24) is dead
and the live media-site URL no longer responds.
