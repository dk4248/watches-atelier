ASTON MARTIN DBS 770 ULTIMATE (COUPE): EXISTING 3D MODELS, BLUEPRINTS, CUTAWAYS, SCALE MODELS, WEB REPLICAS
"Is it already made?" - what exists that could speed up a procedural Three.js build, and what the licences allow

STATUS: complete for this run (2026-10-25). Web-search budget was exhausted mid-run and media.astonmartin.com was unreachable; see Gaps.

Conventions: mm, kg, degrees. Vehicle frame (OEM body grid): origin on the ground below the FRONT axle
centreline on the car's centre plane; +X rearward, +Y to the driver's right, +Z up.
Tags: [OFF] Aston Martin source, [REV] review/auction/forum/marketplace listing, [MEAS] measured or derived
(arithmetic shown), [EST] estimate. Confidence H/M/L. Every [OFF]/[REV] fact carries its URL.
"Checked" dates are 2026-10-25 unless stated. Polygon counts are as the listing states them
(Sketchfab "faces" = triangles after triangulation; marketplace "polygons" usually = quads).

Licence verdict codes used in the tables (for THIS project: a free, open-source, publicly hosted
GitHub Pages app that ships everything inside one HTML file, so any embedded mesh can be extracted):
- REF   = may be looked at as a modelling reference only (nothing copied into the repo).
- EMBED = may be embedded in the shipped HTML (the licence allows redistribution inside a product
          even when the raw data can be extracted).
- RAW   = the raw data itself may be redistributed (e.g. committed to the repo).
- NO    = must not be used at all in the project (e.g. ripped game asset, editorial-only).



======================================================================
SOURCES (primary first; all checked 2026-10-25 unless stated)
======================================================================
Licence texts (primary for the legal verdicts)
- Sketchfab licence agreement (Standard + Editorial; CC licences are the CC 4.0 texts):
  https://sketchfab.com/licenses (read via web.archive.org snapshot 20261017165557, the live page is JS-only)
  [verification 2026-10-25: the live page renders in a real browser; clauses 2.2(b), 2.2(h), 2.3, 2.4 re-read there and match]
