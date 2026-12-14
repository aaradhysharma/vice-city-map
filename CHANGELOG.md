# Changelog

## v2.10.4 — 2026-12-14
New pin for the fan-spotted Key Largo house that fans link to Jason's place, from Aadi's visit on Sat Dec 12. 61 → 62 stops, 44 → 45 photos, 19 → 20 photo pins; no pins or photos removed, no pins moved.
- New pin `jason-house-key-largo` (Jason's house (fan spot), Mockingbird Road area, Sunset Point, Key Largo): light-blue stilt house with a white-railed balcony behind a white fence. Placed from the GPS on Aadi's photo, on the roadside in front of the house. Card notes that it is a private residence: view from the road only, be respectful.
- One of Aadi's photos, cropped to the house and fence so the car interior is out of frame. Resized to 1600px WebP (quality 80) with 160px and 480px thumbnails, all metadata stripped, original not committed.

## v2.10.3 — 2026-12-14
New pin for the Caribbean Club in Key Largo, from Aadi's visit on Sat Dec 12. 60 → 61 stops, 38 → 44 photos, 18 → 19 photo pins; no pins or photos removed, no pins moved.
- New pin `caribbean-club-key-largo` (Caribbean Club / The Rusty Anchor bar, 104080 Overseas Hwy, MM 104 bayside, Key Largo): waterfront bar Aadi visited Dec 12, with GTA VI-themed VI palm-logo coasters and menu cards, VI-logo drink cups, and a pink neon VI with palm silhouettes inside. Placed at the venue's listed location, which matches the GPS on Aadi's photos.
- Six of Aadi's photos: the roadside Caribbean Club sign, the waterfront pavilion, the pink neon VI beside the Christmas tree, the drink menu card, an orange drink with a VI coaster and menu, and the inside stage with the Rusty Anchor banner. Resized to 1600px WebP (quality 80) with 160px and 480px thumbnails, all metadata stripped, originals not committed.
- Map bounds already reach Key Largo (south edge 24.4), so no map limits changed.

## v2.10.2 — 2026-12-11
New pin for the Miami Dade College Vice City celebration (sources: [@MDCollege on X, Dec 9](https://x.com/MDCollege/status/2130832761074139508), [@OfficialJoelF on X, Dec 10](https://x.com/OfficialJoelF/status/2131044235667247505)). 59 → 60 stops; no pins or photos removed, no pins moved.
- New pin `mdc-wolfson-vice-city` (University of Vice City, Miami Dade College Wolfson Campus / MAGIC Center, 300 NE 2nd Ave, downtown): MDC's Vice City celebration on Wed Dec 9, with campus signs covered by "University of Vice City" and "Vice Academy of Culinary Arts" banners, GTA-inspired promo cars, live gaming and streaming, and a Vice City-inspired menu. Marked ended Dec 9; banner status afterward not confirmed.

## v2.10.1 — 2026-12-10
South Beach GTA VI ads back after Art Week (source: Joel Franco, [@OfficialJoelF on X, Dec 9](https://x.com/OfficialJoelF/status/2130739627262984208)). Status notes only: still 59 stops; no pins or photos added or removed, no pins moved.
- `muscle-beach`: Vice Beach container wrap back as of Dec 9 after the Art Basel cover period.
- `miami-beach`, `w-south-beach`, `south-pointe-beach-setup`: Vice City umbrellas reported back on South Beach Dec 9. Reported for South Beach generally; no single spot confirmed.
- `vice-beach-sign`: still covered as of Dec 9; removal set for Jan 1–15, 2027.
- Replaced the v2.10.0 "may return through Dec 31" wording on these cards so they read current.

## v2.10.0 — 2026-12-08
After Art Basel (source: Miami GTA Tours recap, Dec 7). 57 → 59 stops; no pins or photos removed, no pins moved.
- New pin `grand-theft-basel-portal` (Grand Theft Basel portal, ALUR gallery rear, 2425 N Miami Ave, Wynwood): fan-made neon-ring photo portal by Jesse Wellens' team that hands back a GTA-style photo with wanted stars. Opened 6pm Dec 1, same building as a purple VICE CITY wall. Not affiliated with Rockstar; status after Art Week unknown.
- New pin `vibes-305-car-show` (VIBES 305 Vice City car show, Wynwood Marketplace, 2250 NW 2nd Ave): VIBES 305 party with a GTA VI car show, Fri Dec 4. Marked ended Dec 4.
- Art Basel status notes (Miami Beach covered its approved GTA VI pieces Nov 29–Dec 6 under the city agreement; they may return through Dec 31):
  - `vice-beach-sign`: covered by the evening of Dec 1; removal set for Jan 1–15, 2027; no photo yet of it uncovered.
  - `muscle-beach`: Vice Beach container wrap gone by Dec 5.
  - `w-south-beach`, `miami-beach`, `south-pointe-beach-setup`: Vice City umbrellas, cabanas and beach setups gone by Dec 5.
  - `lincoln-road-vi`: Art Basel cover period noted; the sculpture was never confirmed installed.
- Skipped: DENIAL's WAS TED dumpsters in Wynwood. No public source gave an exact spot, so no pin was added.

## v2.9.6 — 2026-12-08
- Visitor stats: added Vercel Web Analytics with the `@vercel/analytics` package (v2.0.1). `<Analytics />` from `@vercel/analytics/react` is rendered once next to `<App />` in `src/main.tsx`. It adds a small script that loads deferred from `/_vercel/insights/script.js` after the page, so it does not block the map or touch gestures. No map, pin, photo or UI changes.
- Web Analytics only counts visits in aggregate (page views, visitors, country, device, referrer). It does not identify people by name. It starts collecting once Web Analytics is turned on for the project in Vercel.

## v2.9.5 — 2026-12-08
- Photo-taken dates removed everywhere: the date under the enlarged photo in a pin card's photo viewer, the pink date badge on each tile in the All photos grid (and its screen-reader label), and the date chip next to the place name in the All photos viewer. Their styles were removed too.
- The `takenOn` field was dropped from all 38 photos in the public data. check-data now fails if a photo carries `takenOn`.
- All photos order: it used to be newest-first by taken date. It now follows a fixed order list in `src/data/model.ts` that matches the v2.9.4 order, so the gallery looks the same. Photos added later go at the end, in pin and photo order.
- The pins' own event, ad and "spotted" dates (info cards, day slider, calendar) are unchanged. No pins added, removed or moved.

## v2.9.4 — 2026-12-08
- Mana Wynwood (pin `gta-vi-festival-mana`, GTA VI: The Festival): two more of Aadi's late-night festival shots, both frame grabs from his Nov 22, about 2:08am video of the main stage (geotag about 550 m from the pin; the pin was not moved). Added after the three existing photos, in this order: the main stage screen reading "Thank You Miami" between the Rockstar R side screens (the bottom of the frame with the crowd was cropped off), and the illuminated VI palm-logo signs above the stage rig (no people). Resized to 1600px WebP (quality 80) with 160px and 480px thumbnails, all metadata stripped, original not committed. No pins added, removed or moved.

## v2.9.3 — 2026-12-08
- Hotel Y (pin `w-south-beach`): Aadi's 4:10pm Nov 26 shot of the martini-glass and pink hibiscus Hotel Y wrap on the tower is now the pin's first, lead photo. It is the photo shown in the pin's blip. The 4:06pm tower shot and the beach hut photo stay on the pin, in that order after it. Resized to 1600px WebP (quality 80) with 160px and 480px thumbnails, all metadata stripped, original not committed. No pins added, removed or moved.

## v2.9.2 — 2026-12-08
- Hotel Y photos (pin `w-south-beach`, the former W South Beach at 2201 Collins Ave): two of Aadi's Nov 26 photos. A beach hut with the pink VI palm logo, chairs and umbrellas on the sand (3:49pm; the right edge was cropped to leave out a passer-by), and the giant Hotel Y wrap on the tower with the martini glass and "Why stay anywhere else?" (4:06pm). The tower shot's geotag is about 380 m from the pin, but it clearly shows the Hotel Y banner, so it went on this pin.
- Airport billboard (pin `mia-central-garden`, Vice City at MIA): Aadi's Dec 6, 4:47am night shot through a car windshield of a large GTA VI billboard on a building by the terminal, about 220 m from this existing MIA pin.
- All files resized to 1600px WebP (quality 80) with 160px and 480px thumbnails, and all metadata stripped. No originals committed. No pins added, removed or moved.

## v2.9.1 — 2026-12-08
- All photos: a pink ALL PHOTOS button (with the photo count) sits in the top bar next to the logo (top-left under the day slider on phones). It opens a full-screen grid of all 32 of Aadi's photos, newest first, each with its date and caption. Tap a photo for a big viewer: swipe left and right (native scroll-snap, so it is smooth on phones), arrow keys and buttons on desktop, a counter, and a SHOW ON MAP button that closes the gallery and flies to that photo's pin with its info card open (it also resets the day slider so the pin is visible). The phone Back button steps viewer → grid → map instead of leaving the site.
- Grid and viewer use the small thumbnails from v2.9.0 and load the full photo only for the one on screen and its neighbours.
- No pins, coordinates or photos were changed.

## v2.9.0 — 2026-12-08
Phone smoothness. Measured in headless Chrome with a 390×844 phone viewport, 4× CPU slowdown, fast-4G network and software WebGL (so a real phone's GPU should do better); same scripted gestures before and after.
- Photo blips and strips no longer download the full 1600px photos. Small copies (160px for blips, 480px for strips) live in `public/photos/thumbs/`; `scripts/make_thumbs.py` makes them and the data check requires them. First load went from 5.2 MB to 1.9 MB (photos 3.4 MB → 76 KB) and the map tiles finished in ~15 s instead of ~31 s, because the photos were starving the tile requests.
- One-finger pan: the vector map is no longer redrawn on every touchmove. The drawn canvas slides with the map and is only redrawn when the view nears the edge of a wider drawn margin (and when the gesture ends). Phones also render at a pixel ratio of at most 1.5. Pan went from ~37 to ~56 frames per second, with script time per pan down from 344 ms to 76 ms.
- Pinch zoom: the vector map redraws about every 90 ms during a pinch and the last drawn canvas is scaled in between so it stays under the pins (~34 → ~44 fps zooming in, ~31 → ~39 zooming out).
- Bottom sheet: drag the handle for three stops (peek, half, full) with fling and snap; tap still toggles. It moves with a transform, so dragging or opening it causes no layout work (was ~32 ms of layout and 18 fps on open, now none and ~52 fps), and it no longer re-fits or moves the map. The list scrolls inside the sheet without dragging it, and the map above stays pannable at half height.
- Blur-behind removed from the panel and map buttons (it re-blurred over the moving map every frame); off-screen list rows skip layout and paint; page overscroll bounce and double-tap delay are off.
- Tap targets on phones are now at least 44px (zoom, All stops, My photos, Legend, sheet handle, legend rows), re-spaced down the right edge.
- My photos is still the default, the palette and look are unchanged, and no pins or coordinates were touched.

## v2.8.1 — 2026-12-07
- List panel footer removed (mobile and desktop): the "Marketing and parody prototypes…" line, the duplicate "Marketing + parody IRL prototypes only…" paragraph and the "v2.8.0 · Dates use Miami time · Map: OpenFreeMap © OpenMapTiles, OpenStreetMap" line are gone from the bottom of the list. No copy of that text is left in the panel.
- Map credit: the required OpenFreeMap / © OpenMapTiles / © OpenStreetMap credit is now a small ⓘ button in a map corner, collapsed by default. Tap it to read the credit; tap again, tap elsewhere or press Esc to close it. On mobile it sits bottom-left just above the collapsed list sheet (hidden while the sheet is open); on desktop it sits in the bottom-right corner below the day slider.
- No pins, coordinates, photos, colors or filters changed.

## v2.8.0 — 2026-12-07
- GTA VI map palette: the basemap is now a custom vector map (OpenFreeMap tiles, keyless, drawn with MapLibre GL under the Leaflet pins) styled to match the look of the in-game pause map instead of a tinted street map. Day palette (default): grey-lilac ground #AAB4BC, pale lilac streets #CECFD8, cream interstates #EFE6C8, steel-blue buildings #96AAC4 / #7A94BA, cyan water #38ACCC with a darker bank line #0088A8, green parks #6CA48C, grey condensed capital place names. Colours follow public measurements of the in-game map; beach, rail and label tones are our own picks.
- Night map: an optional "Night map" switch in the legend (remembered on this device) uses the in-game night look: navy ground #101433, indigo streets #484A82, indigo-blue water #2E3170, slate buildings #404C78, deep-teal parks #0B4A46. Day stays the default so the map is not gloomy.
- UI to match: dark translucent navy panels (#212231) with white text, Barlow Condensed capitals and Inter body text (both bundled), pink accent #FB74A5 for the selected stop, tabs and the SET WAYPOINT button, cyan #37D6E6 for the selected-stop dashed ring and card kicker, and a pale highlight bar for the selected row.
- Blips: white rounded tiles with a dark outline and a small pointer (coloured glyph per category) instead of coloured discs. Selected pin turns pink with a dashed cyan ring and the bobbing waypoint arrow. Camera badge on photo pins stays.
- Attribution: "OpenFreeMap © OpenMapTiles Data from OpenStreetMap" (plus Leaflet on desktop). Esri tiles and the old atlas tint are gone. No API keys. The map code loads as its own chunk, so the stop list and panel show first.
- My photos is now the default view: the map opens showing only the 17 pins that have Aadi's photos (camera-badged). Tap All stops (or turn My photos off) to see all 57. Nothing is removed; this is only the opening filter.
- No pins, coordinates, photos, the day slider or the legend filter were changed.

## v2.7.1 — 2026-12-07
- Mobile map credit: the Leaflet/Esri attribution no longer floats mid-screen. It is a single tiny, semi-transparent line ("Leaflet | Tiles © Esri") tucked in the bottom-left corner just above the sheet. The long Esri source list was what made it wrap into a block; the license credit is kept. When the stop list is open, the floating line hides and the same credit stays in the sheet footer.
- Day slider: still opens on the latest pin date (Dec 5), not calendar today (Dec 7). That is intentional — the slider is a timeline of when pins were added, and no pin has been added since Dec 5.

## v2.7.0 — 2026-12-07
- Game-map blips: pins are now round GTA-style blips (coloured disc, white glyph, thin dark outline and white halo). One colour and one clear glyph per category: basketball (arena), stadium bowl, palette (art), billboard (ads), umbrella (beach), bed (hotel), ticket (event), airship (blimp), car, music note (club), fork and knife (food and drink), flag (landmark), shopping bag (shop). Pins with photos keep a small camera badge; My photos mode shows a photo thumbnail in the blip. The selected blip gets a pulsing ring and a bobbing waypoint arrow.
- Pause-menu legend: a dark-pink/teal legend panel (Bebas Neue, bundled) lists every category with its blip and count, and doubles as the category filter (tap again or "All blips" to clear). On mobile it collapses to a small LEGEND button under My photos. The old chip row is gone from the list sheet, which leaves more room to explore.
- Info card: the pin sheet is now a game-style card with a bold title (parody name), the real spot under it, a status chip (event today, upcoming date, past event, or spotted date), a photo-count chip, the photo strip, and a SET WAYPOINT button that opens Google Maps directions. Status is worked out from each pin's dated events; no pins are removed.
- Atlas basemap: the Esri street tiles (keyless, attribution kept) now get a warm tint so the map reads like a printed game atlas: sandy land, teal water, soft orange roads. It stays bright. CARTO's raster tiles were tried and dropped because they now need an API key.
- VICE CITY IRL logotype: compact pink-to-orange script with an IRL tag sits in the top corner (next to the day slider on mobile).
- Pause-menu look for the list sheet: Bebas Neue headings, pink-to-orange accents and a pink frame. Mark label is now Mark 3. Fraunces is no longer loaded.

## v2.6.1 — 2026-12-07
- Photo mode: a "My photos" toggle (camera icon + label) sits under All stops on the map. Turn it on to show only the pins that have Aadi's photos; turn it off and every pin is back. Photo-mode pins use a thumbnail of the first shot plus a small camera badge. The day slider still applies, and category chips still narrow the list (their counts switch to photo-pin counts while the mode is on). A short note in the panel explains this. "All stops" turns the mode off. No pins were moved or removed.

## v2.6.0 — 2026-12-07
- Photos: Aadi's own on-the-ground photos from Oct 24 – Dec 6 now sit on the pins where they were taken (32 photos, resized, with all location and camera data stripped before upload). Pins with photos: Kaseya Center (3), Juice Loose + Macca & Friends billboards (3), Shoreline / Bayfront (4), NINE1NINE (3), Panther Coffee (1), GTA VI: The Festival at Mana Wynwood (3), Vice Beach sign (2), Vice Beach Muscle Beach (1), Goodyear blimp base (1), Vice City at MIA (1).
- New pins from those photos: Vice City Manatees LED screen (Oct 24), VI palm-logo wall mural in Brickell (Oct 31), Vice City painted storefront downtown (Oct 31), Vice City neon bar (Nov 22), Vice City beach stand & chairs at South of Fifth (Nov 26), Pink-stripe classic Cadillac on Ocean Dr (Nov 26), Welcome to Vice City facade on Collins Ave (Dec 5). 57 stops.
- Photo gallery UI: pins with photos show a thumbnail strip above "What's here" (swipe sideways); tap a thumbnail to enlarge, then use the arrows or swipe-free prev/next buttons, tap outside or press Esc to close. Works on mobile and keeps the map and small day slider unchanged.
- Policy: pins are never removed, even when an ad comes down or an event ends; they stay and get a status note instead. The data check now guards this.
- Data check rewritten to stay in sync with the data (it was pinned to the old 43-stop list).

## v2.5.11 — 2026-11-25
- New pin: Vice City Records pop-up (Sweat Annex at Sweat Records, 5505 NE 2nd Ave) — "Grand Theft Auto VI: The Album" pop-up with vinyl/CDs, merch, photo art installations; ran Nov 20–22, returns Nov 27 (10am–5pm), Nov 28 (noon–7pm), Nov 29 (noon–5pm).
- NINE1NINE pin: takeover continues through Dec 6, Art Week events Nov 30–Dec 3.
- Blimp notes: Goodyear's schedule reportedly no longer lists Nov 18/Nov 29 Miami dates (unconfirmed; goodyear.com schedule page didn't render for a check).

## v2.5.10 — 2026-11-23
- New pin: GTA VI Live at Miami Worldcenter (Kanel Joseph public play session, listed Nov 20–23; final day Mon Nov 23).

## v2.5.9 — 2026-11-18
- New pin: Welcome to Vice City launch party at Clevelander South Beach, Thu Nov 19, 5–10pm, free, 21+, registration online.
- Kaseya Center event note: removed blimp mention (Goodyear dropped the Nov 18 date from its schedule).

## v2.5.8 — 2026-11-12
- New pin: GTA VI: The Festival at Mana Wynwood (2550 NW 2nd Ave), Sat Nov 21 — Rockstar launch festival; ticket lottery closed Nov 10, tickets via DICE, ages 17+.
- Kaseya Center pin: Nov 18 A Night in Vice City notes (Nike x Cactus Jack uniforms, one-night court, apparel at HEAT Store).

## v2.5.7 — 2026-11-08
- MIA pin: terminal ads photographed Nov 6 — Welcome to Vice City corridor mural, Macca & Friends poster, and Zenith Gym poster (likely a check-in area; terminal not named).
- Homestead blimp note: Cup Series championship race Sun Nov 8, 3pm ET.


## v2.5.6 — 2026-11-05
- Vice Beach sign at Lummus Park confirmed installed (pink ~34 ft letters finished Nov 4).
- PortMiami pin renamed Port Vice City after hangar Welcome banner spotted Nov 4.
- NINE1NINE (E11EVEN) upgraded to a month-long takeover Nov 6–Dec 6, Flo Rida opening night + Nov 20 launch party.
- Shoreline / Bayside pin notes Pier VI sign, themed wheel lighting, and Vice City jet ski.
- New pin: Zenith Gym (BOXR Gym, 1310 NE 1st Ave) — in-game gym takeover, first seen Nov 3.
- New pin: Jason & Lucia cover-art billboard by I-95 (14 SW 2nd Ave), first seen Nov 2.
- New pin: Enriqueta's Vice City Cuban special (186 NE 29th St), first seen Nov 4.

## v2.5.5 — 2026-11-04
- Club Space pin renamed to The Vault (its reported Vice City name) with the reported Nov 20–22 launch weekend.

## v2.5.4 — 2026-11-02
- Marker icons are now emoji on white pin heads with a coloured ring (🪩 club, 🍽️ restaurant, 🎈 blimp, 🪧 ads…), replacing thin line glyphs that were hard to read.
- Filter chips show their icon; the legend shows an icon per category.
- `.gitignore` covers `.env*`, `.vercel` and deploy/handoff artifacts.

## v2.5.3 — 2026-11-01
- Added Juice Loose + Macca & Friends billboards at the Kaseya Center parking lot (43 stops).

## v2.5.2 — 2026-11-01
- NINE1NINE pin: Nov 6 E11EVEN Vice City night with Flo Rida.
- Hotel Y facade window moved to Nov 1–3; Muscle Beach lifeguard stands repainted.

## v2.5.1 — 2026-10-29
- Timeline moved into a compact floating day slider (top-left on mobile, bottom-right on desktop); mobile sheet collapsed by default.

## v2.5.0 — 2026-10-29
- Added Watson Island VICE CITY sign, MIA Central Garden lights, PortMiami cranes + utility box wraps, VI chairs on The Underline (42 stops).

## v2.4.0 — 2026-10-28
- "Timeline by day" slider: scrub to see pins added on or before each day.

## v2.0.0 – v2.3.x — 2026-10-26 to 2026-10-27
- Mark 2 map rebuild (Vite + React + Leaflet) with category filters, blimp schedule and stop list.
- Added Vice Beach sign and Muscle Beach (Lummus Park), Lincoln Rd VI sculpture, Vice City Bean, Panther Coffee VI window, Burger Shot pop-ups, Sanguich Vice City Special, Clevelander (Ocean View Hotel), Zak the Baker (Stock 305), Kaseya Burger Shot/Cluckin' Bell sections.