- TurboSquid 3D Model License summary + WebGL clause: https://blog.turbosquid.com/turbosquid-3d-model-license/
- CGTrader Terms (Royalty Free, "Incorporated Product", Editorial): https://www.cgtrader.com/pages/terms-and-conditions
- Hum3D Product License Agreement: https://hum3d.com/license/ (archived copy https://web.archive.org/web/2021/https://hum3d.com/license/)
  [verification: hum3d.com/license/ now redirects to https://3dmodels.org/license/ (Cloudflare bot check); same clauses, now
  issued by "3DModels Team", read from https://web.archive.org/web/20261008205646/https://3dmodels.org/license/]
- 3DExport licence text shown on each item page (e.g. https://3dexport.com/3d-model-aston-martin-dbs-superleggera-2019-604336)
- 3D CAD Browser licence line on each item (e.g. https://www.3dcadbrowser.com/3d-model/aston-martin-dbs-superleggera-2019-219698)
- the-blueprints.com Royalty-free licence + Terms: https://www.the-blueprints.com/information/royaltyfreelicense/ ,
  https://www.the-blueprints.com/information/termsofuse/
Asset listings (each also cited in its table row)
- Sketchfab public API: https://api.sketchfab.com/v3/search?type=models&q=... and https://api.sketchfab.com/v3/models/<uid>
- TurboSquid search: https://www.turbosquid.com/Search/3D-Models/aston-martin-dbs (35 results), .../aston-martin-dbs-superleggera (8),
  .../aston-martin-770 (0)
- CGTrader search: https://www.cgtrader.com/search?keywords=aston%20martin%20dbs%20superleggera , ...?keywords=dbs%20770%20ultimate
- Hum3D / 3dmodels.org (Hum3D moved to 3dmodels.org; Cloudflare blocks robots, read via archived pages)
- SQUIR: https://squir.com/catalogsearch/result/?q=aston+martin+dbs
- RenderHub: https://www.renderhub.com/squir/aston-martin-dbs-superleggera-2019 , https://www.renderhub.com/bug-irl/aston-martin-dbs-superleggera-2019
- 3DExport: https://3dexport.com/search?search_keywords=superleggera
- 3D CAD Browser: https://www.3dcadbrowser.com/3d-model/aston-martin-dbs-superleggera-2019-219698
- Free3D: https://free3d.com/3d-models/superleggera (0 found)
- Superhive (ex-Blender Market): https://superhivemarket.com/products/aston-martin-dbs-superleggera-body-stl
- the-blueprints.com: https://www.the-blueprints.com/vectordrawings/show/17306/aston_martin_dbs_superleggera/
- drawingdatabase.com: https://drawingdatabase.com/aston-martin-dbs-superleggera-volante/
- getoutlines.com: https://getoutlines.com/search?q=aston+martin+dbs , https://getoutlines.com/requests/19693/2020-aston-martin-dbs-drawings
- automobiledimension.com: https://www.automobiledimension.com/model/aston-martin/dbs
- Vertex Warehouse (source named by the only Sketchfab "DBS 770 Ultimate"): https://www.vertex-warehouse.com/about
- Wikimedia Commons API (photo licences): https://commons.wikimedia.org/w/api.php ; Wikidata Q55442085:
  https://www.wikidata.org/wiki/Q55442085 ; EPA: https://www.fueleconomy.gov/ws/rest/vehicle/45424 ;
  GitHub repository search API: https://api.github.com/search/repositories
- 770 vs Superleggera differences: https://www.carscoops.com/2023/01/aston-martin-dbs-770-ultimate-debuts-with-an-760-hp-v12-and-gorgeous-21-inch-wheels/
- GTA V mods (provenance of game models): https://www.gta5-mods.com/search/dbs%20770 , https://www.gta5-mods.com/search/dbs%20superleggera
- Game wikis (MediaWiki API): https://forza.fandom.com/wiki/Aston_Martin_DBS_Superleggera ,
  https://asphalt.fandom.com/wiki/Aston_Martin_DBS_770_Ultimate , https://thecrew.fandom.com/wiki/The_Crew_Motorfest/Vehicles ,
  https://drivingempire.fandom.com/wiki/Aston_Martin_DBS_Superleggera_(2021) , https://rocket-league.fandom.com/wiki/007%E2%80%99s_Aston_Martin_DBS

======================================================================
0. SHORT ANSWER
======================================================================
- A legally embeddable, accurate 3D model of the DBS 770 Ultimate does NOT exist. [H]
  * Sketchfab has exactly ONE model titled "DBS 770 Ultimate" (MattDoesBlender, CC BY-NC-SA, 395,604 tris, no textures,
    broken in the viewer). Its description points to Vertex Warehouse, a site that says it exists to share "ripped
    models" for free, so it is almost certainly extracted from a game (the only games known to include the 770 Ultimate are
    Asphalt 8, Asphalt Legends and CSR Racing 2 - an absence-of-evidence finding from wiki searches, [M]). The CC licence on
    it is therefore not a valid grant. Verdict NO. (The rip inference is [M]: the description links only to the Vertex
    Warehouse home page, not to a named game source.)
  * No paid marketplace (TurboSquid, CGTrader, Hum3D/3dmodels.org, SQUIR, RenderHub, 3DExport, 3D CAD Browser, Free3D,
    Superhive) lists a DBS 770 Ultimate; TurboSquid "aston martin 770" = 0 results. [H]
- For the DBS SUPERLEGGERA (same body shell, glass, doors, roof, cabin; the 770 changes the bonnet (horseshoe vent + gills),
  front splitter, rear diffuser, wheels, carbon accents, seats and interior trim) there are ~25 commercial models, all either
  EDITORIAL-only (SQUIR, BlackSpring, HKV on TurboSquid, SQUIR on CGTrader/Sketchfab) or Royalty-Free with an
  anti-extraction clause (Hum3D, CGTrader, 3DExport, 3D CAD Browser). None may be embedded in a single-file open-source
  web page, because a three.js page necessarily ships the mesh in an extractable, open form. Verdict REF at best
  (only by buying it or by looking at the free preview renders/turntables). [H]
- The free CC-BY "DBS Superleggera" models on Sketchfab are of doubtful provenance (one says "Model from Roblox"; the
  same 207 k-triangle mesh appears under three uploaders; a 1.56 M-triangle CC-BY upload has almost the same count as
  SQUIR's paid model). Do not embed them. Verdict NO (use the turntables only to eyeball shapes). [M]
- Orthographic drawings exist for the Superleggera (the-blueprints.com, 4 views, vector, 1:25, US$25) and a free
  4-view GIF of the Superleggera VOLANTE (drawingdatabase.com, 2160x1520). None for the 770 Ultimate. [H]
- Engine (AE31 5.2 V12): no 3D model, no official cutaway found in any library; must be built procedurally from
  photographs and dimensions (other reports). [M]
- Physical scale models (Welly 1:24, Siku, Tarmac Works / Mini GT 1:64, PCX87 1:87 of the Superleggera; an AUTOart
  1:18 DBS 770 Ultimate is an unverified lead) and the game cars are useful only as photo/visual references.
- The best legally clean references are free-licensed photographs of real 770 Ultimates on Wikimedia Commons (14 files,
  CC0 / CC BY / CC BY-SA, up to 13506 x 10128 px) plus CC0 dimension data on Wikidata. [H]
- Conclusion: everything that ships must be built procedurally in code; existing assets serve as visual reference
  and as a cross-check of proportions.

======================================================================
1. SKETCHFAB (public API, queried 2026-10-25)
======================================================================
Queries run (https://api.sketchfab.com/v3/search?type=models&q=<q>&count=24): "dbs 770", "aston martin dbs 770",
"dbs 770 ultimate", "dbs superleggera", "aston martin dbs superleggera", "superleggera", "dbs volante",
"aston martin dbs", "aston martin engine", "aston martin v12", "v12 twin turbo engine", "AE31", "aston martin
interior", "zf 8hp", "carbon ceramic brake", "pirelli p zero". Model details from https://api.sketchfab.com/v3/models/<uid>.
"F" = triangles (Sketchfab faceCount); "dl" = downloadable. Every row is [REV] (listing data) H for the numbers.

1.1 Models of the target and its parent
| # | Title (as listed) | Author | F (tris) | Mat/Tex | Licence (as claimed) | dl | Published | URL | Notes / provenance | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|
| S1 | Aston Martin Dbs 770 Ultimate | MattDoesBlender | 395,604 | 30 / 0 | CC BY-NC-SA | yes | 2025-06-26 | https://sketchfab.com/3d-models/aston-martin-dbs-770-ultimate-abb521b1422d45de875fb0a53f2a6a78 | Only "770" model anywhere. Description: "https://www.vertex-warehouse.com / idk why its broken on the viewer but i promise it works fine in blender". Thumbnail shows a broken top-down render. Vertex Warehouse "About": built by someone "who hated how other websites are putting ripped models behind a paywall" (https://www.vertex-warehouse.com/about) -> a ripped game asset (only Asphalt 8, Asphalt Legends and CSR Racing 2 have the 770). No textures (0). 146 views. | NO |
| S2 | Aston Martin DBS Superleggera 2019 | sohyalebret ("kevin") | 233,212 | 52 / 7 | CC BY | yes | 2024-02-19 | https://sketchfab.com/3d-models/aston-martin-dbs-superleggera-2019-c7fb95e6b7ce40df8e3c4a55b7ecf9d9 | Tags v12engine. Same uploader posts many licensed supercars (Valkyrie, V12 Vantage 2022 991 k, F12, Utopia) with CC BY; no making-of; provenance unverified (likely game-derived). Thumbnail: red/gold paint, dark grille, good silhouette. | NO (REF for shape only) |
| S3 | 2023 Aston Martin DBS Superleggera | supercarmodels ("DisneyCars") | 207,151 | 22 / 13 | CC BY | yes | 2024-06-20 | https://sketchfab.com/3d-models/2023-aston-martin-dbs-superleggera-9bdcb26a120d415c9c35b741c4ea067f | Identical tri/vert count (207,151 / 131,705) to S5; near-identical to S4. Same uploader re-posts the 296,071-tri DB11 AMR mesh that also appears under 5 other accounts. Re-upload. | NO |
| S4 | 2020 Aston Martin DBS Superleggera | adrianaflak09 ("Galaxy Car Showroom") | 207,081 | 50 / 14 | CC BY | yes | 2025-12-22 | https://sketchfab.com/3d-models/2020-aston-martin-dbs-superleggera-d31135be9e094caeb7894646d77c635e | Description ends "Model from Roblox" (i.e. extracted from a Roblox game, probably Driving Empire, which lists "Aston Martin DBS Superleggera (2021)"). | NO |
| S5 | DBS_Superleggera_AstonMatin-red | atinjain2202 | 207,151 | 22 / 11 | none (all rights) | no | 2024-03-03 | https://sketchfab.com/3d-models/dbs-superleggera-astonmatin-red-8d5557314afd416b8aa823fe7f50e13c | Same mesh as S3. | NO |
| S6 | Aston Martin DBS Superleggera 2018-2024 | szymonpasterczyk ("Merc_TV") | 1,558,483 | 63 / 11 | CC BY | yes | 2025-06-18 | https://sketchfab.com/3d-models/aston-martin-dbs-superleggera-2018-2024-9fe3b6001bbb4b7eaf4b9e2ea530b35e | No description, no thumbnail. Count within 0.7 % of SQUIR's paid model (S7, 1,568,733) and of the 3D CAD Browser "Mark Johnson" upload (1,554,920 polys). Very likely a re-upload of a paid commercial model under a false CC licence. | NO |
| S7 | Aston Martin DBS Superleggera 2019 | SQUIR3D (official SQUIR account) | 1,568,733 | 21 / 9 | Editorial | no | 2020-05-04 | https://sketchfab.com/3d-models/aston-martin-dbs-superleggera-2019-5b9d354879bb4887ac6b10deca16ea5a | Preview of the paid SQUIR model (section 2). The free 3D viewer is the best free turntable of a high-quality DBS body. Interior present per the listings (detail level not inspected); no engine. | REF (view in browser only) |
| S8 | Aston Martin DBS Superleggera Volante 2020 | SQUIR3D | 1,889,625 | 24 / 11 | Editorial | no | 2020-11-23 | https://sketchfab.com/3d-models/aston-martin-dbs-superleggera-volante-2020-068480fe1a4d4805b98627c4b9b9fe6a | Tagged "interior". Volante. 5,155 views. | REF |
| S9 | Aston Martin DBS Super Leggera | ahmetfrk.0571 | 339,907 | 48 / 20 | none | no | 2023-05-31 | https://sketchfab.com/3d-models/aston-martin-dbs-super-leggera-4e67899b00fd46a5a95c30c8939a1111 | Unity "game asset" seller; not downloadable. | REF (view only) |
| S10 | Aston Martin Superleggera (W.I.P.) | mu.ayhan | 674,014 | 4 / 0 | none | no | 2022-05-21 | https://sketchfab.com/3d-models/aston-martin-superleggera-wip-33e53a0e601b43d981c9bcc594ebb7a1 | Genuine hobby model ("30 hours ... 11 days", Maya), tagged volante; unfinished. | REF (view only) |
| S11 | aston martin dbs | idan.kuzi | 2,000,716 | 27 / 0 | CC BY | yes | 2023-10-27 | https://sketchfab.com/3d-models/aston-martin-dbs-e3c2dfd5345e422a99861db37a5765b1 | Generic marketing-style description (claims engine + interior); variant (2008 DBS vs 2018 Superleggera) not stated; untextured. Provenance unverified. | NO |
| S12 | Aston Martin DBS Convertible | niev | 620,662 | 18 / 0 | CC BY | yes | 2025-10-28 | https://sketchfab.com/3d-models/aston-martin-dbs-convertible-75581e98181f446a97fe5f39085dca56 | No description; generation not stated. | NO |
| S13 | Aston Martin DBS Volante AFN | mixmamo.studio | 324,018 | 67 / 17 | CC BY | yes | 2025-11-15 | https://sketchfab.com/3d-models/aston-martin-dbs-volante-afn-a39225161fdf4c4d8f7ac0a4e2594c78 | Studio "AFN" collection; claims modular exterior/interior/mechanical; generation not stated in title (DBS Volante = 2009-12 car or Superleggera Volante). Unverified provenance. | NO |
Not the target (other generations, listed so builders do not confuse them): 2009 DBS (adrianaflak09 43,126; supercarmodels
38,807; outpiston 145,110 CC BY-NC-SA), DBS (Non-Superleggera) (Car2022 43,275; FreshCanidae1571 43,275), DBS Volante
(Car2022 65,016 - "Production 2010"), 2006 DBS (amirbuilds2000, Free Standard), DBS GT Zagato 2020 (ddiaz-design,
heynic/vecarz, ahmetfrk.0571, zizian), 1969 DBS LEGO car (Ilfest), Aston Martin DBS (AlexanderChen394, 2017, 185,744).

1.2 Sister cars on Sketchfab that share hardware with the 770 (same AE31 V12 family / DB11 platform)
| Title | Author | F | Licence | URL | Note |
|---|---|---|---|---|---|
| 2017 Aston Martin DB11 [5.2L Twin-Turbo V12] | Haris3D | 296,094 | CC BY | https://sketchfab.com/3d-models/2017-aston-martin-db11-52l-twin-turbo-v12-936854ba7dde46f09a47d355d433808c | Author: "complete interior but without a fully complete engine" ("detailed above but not complete engine inside"). The SAME 296,071-296,094-tri mesh is re-posted by Car2022, MdMahib, nxhunlock, supercarmodels (as "DB11 AMR") and Outlaw_Games (CC BY-NC): Sketchfab CC tags on car models cannot be trusted. DB11 interior/engine differ from the DBS. NO for embedding. |
| V12 Twin Turbo Engine | KeonCox | 223,198 | none, not downloadable | https://sketchfab.com/3d-models/v12-twin-turbo-engine-ced6f054c22d466ebcdbef0123820977 | Unidentified generic V12; not an AE31. Irrelevant. |
No Sketchfab model of the AE31 engine, the ZF 8HP95 gearbox or the DBS carbon-ceramic brakes exists (searches above). [H]

1.3 What the Sketchfab licences allow for THIS project (licence text quoted from https://sketchfab.com/licenses)
- CC BY 4.0: copy, redistribute, adapt for any purpose incl. commercial, with attribution. Would allow EMBED and RAW -
  IF the uploader really owned the copyright. For the rows above this condition is not met or not verifiable
  (game rips, re-uploads), and a CC licence granted by a non-owner is void. Note also CC licences do not grant
  trademark or design rights; the Aston Martin wings badge / name are trademarks.
- CC BY-NC / BY-NC-SA: non-commercial only; NC-SA forces derivatives under the same licence, which conflicts with a
  permissive (MIT-style) project licence. A free GitHub Pages site is non-commercial, but mixing an NC-SA mesh into
  the single HTML would make the whole bundle NC-SA. Avoid.
- Standard (paid): clause 2.2(b) forbids making the asset available "in a way that allows third parties to use,
  download, extract or access the Licensed Material as a stand-alone file"; 2.2(h) forbids making it available "in a
  manner intended to allow or invite a third party to download, extract, redistribute". A mesh inlined into an
  open-source single HTML file is trivially extractable -> NO.
- Editorial: 2.3 forbids any "commercial, promotional ... use" and any use other than "a Licensee Work that comments on or
  criticizes ... the subject matter" (news, reviews, documentaries); 2.4 forbids altering it (only cropping/editing for
  technical quality is allowed). -> NO for a replica app.

======================================================================
2. PAID / COMMERCIAL 3D MARKETPLACES
======================================================================
No marketplace lists a DBS 770 Ultimate (TurboSquid "aston martin 770": "Explore 0 ... models"; CGTrader
"dbs 770 ultimate": only Superleggera hits; Hum3D/3dmodels.org: no 770 URL in the Wayback CDX index of
hum3d.com/3d-models/aston-martin-dbs* or 3dmodels.org/3d-models/aston-martin-dbs*; SQUIR search "dbs 770" returns only
DBS 2009/2010, DBS GT Zagato 2020, DBS Superleggera 2019 and Volante 2020; 3DExport "dbs 770": 0; Free3D
"superleggera": "0 FOUND"). All rows below are DBS SUPERLEGGERA (2018-2023) or Superleggera Volante. [REV] listing data H.
Polygons are as listed by the seller (usually quads; triangles ~= 2x).

| # | Market | Title | Seller | Price | Polys / verts | Interior | Engine | Licence | Date | URL | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|
| M1 | TurboSquid | Aston Martin DBS Superleggera 2019 | BlackSpring | US$119 | 765,000 / 817,000 | "mid-detailed"; gauges are texture only | no | Standard licence, "Editorial Uses Only" | 2019-01-02 | https://www.turbosquid.com/3d-models/3d-aston-martin-dbs-superleggera-model-1362487 | REF (buy) |
| M2 | TurboSquid | Aston Martin DBS Superleggera 2019 (Low Interior) | BlackSpring | US$89 | 666,000 / 712,000 | upper part only | no | Editorial | 2019 | https://www.turbosquid.com/3d-models/3d-model-aston-martin-dbs-superleggera-1362945 | REF |
| M3 | TurboSquid | Aston Martin DBS Superleggera 2019 | squir | US$129 | 700,000 / 700,000 | yes | no | Editorial | 2018-10-20 | https://www.turbosquid.com/3d-models/3d-aston-martin-dbs-1338514 | REF |
| M4 | TurboSquid | 2019 Aston Martin DBS Superleggera | HKV Studios | US$129 | 320,338 faces base cage (1,273,852 at subdiv 1; 5,095,408 at subdiv 2) | yes; doors open; "Real-world scale", units mm; 18 named objects; 20 textures 128-4096 px | no | Editorial | 2018-10-09 | https://www.turbosquid.com/3d-models/2019-aston-martin-dbs-3d-model-1335147 | REF - best-documented commercial mesh (mm units, separate doors) |
| M5 | TurboSquid | Aston Martin DBS Superleggera Wheel ("On Her Majesty's Secret Service edition") | Sheppy | US$49 | 137,700 / 82,000 | - | - (wheel + P Zero tyre + carbon-ceramic disc + caliper) | Editorial | 2020-12-24 | https://www.turbosquid.com/3d-models/aston-martin-dbs-3d-model-1668703 | REF (not the 770 wheel) |
| M6 | TurboSquid | Aston Martin DBS Superleggera Volante 2020 | (squir) | US$129 | - | - | - | Editorial | - | https://www.turbosquid.com/3d-models/3d-aston-martin-dbs-1600183 (item URL added in verification; also listed on https://www.turbosquid.com/Search/3D-Models/aston-martin-dbs) | REF |
| M7 | CGTrader | Aston Martin DBS Superleggera 2019 | squir | US$129 | 700,000 / 700,000; .max 97.1 MB V-Ray 3 | yes | no | Editorial License (no AI) | 2019-02-01, ID 1863272 | https://www.cgtrader.com/3d-models/car/car/aston-martin-dbs-superleggera-2019 | REF |
| M8 | CGTrader | Aston Martin DBS Superleggera Volante 2020 | squir | US$129 | - | yes | no | Editorial (no AI) | 2020-08-03, ID 2542529 | https://www.cgtrader.com/3d-models/car/sport-car/aston-martin-dbs-superleggera-volante-2020-b42679c1-fa0b-4f35-8f6c-c7837e30e4b1 | REF |
| M9 | CGTrader | Aston Martin DBS Superleggera 2019 | Bug-IRL3D | US$59 | 400,000 / 399,998; PBR, non-overlapping UVs | yes | no | Royalty Free (no AI) | 2026-01-01, ID 6721939 | https://www.cgtrader.com/3d-models/car/sport-car/aston-martin-dbs-superleggera-2019-935d2977-41e3-4ca5-8ecc-a2cbcdbbab9b | REF. Same seller/model as M23/M26, which list 210,000 polys (CGTrader count likely triangles) and are sold Editorial-only on RenderHub but Royalty Free here and on 3DExport: the licence label depends on the marketplace, none allows extractable embedding |
| M10 | CGTrader | Aston Martin Dbs superleggera | hossein3d | US$80 | 316,615 / 349,622 | ? | ? | Royalty Free (no AI) | 2021-10-13, ID 3323325 | https://www.cgtrader.com/3d-models/car/luxury-car/aston-martin-dbs-superleggera-972516f2-77e0-4450-bd57-9fee2dea80bc | REF; same counts as M11 |
| M11 | CGTrader | Aston martin dbs superleggera | CharlotteUA | US$3 | 316,615 / 349,622 (identical to M10) | ? | ? | Royalty Free (no AI) | 2024-10-24, ID 5596648 | https://www.cgtrader.com/3d-models/car/luxury-car/aston-martin-dbs-superleggera-54674ea8-e521-450d-840e-afd84115efbc | NO (re-sale of M10's mesh) |
| M12 | CGTrader | Aston Martin DBS Superleggera | AryanHellcat | US$20 | 2,514,555 / 1,292,205 (tris-like); Blender 4.2.1, 318 MB | ? | ? | Royalty Free (no AI) | 2024-11-02, ID 5196900 | https://www.cgtrader.com/3d-models/car/sport-car/aston-martin-dbs-superleggera-38b9d5c6-c802-4a5b-8150-bd140043f9fe | REF |
| M13 | CGTrader | Aston Martin DBS Superleggera VR/AR/low-poly | darbadar | US$5 | 311,711 / 336,684 | ? | ? | Royalty Free (no AI) | 2024-09-04, ID 5506961 | https://www.cgtrader.com/3d-models/car/sport-car/aston-martin-dbs-superleggera-b284a13c-3a83-4cf3-b4ea-834dafbc6387 | REF (provenance doubtful at that price) |
| M14 | CGTrader | Aston Martin DBS Superleggera VR/AR/low-poly | sinan-alzayde | US$15 | Blender 54.3 MB, PBR, "Verified" FBX checks | ? | ? | Royalty Free (no AI) | 2025-06-13 | https://www.cgtrader.com/3d-models/car/sport-car/aston-martin-dbs-superleggera-ec6bdf6c-33da-4140-979e-cae94b988b53 | REF |
| M15 | CGTrader | ASTON MARTIN DBS Superleggera (animated) | daniele-paintpassion | US$20 | Blender 35.6 MB | ? | ? | Royalty Free (no AI) | 2022-03-16, ID 3644987 | https://www.cgtrader.com/3d-models/car/luxury-car/aston-martin-dbs-superleggera-8be3acc8-2ffd-4448-9888-7e2ecf364894 | REF |
| M16 | Hum3D (now 3dmodels.org) | Aston Martin DBS Superleggera 2019 (page title "2021" in 2023) | Hum3D | US$95 (the 2023 snapshot shows both "$93" and "$95"; [M]) | 853,000 / 919,000 (smoothed) | basic (HQ interior is a US$1,500 custom add-on) | no (engine "top view" add-on US$300; blueprint add-on US$50) | Hum3D Royalty Free | code h3dA210147 | https://hum3d.com/3d-models/aston-martin-dbs-superleggera-2019/ (redirects to 3dmodels.org; read via https://web.archive.org/web/20230322094702/https://hum3d.com/3d-models/aston-martin-dbs-superleggera-2019/) | REF. Hum3D states it is "created maximally close to a real Aston Martin car and based on the dimensions from open sources" (i.e. not CAD). |
| M17 | Hum3D | Aston Martin DBS Superleggera Volante with HQ interior 2020 | Hum3D | US$195 | 1,532,000 / 1,597,000 | HQ | no | Hum3D Royalty Free | h3dA216714 | https://web.archive.org/web/20211128200713/https://hum3d.com/3d-models/aston-martin-dbs-superleggera-volante-with-hq-interior-2020/ | REF |
| M18 | Hum3D | Aston Martin DBS Superleggera Volante 2020 | Hum3D | - | - | basic | no | RF | - | https://3dmodels.org/3d-models/aston-martin-dbs-superleggera-volante-2020/ | REF |
| M19 | SQUIR (own shop) | Aston Martin DBS Superleggera 2019 | SQUIR | EUR129 | 700,000 / 700,000 | yes | no | (sold Editorial on other markets) | - | https://squir.com/aston-martin-dbs-superleggera-2019.html | REF |
| M20 | SQUIR | Aston Martin DBS Superleggera Volante 2020 | SQUIR | - | - | yes | no | - | - | https://squir.com/aston-martin-dbs-superleggera-volante-2020.html | REF |
| M21 | RenderHub | Aston Martin DBS Superleggera 2019 | SQUIR | US$119 | 798,851 / 857,624; 335.9 MB | yes | no | "Extended Use License (IP Restricted)" + "Editorial Use Only Restriction" | 2019-02-04 | https://www.renderhub.com/squir/aston-martin-dbs-superleggera-2019 | REF |
| M22 | RenderHub | Aston Martin DBS Superleggera Volante 2020 | SQUIR | US$129 | 960,753 / 1,029,039; 452 MB | yes | no | Extended (IP Restricted), Editorial only | 2020-09-04 | https://www.renderhub.com/squir/aston-martin-dbs-superleggera-volante-2020 | REF |
| M23 | RenderHub | Aston Martin DBS Superleggera 2019 | BUG-IRL | US$59 | 210,000 / 210,000; game ready, PBR, 203 MB | yes ("correct size (real scale dimensions)") | no | Extended (IP Restricted), Editorial only | 2025-10-25 | https://www.renderhub.com/bug-irl/aston-martin-dbs-superleggera-2019 | REF |
| M24 | 3DExport | Aston Martin DBS Superleggera 2019 | squir | - | 700,000 / 700,000 | yes | no | 3DExport Royalty Free | 2019-01-19, item 225251 | https://3dexport.com/3d-model-aston-martin-dbs-superleggera-2019-225251 | REF |
| M25 | 3DExport | Aston Martin DBS Superleggera Volante 2020 | squir | - | 800,000 / 800,000 | yes | no | RF | 2020-08-19, item 307554 | https://3dexport.com/3d-model-aston-martin-dbs-superleggera-volante-2020-307554 | REF |
| M26 | 3DExport | Aston Martin DBS Superleggera 2019 | BugIRL | - | 210,000 / 210,000; Corona | yes, "correct size (real scale dimensions)" | no | RF | 2025-10-10, item 604336 | https://3dexport.com/3d-model-aston-martin-dbs-superleggera-2019-604336 | REF |
| M27 | 3DExport | 3D-print bodies (2019 DBS Superleggera; "printable car in separate parts"; 1/32 slot-car body; display STL; body STL; "massive form" resin master) | various hobbyists | - | - | no | no | RF | items 386686 (2022), 430180 (2023), 594999 (2025), 657662 (2026), 654236 (2026), 295327 (2020) | https://3dexport.com/3d-model-2019-aston-martin-dbs-superleggera-386686 etc. | REF (body shell only) |
| M28 | 3D CAD Browser | Aston Martin DBS Superleggera 2019 | "Mark Johnson" (Nov 2024) | paid account | 1,554,920 / 897,235; 211 objects, 20 mats, 7 tex, UV | yes | no | "Royalty-Free ... Redistribution of source files is not allowed" | 2024-11 | https://www.3dcadbrowser.com/3d-model/aston-martin-dbs-superleggera-2019-219698 | REF; count close to SQUIR -> provenance doubtful |
| M29 | 3D CAD Browser | Aston Martin DBS Superleggera 2019 | Hunter Endicott | free w/ uploads | 271,579 / 160,067; 33 objects, 1 material, no UV | ? | no | RF, no redistribution | 2018-12 | https://3dcadbrowser.com/3d-model/aston-martin-dbs-superleggera-2019 | REF |
| M30 | 3D CAD Browser | Aston Martion [sic] DBS Superleggera 2019 | Torrada Vasc | - | 239,980 / 144,148; 33 objects, 34 mats | ? | no | RF, no redistribution | 2020-04 | https://3dcadbrowser.com/3d-model/aston-martion-dbs-superleggera-2019 | REF |
| M31 | 3D CAD Browser | Aston Martin DBS Superleggera Volante 2020 | "Mark Johnson" (Jul 2024) | paid | 1,875,899 / 1,067,995; 274 objects | yes | no | RF, no redistribution | 2024-07 | https://www.3dcadbrowser.com/3d-model/aston-martin-dbs-superleggera-volante-2020 | REF; count ~ SQUIR Volante (1,889,625 tris) |
| M32 | Superhive (ex Blender Market) | Aston Martin DBS Superleggera Body STL | - | - | body shell for 3D printing/RC | no | no | Superhive product licence | - | https://superhivemarket.com/products/aston-martin-dbs-superleggera-body-stl | REF |
| M33 | MyMiniFactory | Aston Martin DBS Superleggera silhouette | - | - | 2.5D silhouette 3.6 x 15.6 x 0.4 cm | no | no | - | - | https://www.myminifactory.com/object/3d-print-aston-martin-dbs-superleggera-427012 | not useful |
| M34 | CGTrader | Aston Martin DB 11 - Exterior Scan (sister car, NOT DBS) | car3dmodels | US$99 | STL/OBJ scan | no | no | RF (no AI) | 2023-06-04, ID 4546574 | https://www.cgtrader.com/3d-models/scanned/various/aston-martin-db-11-exterior-scan-3d-model | REF for shared DB11 hard points (glasshouse, doors) only |
Free3D: "Superleggera ... 0 FOUND"; "aston martin dbs" returns only the 2010 DBS Volante and an old DBS
(https://free3d.com/3d-models/aston-martin-dbs). Blender Market is now Superhive (M32 only).

2.1 What the marketplace licences allow for THIS project
| Licence | Key text | Embed in open single-file HTML? |
|---|---|---|
| TurboSquid Standard + "Editorial Uses Only" | Editorial: no "commercial, non-news related purpose", no "video game", may not be "modified so that it no longer contains Depicted Intellectual Property". Games/WebGL: models "must be incorporated into a larger creation and not in an open format that others can be downloaded"; WebGL only after converting to a non-standard format where "A) the format has no known reverse engineering methods and/or B) the textures and topology of the mesh have been modified in such a way to make it a substantially different product", AND prior approval by TurboSquid (https://blog.turbosquid.com/turbosquid-3d-model-license/) [corrected from "no known reverse-engineering method AND approval" - the page says A and/or B, plus approval]. Editorial label also permits "academic" use (teaching, scholarship, research) - still not a public replica app | NO |
| CGTrader Royalty Free | Use only as an "Incorporated Product - Product that cannot be extracted from an application ... and used as a stand-alone object without the use of reverse engineering tools" (Terms, definition no. 8 in the definitions list; the restriction itself is clause 21A.2: "The Buyer's license to Product in this paragraph is strictly limited to Incorporated Product") [corrected from "Terms s.8" - https://www.cgtrader.com/pages/terms-and-conditions] | NO (three.js geometry is extractable) |
| CGTrader Editorial | only "legitimate, editorial purposes on some issue of journalistic, editorial, cultural or otherwise newsworthy value" (s.22.2) | NO |
| Hum3D Product Licence | may "use the PRODUCT in any type of projects"; may NOT "redistribute PRODUCT or modifications/parts of the PRODUCT" nor "use in projects not protected from extraction of PRODUCT by other users" (https://hum3d.com/license/ -> now https://3dmodels.org/license/, same wording in the 2026-10-08 archive) | NO |
| 3DExport Royalty Free | "you can use it as long as it is incorporated into the product and as long as the 3rd party cannot retrieve it on its own in both digital and physical form" (item pages) | NO |
| RenderHub Extended (IP Restricted) | "subject to an Editorial Use Only Restriction" because Aston Martin IP is not licensed | NO |
| 3D CAD Browser Royalty-Free | "Redistribution of source files is not allowed" | NO |
In every case the asset may be bought and used privately as a REFERENCE (viewing in a DCC tool, measuring,
overlaying), which these licences do allow. Nothing derived 1:1 from the mesh (vertex positions, UVs, textures)
should be committed to the repo. A procedural model whose dimensions are measured from photographs/drawings is the
project's own work.

======================================================================
3. BLUEPRINTS / ORTHOGRAPHIC DRAWINGS
======================================================================
None exists for the 770 Ultimate. For the Superleggera:

| # | Site | Item | Views | Resolution / format | Stated dims on drawing | Cost / licence | URL | Accuracy notes | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| B1 | the-blueprints.com (EVOlution Graphics B.V.) | "Aston Martin DBS Superleggera" vector drawing, model years "2018 - present" | front, top, rear, side | Vector: AI, EPS, PDF, SVG, DWG, DXF; separate colour layer; scale 1:25; watermarked preview JPG 1280x894 (https://www.the-blueprints.com/modules/vectordrawings/preview-wm/2018_aston_martin_dbs_superleggera.jpg) | Preview annotations: overall length 4739, wheelbase 2808, width 2060, height 1279 [MEAS: read off the preview] | US$25 or 14 credits (page prints "$ 25.00" although its note says "Prices are shown in EUR"; currency [M]); use per Terms + "Royalty free" licence: may "use, modify, create derivative work"; must "take reasonable efforts to protect Images from being extracted"; may not "sublicense, resell ... share, or provide access to the Images" | https://www.the-blueprints.com/vectordrawings/show/17306/aston_martin_dbs_superleggera/ | Stated dims disagree with OEM: length +27 (4739 vs 4712, +0.6 %), wheelbase +3 (2808 vs 2805), height -1; width 2060 matches neither body width 1968 nor mirror width 2146 (verification: on the preview the 2060 dimension line spans the front view mirror-to-mirror, so it is the drawing's mirror width, -86 mm / -4.0 % vs OEM 2146) -> the drawing is a traced illustration, not CAD; check every outline against photos. | REF (buy); do not ship the SVG |
| B2 | the-blueprints.com | "Aston Martin DBS Superleggera Volante" vector, 2020 - present | front, top, rear, side | same formats, 1:25 | - | US$25 | https://www.the-blueprints.com/vectordrawings/show/20463/aston_martin_dbs_superleggera_volante/ | Volante (roof differs) | REF |
| B3 | the-blueprints.com | DB11 (2017-2023) vector; DB11 V8; DB11 Volante; free raster "Aston Martin DB11 (2017)" 3054x676 px (source "Dr Dan Saranga") | 4 views (vector); side+? (raster) | - | - | US$25 / free raster (login for full size) | https://www.the-blueprints.com/vectordrawings/show/13585/aston_martin_db11/ , https://www.the-blueprints.com/blueprints/cars/astonmartin/83208/view/aston_martin_db11_2017/ | Sister car: shares cabin/glasshouse hard points only. | REF (sister) |
| B4 | drawingdatabase.com | "Aston Martin DBS Superleggera Volante Blueprint" (free download) | side, front, top, rear (roof up) | GIF 2160 x 1520, 135 kB, line art | none printed | Free; no licence text found on the page; origin not stated (looks like a traced 4-view in the the-blueprints style) | https://drawingdatabase.com/aston-martin-dbs-superleggera-volante/ (image https://drawingdatabase.com/wp-content/uploads/2025/02/Aston_Martin_DBS_Superleggera_Volante.gif) | [MEAS] in-page canvas bounding boxes: side view car length 1258 px, top view length 1258 px x width incl. mirrors 568 px, front/rear view width 569 px, side-view height (roof to ground line) 349 px. Scale from OEM length 4712/1258 = 3.746 mm/px -> width 568 x 3.746 = 2128 (OEM mirror width 2146, -0.8 %); height 349 x 3.746 = 1307 (coupe OEM 1280; Volante roof-up height not verified here). Width self-consistent to ~1 %. Side view wheel centres from the symmetric tyre-bottom arcs (rows 545-556): front x = 330.7 px, rear x = 1077.2 px -> wheelbase 746.5 px = 2796 mm (OEM 2805, -0.3 %); front overhang (330.7-85) x 3.746 = 920 mm, rear overhang (1343-1077.2) x 3.746 = 996 mm (920+2796+996 = 4712). Front and rear views use the SAME tyre drawing (identical pixel runs), tyre outer width 65-66 px = 245 mm for both axles (real 265 F / 305 R) and wheel-centre spacing 452.5 px = 1695 mm -> the end views are simplified: do not take track or tyre widths from them. Volante, not Coupe. | REF only (unknown rights holder) |
| B5 | getoutlines.com | no ready-made DBS Superleggera; "2020 Aston Martin DBS - Vector Blueprints & Drawings Request" = custom order page; ready-made: 2016/2017 DB11 vectors, 2007-2012 DBS vectors, 2008 DBS V12 raster blueprints | - | - | - | custom quote | https://getoutlines.com/requests/19693/2020-aston-martin-dbs-drawings | - | n/a |
| B6 | Hum3D | "Blueprint" add-on (US$50) offered on the Hum3D DBS Superleggera model page (rendered from Hum3D's own model) | - | - | - | US$50 | see M16 | derived from M16 (non-CAD) | REF |
| B7 | carblueprints.info, smcars.net | could not be searched (carblueprints.info redirects searches to its home page; smcars.net search URL 404) | - | - | - | - | https://carblueprints.info/eng , https://www.smcars.net | not verified | gap |
Note on the-blueprints.com free raster section: Aston Martin listing (pages 1-4 of
https://www.the-blueprints.com/blueprints/cars/astonmartin/) contains DBS 1968, DBS 2008, DBS Volante 2011, DB11 2017 but
no Superleggera / 770 raster. [H]

======================================================================
4. CUTAWAYS, X-RAY / PHANTOM VIEWS, ENGINE RENDERS
======================================================================
| Item | What exists | Source | Status |
|---|---|---|---|
| Official DBS 770 Ultimate cutaway / phantom | none found | Aston Martin media site (media.astonmartin.com, hosted by epresspack) refused connections on 2026-10-25 (ECONNREFUSED 145.239.15.24:443) and the web-search budget for this run was exhausted, so the official image library could NOT be browsed | GAP - re-check https://media.astonmartin.com (DBS 770 Ultimate and DBS Superleggera galleries; DB11 2016 launch kit for AE31 engine studio shots) |
| Official AE31 5.2 V12 engine imagery | Studio shots of the AE31 were issued with the DB11 launch (2016) [EST from memory of the DB11 press kit, L]; not re-verified here | media.astonmartin.com | GAP |
| Artist cutaways (magazines) | none found | - | GAP |
| Engine 3D models (AE31) | none on Sketchfab, TurboSquid ("aston martin v12 engine": 22 results, all complete cars/wheels/bundles - Victor, Valour, One-77, Vanquish, DB9, DBS GT Zagato ... - no standalone engine), CGTrader | sections 1-2 | none |
| Game-asset engine bays | Forza Horizon 4/5 and CSR Racing 2 DBS models include an opening bonnet and engine; the GTA V mods derived from them advertise "精致的发动机" (detailed engine) and "Engine and trunk interior" | https://www.gta5-mods.com/vehicles/2019-dbs-superleggera-volante-add-on-engine , https://www.gta5-mods.com/vehicles/aston-martin-dbs-superleggera-2018-add-on-replace | NO (ripped game assets; screenshots in-game may be viewed as visual reference only) |
| Free photographs of the DB11 V12 (same AE31 family) | Wikimedia Commons hosts several "Aston Martin DB11 Coupe V12" Flickr photo sets (CC BY / BY-SA) - some include engine-bay views | https://commons.wikimedia.org (search "Aston Martin DB11 Coupe V12 (2017)") | REF (and EMBED with attribution if ever needed) |

======================================================================
5. PHYSICAL SCALE MODELS (photo references of parts)
======================================================================
Search budget ran out before all brands could be checked; rows marked "unverified" are leads only.
| Scale | Maker | Subject | Detail / opening parts | Status | Source |
|---|---|---|---|---|---|
| 1:18 | AUTOart (composite) | DBS 770 Ultimate, Royal Indigo, "pre-order" | AUTOart composite cars usually have opening doors/bonnet/boot (not verified for this one) | UNVERIFIED lead (a search-engine summary of an auto123.com page mentioned it; AUTOart's own site shows only a minimal shop page; not found at diecastmodelswholesale.com, ck-modelcars.de or modelcarworld.com) [L] | https://www.auto123.com/en/news/2023-aston-martin-dbs-770-ultimate/69978/ |
| 1:18 | AUTOart | DB11 (e.g. "Aston Martin DB11 Q Frosted Glass Blue with Black Top", "DB11 RHD Apple Tree Green") | sister car | listed [REV H] | https://www.diecastmodelswholesale.com/search.php?search_query=autoart+aston+martin+dbs |
| 1:8 / 1:18 | Amalgam Collection | DBS Superleggera | - | NOT in Amalgam's current Aston Martin catalogue (7 products: Valhalla 1:8, Valkyrie Spider 1:8, Valkyrie 1:8, DB5 Vantage 1:18 and 1:8, "Inside Valkyrie", DB4 GT Zagato 1:8); product URLs /products/aston-martin-dbs-superleggera(-1-8/-1-18) return 404 [H for "not currently listed"] | https://www.amalgamcollection.com/collections/aston-martin |
| 1:24 | Welly | DBS Superleggera (two-tone body/black roof; blue, grey, white, red) | opening doors typical of Welly 1:24 | listed [REV M]; CC photo of the Welly model on Commons ("Aston Martin DBS Superleggera WELLY 1-24 rear.jpg", 4080x2292, CC BY-SA 4.0) | https://www.modelcarworld.com/en/search?search=aston+martin+dbs |
| ~1:50 | Siku 1582 | DBS Superleggera, blue metallic, black top | toy | listed [REV H] | https://www.diecastmodelswholesale.com/aston-martin-dbs-superleggera-blue-metallic-with-black-top-diecast-model-car-by-siku/ |
| 1:64 | Tarmac Works "Global64" | DBS Superleggera (bronze/brown metallic 2025; green/black) | - | listed [REV H] | same retailer / modelcarworld.com |
| 1:64 | Mini GT | "Aston Martin DBS" 2023 (red; Stratus White with carbon top, RHD) - later Superleggeras were marketed simply as "DBS" (Car and Driver lists a "2022 Aston Martin DBS", cited by Wikipedia); whether this casting is the 770 is not stated | - | listed [REV M] | https://www.diecastmodelswholesale.com/aston-martin-dbs-rhd-right-hand-drive-stratus-white-with-carbon-top-limited-edition-1-64-diecast-model-car-by-mini-gt/ |
| 1:87 | PCX87 | DBS Superleggera 2019 (dark green, light blue, light yellow, copper) | - | listed [REV H] | https://www.modelcarworld.com/en/search?search=aston+martin+dbs |
| 1:18 | BBR, Minichamps, Spark, GT Spirit, Kyosho, Tecnomodel, MR Collection, Looksmart | DBS Superleggera / 770 | - | NOT FOUND in the three retailer catalogues above; existence unverified | - |
Use: AUTOart/Amalgam-class 1:18 / 1:8 replicas (if they exist) are the only scale models whose photos show engine
bay, door shuts and interior with real geometry; small-scale toys are useless for modelling.

======================================================================
6. GAMES (none of these assets may be reused; listed so builders can view them as visual references)
======================================================================
| Game | Car(s) | Notes | Source |
|---|---|---|---|
| Asphalt 8: Airborne; Asphalt Legends (Unite) | "Aston Martin DBS 770 Ultimate Coupé" (2023) - added to Asphalt Legends in the "Phantom Riders Update", to Asphalt 8 in the "2025 Spring Update"; also DBS Superleggera (A8, A9, A9C, ALU) | wiki infobox (game data, not OEM): 759 hp, 664 lb-ft, "8-speed ZF 8HP95 automatic", FMR, 4100 lb | https://asphalt.fandom.com/wiki/Aston_Martin_DBS_770_Ultimate |
| CSR Racing 2 | DBS Superleggera; "DBS Ultimate Coupe" | inferred from GTA V mod credits ("DBS Ultimate Coupe from CSR 2") [REV M] | https://www.gta5-mods.com/vehicles/aston-martin-dbs-770-ultimate-volante-add-on-animated-roof |
| Forza Horizon 4 (Update 12) / 5 / 6, Forza Motorsport (2023), Forza Street | "2019 Aston Martin DBS Superleggera" (coupe) | no DBS 770 page on the Forza wiki ("missingtitle") | https://forza.fandom.com/wiki/Aston_Martin_DBS_Superleggera |
| The Crew Motorfest | DBS Superleggera | | https://thecrew.fandom.com/wiki/The_Crew_Motorfest/Vehicles |
| Driving Empire (Roblox) | "Aston Martin DBS Superleggera Coupe (2020)" | the Sketchfab model S4 says "Model from Roblox" | https://drivingempire.fandom.com/wiki/Aston_Martin_DBS_Superleggera_(2021) |
| Rocket League / Fortnite | "007's Aston Martin DBS" body (released 2022-07-13) | generation not confirmed (the official article returned 403) | https://rocket-league.fandom.com/wiki/007%E2%80%99s_Aston_Martin_DBS |
| Gran Turismo (GT Sport, GT7) | no DBS Superleggera / 770 found on the GT wiki (search "DBS 770" empty; Aston list shows DB11 '16, DP-100 VGT, Vantage Gr.4 ...) [M] | | https://gran-turismo.fandom.com |
| Need for Speed | only the 2008 DBS and DBS Volante [M] | | https://nfs.fandom.com/wiki/Aston_Martin_DBS |
| Real Racing 3 | no hit in the wiki search [L] | | - |
| Mods (ripped; illegal to reuse) | GTA V: "2024 Aston Martin DBS 770 Ultimate Volante [Add-On, Animated roof]" (m1ndl0s, 2025-12-25, from CSR 2), "DBS Superleggera Volante [Add-On / Engine]" (Topcar, 2021-01-19, "Model from Forza 4"), "Aston Martin DBS Superleggera 2018 [Add-On / Replace]" (Manakain, 2019, "Model: CSR Racing 2"). Assetto Corsa / BeamNG: none found on assettocorsa.club / beamng.com resources search | | https://www.gta5-mods.com/search/dbs%20770 |
Licence: game assets are copyright of the publisher (and Aston Martin for the design/trademarks); extraction and
redistribution violate the game EULAs. Verdict NO for all; in-game photo modes / Forzavista can be watched as
visual references of the engine bay and interior.

======================================================================
7. EXISTING WEB 3D / THREE.JS / WEBGL REPLICAS AND CONFIGURATORS
======================================================================
| Item | What it is | Licence / provenance | URL | Verdict |
|---|---|---|---|---|
| Sketchfab viewers S7/S8 (SQUIR) | best free real-time 3D look at a high-quality DBS Superleggera body + interior in a browser | Editorial | see 1.1 | REF (view) |
| adiadila123/aston-martin-dbs-3d | three.js r160 landing page + "studio" (paint/finish/lighting presets) for the DBS Superleggera; ships assets/scene-v5.glb (4,825,200 bytes, Draco) | repo README says MIT, but the GLB's origin is not credited (MIT cannot relicense a third-party mesh) | https://github.com/adiadila123/aston-martin-dbs-3d (demo https://astonmartin-dusky.vercel.app) | NO (provenance unknown); useful only as an example of a three.js car page |
| DiksTY124/website-about-an-Aston-Martin | three.js page using a DB11 glTF | model/license.txt: "Aston Martin db11" by Black Snow, Sketchfab, CC-BY-4.0 | https://github.com/DiksTY124/website-about-an-Aston-Martin | NO (DB11, provenance of the CC-BY mesh unverified) |
| CaptainB-ICars/Aston-Martin-DBS (+ -test, -2.0-Test) | video/GIF page, no 3D | - | https://github.com/CaptainB-ICars/Aston-Martin-DBS | not useful |
| Official Aston Martin configurator | https://configurator.astonmartin.com/ (Angular app, region selector first); covers current models; the 770 Ultimate was sold out before reveal, no public 770 configurator known | proprietary | https://configurator.astonmartin.com/ | not usable; technology not determined (did not submit the region form) |
| Official Sketchfab presence | none ("Aston_Martin" and "astonmartinnj" user accounts have 0 models) | - | https://api.sketchfab.com/v3/search?type=users&q=aston+martin | - |
GitHub repository search ("dbs superleggera": 0; "dbs 770": 0; "aston martin dbs": 5; "aston martin three.js": 2)
via https://api.github.com/search/repositories . No procedural (code-built) replica of any DBS exists. [H]

======================================================================
8. OPEN DIMENSION DATASETS AND FREE PHOTO SETS
======================================================================
8.1 Dimension data
| Source | Licence | Data | URL | Notes |
|---|---|---|---|---|
| Wikidata Q55442085 "Aston Martin DBS Superleggera" | CC0 (RAW allowed) | length 4712 mm, width 1968 mm, height 1280 mm, mass 1845 kg (no wheelbase/track) | https://www.wikidata.org/wiki/Q55442085 | Superleggera; no 770 item |
| Wikipedia "Aston Martin DBS Superleggera" infobox | CC BY-SA (text) - facts themselves not copyrightable | wheelbase 2805, length 4715, width 2145 (= incl. mirrors), height 1280; 1693 kg coupe / 1863 kg Volante (CAR magazine) | https://en.wikipedia.org/wiki/Aston_Martin_DBS_Superleggera | 4715 vs 4712 conflict |
| automobiledimension.com "Aston-Martin DBS 2019" | site copyright (facts free) | length 4712, height 1280, width 1969 without mirrors, 2146 with mirrors unfolded, boot 270 l | https://www.automobiledimension.com/model/aston-martin/dbs | also hosts side/front/rear/interior/boot photos (copyright) |
| EPA fueleconomy.gov vehicle 45424 (2023 Aston Martin DBS) | US government, public domain | Minicompact; Automatic 8-spd; 5.2 l 12 cyl turbo; RWD; passenger volume (2-door) 72 cu ft; luggage 9 cu ft; 14/22/17 mpg; CO2 522 g/mi | https://www.fueleconomy.gov/ws/rest/vehicle/45424 | 2023 MY DBS (US) - whether this record covers only the 770 is not stated [L]. Verification: it is the only 2023 DBS record, and the 2022 (pre-770 Superleggera) record https://www.fueleconomy.gov/ws/rest/vehicle/44936 has identical class, 72/9 cu ft and 14/22/17 mpg, 522 g/mi -> the volumes are body-shared Superleggera data, not 770-specific [H] |
| carsized.com / vehiclesizes.com | blocked by Cloudflare for scripts | - | https://www.carsized.com , https://www.vehiclesizes.com | not read |
Dimension conflicts (Superleggera; OEM figures are in the exterior report): length 4712 (Wikidata,
automobiledimension) vs 4715 (Wikipedia) vs 4739 (the-blueprints drawing); width 1968/1969 body, 2145/2146 mirrors,
2060 (the-blueprints, matches neither); height 1280 vs 1279 (drawing); wheelbase 2805 vs 2808 (drawing). Chosen for
cross-checking assets: 4712 / 1968 / 2146 / 1280 / 2805 because two independent datasets agree and they match the
OEM spec quoted by the other reports.

8.2 Free-licensed photographs of the ACTUAL 770 Ultimate on Wikimedia Commons (EMBED-able with attribution;
CC0 without) - the cleanest legal modelling references found. All checked via the Commons API 2026-10-25.
(listed in "Reference images" below)

======================================================================
9. WHAT A SUPERLEGGERA ASSET/REFERENCE CAN AND CANNOT TELL YOU ABOUT THE 770
======================================================================
Differences reported for the 770 Ultimate vs DBS Superleggera (Carscoops launch article, 2023-01, summarising the Aston
Martin release; https://www.carscoops.com/2023/01/aston-martin-dbs-770-ultimate-debuts-with-an-760-hp-v12-and-gorgeous-21-inch-wheels/ [REV H]):
| Area | 770 Ultimate change | Use Superleggera reference? |
|---|---|---|
| Bonnet | "new bonnet with a deep horse-shoe vent and gills" (official: "iconic horseshoe bonnet", archived https://web.archive.org/web/20240828190929/https://www.astonmartin.com/en/models/dbs-770-ultimate [OFF H]; release: "clamshell bonnet features a dramatic 'horse-shoe' engine vent") | NO - use 770 photos (Commons C6 top-down 3/4 is the best free view) |
| Front | "more pronounced splitter at the front"; the press release adds that the "new front splitter integrates two new outboard vents" (https://autointernational.com.my/Aston%20Martin%20Unleashing%20DBS%20770%20Ultimate%20%20%20-%205%20Mar%20%2023.html [REV H, reprint of the AM release]; "extended front splitter" on the archived official page https://web.archive.org/web/2024/https://www.astonmartin.com/en/models/dbs-770-ultimate/models-overlay-page---engineering-tile-4?m=1 [OFF H]) | partly (bumper/grille shape carries over; splitter and its outboard vents do not) |
| Rear | "redesigned diffuser at the back" | NO for diffuser; YES for tail lamps, boot lid, Aeroblade II |
| Trim | "twill carbon fiber accents" | finish map only |
| Wheels / tyres | 21-in satin alloys (Satin Silver, Satin Black, Satin Black with Diamond Turned); Pirelli P Zero 265/35R21 F, 305/30R21 R | NO (Superleggera wheels are different designs; tyre sizes reported identical to Superleggera - verify in the wheels report) |
| Brakes | carbon ceramic carried over, 410 mm front / 360 mm rear discs (press release: 410 x 38 mm front, 360 x 32 mm rear, "the same ... as fitted to the DBS") | YES |
| Structure | stronger front cross member, thicker rear undertray; front-end lateral stiffness +25 % (official page, engineering tile 4, [OFF H]); "improving torsional stiffness by 3 per cent" (release wording: "increases global torsional stiffness by 3%") (press-release reprint, https://autointernational.com.my/Aston%20Martin%20Unleashing%20DBS%20770%20Ultimate%20%20%20-%205%20Mar%20%2023.html [REV M]) | underbody detail only |
| Steering | solid-mounted steering column | not visible |
| Interior | Sports Plus seats (quilted semi-aniline leather + Alcantara) standard, Performance Seats optional; carbon gearshift paddles; numbered sill plaques; "DBS 770 Ultimate" armrest logo; unique trim | cabin architecture YES (same dashboard, console, doors); trim/seats per 770 sources |
| Body shell, glass, doors, roof, mirrors, lamps | unchanged (no change reported) | YES - Superleggera drawings/photos valid |
| Powertrain | AE31 5.2 V12 770 PS / 900 Nm (+7 % boost, revised intake/ignition paths); ZF 8-speed recalibrated; mechanical LSD | engine-bay layout YES (same engine family), output figures NO |
| Volume | 300 Coupes + 199 Volantes = 499, all sold before launch (confirmed in the AM release reprint above: "300 Coupes and 199 Volantes - with all examples sold ahead of release"; revealed 2023-01, so a 2023 announcement, not 2022) | - |

======================================================================
## Reference images
======================================================================
Free-licensed (Wikimedia Commons; licences read from the Commons API extmetadata, 2026-10-25). These may be used as
modelling references without restriction and could even be embedded with attribution (CC0: none needed;
CC BY / BY-SA: credit author + licence; BY-SA share-alike applies to adaptations of the PHOTO, not to an independently
built procedural mesh). "Meas" = suitability for measurement.
| # | File (Commons) | Subject | View | Size px | Licence / author | Meas |
|---|---|---|---|---|---|---|
| C1 | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_Superleggera_770_Ultimate_Auto_1.jpg | 770 Coupe, satin grey, red splitter/sill accents, at an Aston Martin dealer | front 3/4 left, slightly high | 13506 x 10128 | CC BY-SA 4.0, Calreyn88 | good for shapes (splitter, grille mesh, wheel spokes); perspective |
| C2 | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_Superleggera_770_Ultimate_Auto.jpg | same car | front 3/4 left | 11646 x 8192 | CC BY-SA 4.0, Calreyn88 | shapes |
| C3 | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_770_Ultimate.jpg | 770 Coupe, black | front 3/4 left, eye level | 3924 x 2399 | CC0, Calreyn88 | shapes |
| C4 | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_770_Ultimate_1.jpg | 770 Coupe, black, moving | front 3/4 left | 2170 x 1262 | CC0, Calreyn88 | low res |
| C5 | https://commons.wikimedia.org/wiki/File:Aston_Martin_DBS_770_Ultimate_in_Blue_and_Yellow_(53519902013).jpg | 770 Coupe, blue with yellow splitter edge, motor show | near head-on FRONT ELEVATION, slightly elevated | 4473 x 3578 | CC BY 2.0, crudmucosa (Flickr) | yes - front: grille, lamp, splitter widths (correct for small elevation) |
| C6 | https://commons.wikimedia.org/wiki/File:Aston_Martin_DBS_770_Ultimate.jpg | 770 Coupe, white with black bonnet centre / roof | high front 3/4 (from above) - shows horseshoe bonnet vent, gills, roof | 3500 x 2333 | CC BY-SA 4.0, Alexandre Prevot (grand-est-supercars.com) | bonnet vent layout (perspective) |
| C7 | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_770_Ultimate_Coupe.jpg | 770 Coupe, silver with red centre stripe | high front 3/4 right | 4302 x 3227 | CC BY-SA 4.0, Oleg Yunakov | bonnet vents (right side) |
| C8 | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS770_Ultimate_HCC25.jpg | 770 Coupe, silver, Hampton Court Concours 2025 | front 3/4 left, low | 5457 x 2862 | CC BY-SA 4.0, MrWalkr | shapes |
| C9 | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_770_Ultimate_HCC25.jpg | same event | front 3/4 left | 3576 x 2005 | CC BY-SA 4.0, MrWalkr | shapes |
| C10 | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_770_Ultimate_HCC24.jpg | 770 VOLANTE, satin grey, roof down | front 3/4 right | 7034 x 3894 | CC BY-SA 4.0, MrWalkr | Volante only |
| C11 | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_Superleggera_770_Ultimate_A.jpg | 770 Coupe, silver | front 3/4 left | 3224 x 2418 | CC BY-SA 4.0, Calreyn88 | shapes |
| C12 | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_Superleggera_770_Ultimate.jpg | 770 Coupe, black | front 3/4 right | 3568 x 1760 | CC BY 4.0, Calreyn88 | shapes |
| C13 | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_Superleggera_770_Ultimate_1.jpg | 770 Coupe, black | front 3/4 left | 3602 x 2117 | CC BY 4.0, Calreyn88 | shapes |
| C14 | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_Superleggera_770.jpg | 770, dark grey, showroom (possibly Volante, roof up) | front 3/4 left | 3946 x 2489 | CC BY-SA 4.0, Calreyn88 | shapes |
| C15 | https://commons.wikimedia.org/wiki/File:2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Side.jpg | Superleggera coupe, grey | SIDE ELEVATION (street, mild perspective) | 4059 x 1423 | CC BY-SA 4.0, Vauxford | yes - glasshouse, door, wheel-arch positions (body side same as 770; ignore wheels/sill) |
| C16 | https://commons.wikimedia.org/wiki/File:2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Front.jpg | Superleggera | front 3/4 | 4360 x 1829 | CC BY-SA 4.0, Vauxford | shapes |
| C17 | https://commons.wikimedia.org/wiki/File:2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Rear.jpg and ..._2019_..._Rear.jpg | Superleggera | rear 3/4 | 4138 x 1760; 4202 x 1851 | CC BY-SA 4.0, Vauxford | tail lamps, Aeroblade (diffuser differs on 770) |
| C18 | https://commons.wikimedia.org/wiki/File:Aston_Martin_DBS_Superleggera_OHMSS_Top_Marques_2019_IMG_1065.jpg (also IMG 1066, 1070, 1071) | Superleggera OHMSS edition | INTERIOR (category "Aston Martin automobile interiors") | ~6000 x 4000 | CC BY-SA 4.0, Alexander Migl | cabin architecture (trim differs) |
| C19 | https://commons.wikimedia.org/wiki/File:Aston_Martin_DBS_Superleggera,_Paris_Motor_Show_2018,_IMG_0294.jpg | Superleggera | INTERIOR | 6000 x 4000 | CC BY-SA 4.0, Alexander Migl | cabin |
| C20 | https://commons.wikimedia.org/wiki/File:Aston_Martin_DBS_Superleggera,_GIMS_2019,_Le_Grand-Saconnex_(GIMS1163).jpg | Superleggera | detail: front-wing side vents ("curlicue") | 4480 x 6720 | CC BY-SA 4.0, Matti Blume | vent detail |
| C21 | https://commons.wikimedia.org/wiki/File:Aston_Martin_DBS_Superleggera_Coup%C3%A9_(2020)_(53322909293).jpg (+ 53321806447, 53322679281, 53323025039) | Superleggera coupe 2020 | various exterior | ~6000 x 3900 | CC BY 2.0, Charles from Port Chester | shapes |
| C22 | https://commons.wikimedia.org/wiki/File:2019_Aston_Martin_DBS_in_Magnetic_Silver,_rear_right.jpg ; ..._2020_Aston_Martin_DBS_Superleggera_in_Stratus_White,_rear_right.jpg | Superleggera | rear 3/4 right | 5044 x 3326; 5364 x 2968 | CC BY-SA 3.0, Mr.choppers | shapes |
Drawings / previews (copyright, view only):
| # | URL | What | Size | Meas |
|---|---|---|---|---|
| D1 | https://drawingdatabase.com/wp-content/uploads/2025/02/Aston_Martin_DBS_Superleggera_Volante.gif | 4-view line drawing (Volante, roof up): side top-left (nose LEFT, x 85-1343 px, ground line y=559), front top-right, top bottom-left, rear bottom-right | 2160 x 1520 | yes, 3.746 mm/px (scaled to 4712 mm length); plan width within 0.8 % and wheelbase within 0.3 % of OEM; wheel centres at x = 330.7 / 1077.2 px; end views simplified |
| D2 | https://www.the-blueprints.com/modules/vectordrawings/preview-wm/2018_aston_martin_dbs_superleggera.jpg | watermarked 4-view preview with dimension lines (4739 / 2808 / 2060 / 1279) | 1280 x 894 | rough only (watermark, low res) |
| D3 | https://sketchfab.com/3d-models/aston-martin-dbs-superleggera-2019-5b9d354879bb4887ac6b10deca16ea5a | interactive 3D (SQUIR, Editorial) - orbit to any view, incl. interior | - | visual only |
Official imagery (NOT re-checked this run - site unreachable): media.astonmartin.com galleries "DBS 770 Ultimate"
(2023-01) and "DBS Superleggera" (2018-06) - expected to contain studio side/front/rear/interior/engine photographs at
press resolution; licence = press/editorial use, view-only reference for this project.

======================================================================
## Asset table
======================================================================
(one row per asset or asset group; verdict for THIS project: free, open-source, GitHub Pages, single HTML)
| Asset | Type | Car | Coverage (ext / int / engine / underbody) | Accuracy | Licence | Reference? | Embed in product? | Redistribute raw? |
|---|---|---|---|---|---|---|---|---|
| S1 Sketchfab "DBS 770 Ultimate" (MattDoesBlender) | 3D mesh 396 k tris | 770 | ext + some int?, untextured | game-derived; broken in viewer | CC BY-NC-SA claimed, invalid (ripped) | view only | NO | NO |
| S2-S6, S11-S13 Sketchfab CC-BY "DBS Superleggera"/"DBS" uploads | 3D meshes 207 k - 2.0 M tris | Superleggera (some unclear generation) | ext + int (varies) | unknown; several are re-uploads/rips | CC BY claimed, provenance doubtful | view only | NO | NO |
| S7/S8 SQUIR on Sketchfab | 3D viewer 1.57 M / 1.89 M tris | Superleggera / Volante | ext + int | commercial quality, not CAD | Editorial | yes (view) | NO | NO |
| M1-M6 TurboSquid (BlackSpring, squir, HKV, Sheppy wheel) | paid meshes | Superleggera | ext + int (M1, M3, M4), no engine | commercial; HKV in mm real-world scale | Standard + Editorial only | yes (buy) | NO | NO |
| M7-M15 CGTrader | paid meshes | Superleggera / Volante | varies | varies; M11 is a resale of M10 | Royalty Free (incorporated-only) / Editorial | yes (buy) | NO | NO |
| M16-M18 Hum3D / 3dmodels.org | paid meshes 853 k / 1.53 M | Superleggera / Volante | ext + basic or HQ int; engine is a paid add-on | "based on the dimensions from open sources" | Hum3D licence: no redistribution, must be extraction-protected | yes (buy) | NO | NO |
| M19-M23 SQUIR shop / RenderHub | paid meshes 0.21-0.96 M | Superleggera / Volante | ext + int | commercial | Extended (IP-restricted) = Editorial only | yes (buy) | NO | NO |
| M24-M27 3DExport | paid meshes + printable bodies | Superleggera / Volante | ext (+int for M24-M26) | varies | RF "incorporated ... cannot retrieve it on its own" | yes (buy) | NO | NO |
| M28-M31 3D CAD Browser | paid/free-with-upload meshes | Superleggera / Volante | ext + int (M28, M31) | M28/M31 counts mirror SQUIR (doubtful) | RF, no redistribution | yes | NO | NO |
| M32-M34 Superhive STL, MyMiniFactory silhouette, DB11 scan (CGTrader) | print bodies / scan | Superleggera / DB11 | ext shell only | DB11 scan = real scan of sister car | product licences | yes (DB11 scan for shared hard points) | NO | NO |
| B1/B2 the-blueprints.com vectors | 4-view vector, 1:25 | Superleggera / Volante | ext outlines | traced; stated L 4739 (+27 vs OEM), W 2060 (matches no OEM width) | paid, extraction protection required | yes (buy) | NO | NO |
| B4 drawingdatabase.com GIF | 4-view raster 2160x1520 | Superleggera Volante | ext outlines | ~1 % consistent with OEM L/W/H | no licence stated | yes (view) | NO | NO |
| B5 getoutlines.com | custom-order only | DBS 2020 | - | - | paid | - | NO | NO |
| Game cars (Asphalt 8/Legends 770; CSR2 770 + Superleggera; Forza FH4/5/6, FM, Forza Street; The Crew Motorfest; Driving Empire; Rocket League/Fortnite "007's DBS") | in-game models | 770 (Asphalt, CSR2) / Superleggera | ext + int + engine bay (Forza, CSR2) | game LOD; Forza is high quality | game EULA, publisher copyright | watch only (photo mode) | NO | NO |
| GTA V mods (3) | ripped game meshes | 770 Volante (CSR2), Superleggera (FH4, CSR2) | ext + int + engine | - | illegal rips | no | NO | NO |
| Scale models (Welly 1:24, Siku, Tarmac 1:64, Mini GT 1:64, PCX87 1:87; AUTOart 1:18 770 = unverified) | physical | Superleggera / 770 | ext (+ opening parts on AUTOart/Welly) | toy to collector grade | - | photos as reference | NO | NO |
| GitHub three.js pages (adiadila123, DiksTY124) | web 3D | Superleggera (unknown GLB) / DB11 | ext | unknown | MIT claimed but mesh uncredited / CC-BY DB11 of unverified provenance | look at code patterns only | NO | NO |
| Aston Martin configurator | web configurator | current models | - | official | proprietary | no | NO | NO |
| Wikidata Q55442085 | dimension data | Superleggera | L/W/H/mass | matches OEM | CC0 | yes | YES (facts) | YES |
| EPA fueleconomy.gov 45424 | dimension/volume data | 2023 DBS | interior/luggage volume | official US data | public domain | yes | YES | YES |
| Wikipedia / automobiledimension.com | dimension data | Superleggera | L/W/H/WB, boot | secondary | facts free; text copyright | yes | facts only | facts only |
| Wikimedia Commons photos C1-C22 | photographs | 770 (C1-C14), Superleggera (C15-C22) | ext, int (C18-C19), detail (C20) | real car | CC0 / CC BY / CC BY-SA | YES (best clean refs) | yes with attribution (not needed for a procedural build) | yes with licence |

======================================================================
## Recommendation
======================================================================
1. Build everything procedurally in code, as the watches are. Nothing found can legally be shipped inside the
   single open-source HTML: every accurate DBS mesh is either Editorial-only or Royalty-Free with an anti-extraction
   clause, and every "free CC-BY" DBS mesh is of doubtful provenance (game rips / re-uploads). There is no 3D model of
   the 770 Ultimate except one ripped game asset. [H]
2. Primary modelling references (legally clean, free):
   - Dimensions: Wikidata (CC0) + OEM figures from the exterior report; cross-check with EPA volumes.
   - Shape: Wikimedia Commons photos - C15 (side elevation), C5 (front elevation), C6/C7 (bonnet vent from above),
     C1/C2 (13.5 k / 11.6 k px detail of splitter, grille mesh, wheel), C17/C22 (rear), C18/C19 (interior), C20 (wing vent).
   - Plan/side outlines: the free drawingdatabase.com 4-view (B4, Volante; 3.746 mm/px; below the beltline the coupe
     and Volante share panels) - use as a guide only, verify against photos (it is a traced drawing).
3. Optional paid references (personal use only, nothing copied into the repo): the HKV Studios TurboSquid model (M4,
   US$129, mm units, real-world scale, opening doors) or SQUIR (M3/M7, 700 k) loaded in Blender as a 3D "photo" to
   read section shapes; the-blueprints.com vector (B1, US$25) for clean 4-view outlines after correcting its length
   (+27 mm) and width errors. Their meshes, UVs and textures must not be traced vertex-by-vertex into the repo.
4. 770-specific parts (bonnet horseshoe vent + gills, front splitter, sill, rear diffuser, 21-in wheels, Sports Plus
   seats, carbon paddles, sill plaques) have NO drawings or legal meshes anywhere: model them from C1-C14 and the
   official 770 press images (to be fetched when media.astonmartin.com is reachable).
5. Engine (AE31), gearbox (ZF 8HP95 transaxle), brakes, suspension, underbody: no usable 3D or cutaway exists; build
   from the mechanical reports' dimensions and photographs (DB11 V12 engine-bay photos on Commons are the closest free
   images). Watching Forza Horizon's Forzavista engine-bay view is acceptable as a visual cue only.
6. Attribution: if any Commons photo is shown in the app UI (e.g. "compare with the real car"), credit author +
   licence; CC0 images (C3, C4) need none.

======================================================================
## Gaps and estimates
======================================================================
- WEB SEARCH BUDGET: the shared WebSearch limit (200 per turn, shared by all parallel agents) was exhausted early in
  this run; later checks used only direct site URLs, site-internal catalogue searches, the Sketchfab/GitHub/Commons/
  Wikidata/EPA APIs. A follow-up run with search budget should re-check: AUTOart / BBR / GT Spirit / Minichamps /
  Spark 1:18 & 1:43 DBS Superleggera and DBS 770 Ultimate; official cutaway/phantom images; Assetto Corsa mods.
- media.astonmartin.com refused connections (ECONNREFUSED), so official galleries, press-kit PDFs and any official
  technical illustrations (cutaway, chassis, AE31) were not checked. web.archive.org was "Temporarily Offline" later
  in the run.
- Hum3D/3dmodels.org current pages are behind a Cloudflare bot check (not bypassed); data are from 2021-2023 archived
  copies (price/polys may have changed). No 770 model there per the archive CDX index (index may be incomplete).
- CGTrader polycounts for M8, M14, M15 not captured (pages rate-limited).
- Provenance judgements (game rip / re-upload) for S2, S3, S5, S6, S11-S13, M11, M13, M28, M31 are inferences from
  identical/near-identical triangle counts, uploader history and descriptions [M]; none of these files was downloaded
  to compare geometry.
- Rocket League/Fortnite "007's Aston Martin DBS" generation not confirmed.
- AUTOart 1:18 DBS 770 Ultimate (Royal Indigo) existence/item number unverified [L].
- Official AE31 studio images "issued with the DB11 launch" is from memory [L].
- carblueprints.info and smcars.net could not be searched.
- EPA record 45424: whether the 2023 US "DBS" record is the 770 Ultimate only is not stated [L]. (Verification: moot - the
  2022 record 44936 carries the same volumes and ratings, so treat them as Superleggera/770 shared.)
- auto123.com (source of the AUTOart 1:18 770 lead) did not respond to curl or the browser on 2026-10-25; lead still [L].
- Measurement on B4 used OEM length 4712 as the only scale reference [MEAS]: width 2128 (OEM 2146, -0.8 %), height
  1307 (Volante roof up; the Volante OEM height was not verified, coupe is 1280) - treat the drawing as good to ~1 % in
  plan, unverified in height.

======================================================================
## Verification (2026-10-25)
======================================================================
Independent fact-check of the key claims. Sketchfab, Wikidata, Wikipedia, EPA, Commons, fandom and GitHub data were
re-read through their public APIs; TurboSquid, CGTrader, Sketchfab licence and Amalgam pages through a real browser
(curl gets 403 / bot walls); Hum3D/3dmodels.org through web.archive.org because its live pages sit behind a bot check
(not bypassed). Web search was unavailable (budget used up), so no new listings were looked for.
| Claim | Verdict | Evidence URL |
|---|---|---|
| S1: only Sketchfab "DBS 770 Ultimate" (MattDoesBlender), 395,604 faces, 30 mat / 0 tex, CC BY-NC-SA, 2025-06-26, links vertex-warehouse.com | confirmed (API search "dbs 770" / "770 ultimate" / "aston martin 770" returns only this 770) | https://api.sketchfab.com/v3/models/abb521b1422d45de875fb0a53f2a6a78 |
| Vertex Warehouse "hated how other websites are putting ripped models behind a paywall" | confirmed (quote); the "ripped game asset" conclusion stays an inference [M] | https://www.vertex-warehouse.com/about |
| TurboSquid searches: "aston martin 770" 0, "aston martin dbs" 35, "aston martin dbs superleggera" 8 | confirmed | https://www.turbosquid.com/Search/3D-Models/aston-martin-dbs-superleggera |
| HKV Studios M4: 320,338 faces base, mm real-world scale, doors open, Editorial, US$129, 2018-10-09 | confirmed (also 356,791 verts; 1,273,852 / 5,095,408 faces at subdiv 1/2) | https://www.turbosquid.com/3d-models/2019-aston-martin-dbs-3d-model-1335147 |
| BlackSpring M1: 765,000 / 817,000, mid-detailed interior, gauges texture-only, Editorial, US$119 | confirmed (published 2019-01-02) | https://www.turbosquid.com/3d-models/3d-aston-martin-dbs-superleggera-model-1362487 |
| SQUIR M7 on CGTrader: 700,000 polys, Editorial (no AI), US$129, 2019-02-01 | confirmed (ID 1863272, 97.1 MB .max) | https://www.cgtrader.com/3d-models/car/car/aston-martin-dbs-superleggera-2019 |
| SQUIR Sketchfab 1,568,733 faces (Editorial) vs szymonpasterczyk CC-BY 1,558,483 (within 0.7 %) | confirmed (difference 10,250 = 0.65 %) | https://api.sketchfab.com/v3/models/5b9d354879bb4887ac6b10deca16ea5a |
| adrianaflak09 207,081 faces "Model from Roblox"; supercarmodels + atinjain2202 both 207,151 / 131,705 | confirmed | https://api.sketchfab.com/v3/models/9bdcb26a120d415c9c35b741c4ea067f |
| Hum3D M16: 853,000 / 919,000, US$95, RF, "dimensions from open sources", engine add-on US$300 | confirmed (snapshot also shows "$93"; price [M]) | https://web.archive.org/web/20230322094702/https://hum3d.com/3d-models/aston-martin-dbs-superleggera-2019/ |
| Hum3D licence: no redistribution; no use in projects not protected from extraction | confirmed (licence now at 3dmodels.org) | https://web.archive.org/web/20261008205646/https://3dmodels.org/license/ |
| Sketchfab Standard 2.2(b), 2.2(h); Editorial 2.3 | confirmed (2.4 permits technical cropping/editing only) | https://sketchfab.com/licenses |
| TurboSquid WebGL: non-standard format + prior approval | corrected (condition is "A) no known reverse engineering methods and/or B) mesh substantially modified", plus prior approval) | https://blog.turbosquid.com/turbosquid-3d-model-license/ |
| CGTrader RF "Incorporated Product" (Terms s.8) | corrected (it is definition no. 8; the restriction is clause 21A.2) | https://www.cgtrader.com/pages/terms-and-conditions |
| the-blueprints.com B1: 4 views, 6 vector formats, 1:25, $25 / 14 credits; preview 4739 / 2808 / 2060 / 1279 | confirmed (2060 is drawn mirror-to-mirror; page currency label ambiguous) | https://www.the-blueprints.com/vectordrawings/show/17306/aston_martin_dbs_superleggera/ |
| drawingdatabase GIF 2160x1520; length 1258 px; wheel centres 330.7 / 1077.2 px; WB 2796 mm at 3.746 mm/px | confirmed (GIF header 2160x1520, 134,985 B; side body x 85-1343, roof y 210, ground y 559; tyre-arc midpoints 330.5 / 1077-1077.5; 4712/1258 = 3.7456; 746.5 x 3.7456 = 2796; overhangs 920 / 996; width 568 px = 2128; height 349 px = 1307) | https://drawingdatabase.com/wp-content/uploads/2025/02/Aston_Martin_DBS_Superleggera_Volante.gif |
| Wikidata Q55442085: 4712 / 1968 / 1280 mm, 1845 kg | confirmed; no Wikidata item for the 770 (search "DBS 770" empty) | https://www.wikidata.org/wiki/Special:EntityData/Q55442085.json |
| Wikipedia infobox: WB 2805, L 4715, W 2145, H 1280 | confirmed (also 1693 kg coupe / 1863 kg Volante citing CAR; 300 + 199 = 499 in the 770 section) | https://en.wikipedia.org/wiki/Aston_Martin_DBS_Superleggera |
| EPA 45424: 2023 DBS, Minicompact, 5.2 l V12 turbo, 8-spd, RWD, 72 / 9 cu ft, 14/22/17 mpg | confirmed; 2022 record 44936 identical, so data are not 770-specific | https://www.fueleconomy.gov/ws/rest/vehicle/44936 |
| Asphalt wiki: DBS 770 Ultimate Coupe (2023) in Asphalt Legends (Phantom Riders Update) and Asphalt 8 (2025 Spring Update) | confirmed | https://asphalt.fandom.com/api.php?action=parse&page=Aston_Martin_DBS_770_Ultimate&prop=wikitext&format=json |
| GTA V 770 Volante mod credits "DBS Ultimate Coupe from CSR 2" | confirmed (first uploaded 2025-12-25, m1ndl0s) | https://www.gta5-mods.com/vehicles/aston-martin-dbs-770-ultimate-volante-add-on-animated-roof |
| Forza wiki: 2019 DBS Superleggera from FH4 Update 12 and all later main titles + Forza Street; no 770 page | confirmed (game flags fm23, fh4, fh5, fh6, fs; search "770 Ultimate" empty) | https://forza.fandom.com/api.php?action=parse&page=Aston_Martin_DBS_Superleggera&prop=wikitext&format=json |
| Commons C1: 13506x10128, CC BY-SA 4.0, Calreyn88 | confirmed | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_Superleggera_770_Ultimate_Auto_1.jpg |
| Commons C3: CC0, 3924x2399, Calreyn88 | confirmed (all 22 C-rows plus the Welly photo re-read via the Commons API: sizes, licences, authors match) | https://commons.wikimedia.org/wiki/File:2023_Aston_Martin_DBS_770_Ultimate.jpg |
| Commons C15 Vauxford side: 4059x1423, CC BY-SA 4.0 | confirmed | https://commons.wikimedia.org/wiki/File:2018_Aston_Martin_DBS_Superleggera_V12_Automatic_5.2_Side.jpg |
| 770 vs Superleggera: horseshoe bonnet + gills, splitter, diffuser, 21-in satin wheels, 265/35R21 / 305/30R21, CCB 410/360 carried over, 300 + 199 | confirmed, also against the AM release reprint (410x38 / 360x32 mm "same ... as fitted to the DBS"; 300 Coupes + 199 Volantes) and the archived official model page | https://autointernational.com.my/Aston%20Martin%20Unleashing%20DBS%20770%20Ultimate%20%20%20-%205%20Mar%20%2023.html |
| Amalgam Aston Martin catalogue: 7 products, no DBS | confirmed (Valhalla, Valkyrie Spider, Valkyrie, DB5 Vantage 1:18, DB5, Inside Valkyrie, DB4 GT Zagato; DBS product URLs 404) | https://www.amalgamcollection.com/collections/aston-martin |
| RenderHub BUG-IRL: 210,000 polys, US$59, Extended (IP Restricted) + Editorial Use Only | confirmed (published 2025-10-25, 203 MB) | https://www.renderhub.com/bug-irl/aston-martin-dbs-superleggera-2019 |
| AUTOart 1:18 DBS 770 Ultimate lead | unverifiable (auto123.com unreachable 2026-10-25) | https://www.auto123.com/en/news/2023-aston-martin-dbs-770-ultimate/69978/ |
Links spot-checked (HTTP 200 unless noted): RenderHub SQUIR M21 (798,851 / 857,624, US$119 confirmed), 3D CAD Browser M28
(1,554,920 / 897,235, 211 objects, Mark Johnson Nov 2024 confirmed), M29, 3DExport M26 (210,000, 2025-10-10, RF text
confirmed) and its search, SQUIR search, Superhive, drawingdatabase page, getoutlines request, automobiledimension
(4712 / 1969 / 2146 / 1280, 270 l confirmed), the-blueprints licence + terms + B2 + B3, MyMiniFactory, GTA5-mods search and
both Superleggera mods, both diecastmodelswholesale items, all three GitHub repos (counts 0 / 0 / 5 / 2 and the
4,825,200-byte scene-v5.glb confirmed), configurator.astonmartin.com, autointernational reprint, CGTrader M9/M34 (202,
then rendered in browser). Fandom pages (The Crew Motorfest, Driving Empire, Rocket League, NFS) return 403 to curl but
exist and match via the MediaWiki API. free3d.com returned 403 (bot wall, not dead). auto123.com: no response.
media.astonmartin.com: still no connection. No dead links found.

Summary: none of the 27 key claims was refuted; 25 are confirmed by re-reading the primary listing, licence text or API
(the Sketchfab/TurboSquid/CGTrader/RenderHub numbers, Commons licences and pixel sizes, Wikidata/Wikipedia/EPA dimensions,
game-wiki entries and the 770 change list, now also backed by the Aston Martin release text and the archived official
model page). Two licence summaries were corrected in wording without changing any verdict: TurboSquid's WebGL exception is
"no known reverse engineering methods and/or a substantially modified mesh", plus prior approval; CGTrader's "s.8" is
definition no. 8, and the restriction itself is clause 21A.2. The drawingdatabase pixel measurements were reproduced to
within 0.5 px. The EPA "is it 770-only?" gap is closed: the 2022 Superleggera record is identical. Smaller additions are
the M6 item URL, the 2060 mm blueprint width being mirror-to-mirror (-4 % vs OEM 2146), the Hum3D licence's move to
3dmodels.org, the same BUG-IRL model carrying different licences on different marketplaces, and the 770's +25 % front
lateral stiffness and splitter outboard vents. Still unverifiable: the AUTOart 1:18 770 lead and the official
media-site galleries. Also an absence claim: no other games include the 770, which was only checked through wikis.
