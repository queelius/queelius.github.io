---
title: "Crown Sea Physics and Living Portolan Charts"
url: "https://metafunctor.com/borrowed-stars/crown-sea-waves-and-portolan-charts/"
section: "borrowed-stars"
date: "2026-11-29"
description: "Treating the ocean as a continuous SeaField coupled to ship roll, heave, and wave surfing, navigating without a GPS minimap, and baking cached 256px Marching-Squares Portolan charts in Borrowed Stars."
tags:
  - "borrowed-stars"
  - "game-dev"
  - "graphics"
  - "canvas"
  - "simulation"
  - "cartography"
  - "procedural-generation"
---

# Crown Sea Physics and Living Portolan Charts

November 29, 2026
Alexander Richard Towell
8 min read
[borrowed-stars](/tags/borrowed-stars/)
[game-dev](/tags/game-dev/)
[graphics](/tags/graphics/)
[canvas](/tags/canvas/)
[simulation](/tags/simulation/)
[cartography](/tags/cartography/)
[procedural-generation](/tags/procedural-generation/)
![Living Portolan Chart mode showing the Crown Sea in parchment view with Marching-Squares coastlines, Trade Winds, and Tidal Channels](/images/borrowed-stars/portolan-chart.webp)
Pressing T transitions smoothly from live deck gameplay into the 4x Living Portolan Chart with Marching-Squares vector coastlines, currents, and port trade telemetry.

Most 2D RPGs treat the ocean as a blue floor with a speed multiplier. You tile an animated water sprite, move a ship across it at constant velocity, and add a fast-travel menu because crossings feel like dead time.

In *Borrowed Stars*, the Crown Sea connects Windward Harbor, Vesperhold Grand Harbor, Cinder Spire Isle, and the eastern anchorages. If open water feels flat, half the world feels flat. Rather than wiring waves, tides, weather, and map overlays as separate visual tricks, I modeled the sea as one continuous field sampled by both server physics and client rendering, paired with diegetic optical instruments and a cached cartographic chart lens for 4x voyages.

## The ocean as a continuous field (`SeaField`)

The core abstraction lives in `src/anima/world/sea_field.py`. `SeaField.sample(x, y, t)` evaluates a pure, $O(1)$ function of world coordinates and time and returns an immutable `SeaSample`:

- **Depth band** (`land`, `shallow`, `open`, `deep`) from bathymetry, scaling swell energy ($0.0, 0.25, 0.75, 1.0$).

- **Wind vector** $\mathbf{w}$ in shared compass coordinates ($+x$ East, $+y$ South, $0^\circ$ North), combining regional weather with authored `SailingProfile` trade corridors like *The Wool Road*.

- **Current vector** $\mathbf{c}$, summing tidal channels, overfall streams (*Bellbank Rip*, *Dragon Sounding*), and active `VortexZone` whirlpools (*Drowned Bell Maelstrom*, *Brineknife Eddy*) modulated by tide phase.

- **Drifting sea-fog banks**, evaluated from deterministic advected trigonometric noise moving downwind at $14\text{ px/s}$ so ships sail through moving fog patches instead of a flat screen tint.

Two physical couplings fall directly out of $\mathbf{w}$ and $\mathbf{c}$. When current runs against wind ($\hat{\mathbf{w}} \cdot \hat{\mathbf{c}} < 0$), waves pile up and steepen via an opposing-current factor:

$$f_{\text{opp}} = 1 + 1.2 \cdot \max\!\left(0,\; -\frac{\mathbf{w} \cdot \mathbf{c}}{\|\mathbf{w}\|\,\|\mathbf{c}\|}\right) \cdot \min\!\left(1,\; \frac{\|\mathbf{c}\|}{36}\right) \in [1.0,\; 2.2]$$

Base swell $S_{\text{base}}$ (wind fetch, authored overfall swell, storm surge, and depth scaling) is then multiplied by $f_{\text{opp}}$ and damped by nearby Pelagic Lanternback calm $L \in [0, 1]$:

$$S_{\text{eff}} = S_{\text{base}} \cdot f_{\text{opp}} \cdot (1 - 0.72\,L)$$

Wave steepness sharpens further in shoals ($1.15\times$ pitch multiplier). That single scalar chain drives wave spawning, hull strain, and rendered chop from the same numbers.

![The Tern underway off Tern Wharf in clear weather with First Mate Iona hailing and the open-sea Helm Bar visible](/images/borrowed-stars/aethermoor-underway.webp)
*The Tern* clearing Tern Wharf in fair spring weather: First Mate Iona on deck, the diegetic action strip with the Ship's Bell, and the unified open-sea Helm Bar at bottom-left.

### Coupling waves to hull motion and wave-surfing propulsion

A wave passing under a stationary sprite looks fake. Active ocean rollers and rogue waves therefore drive both client hydrodynamics and server displacement.

On the client (`src/anima/web/static/ferry.mjs`), `sampleActiveWaveMotion` projects the ship into each wave’s local frame $(\text{along}, \text{across})$ and evaluates an asymmetric height profile $h(\text{along})$ (steep front face, leading trough, broader backslope) and slope $s = dh/d(\text{along})$. Given the angle $\Delta\theta$ between wave travel and ship bearing, the slope decomposes into beam roll and bow-stern pitch:

$$\text{roll} \propto \sin(\Delta\theta)\,s, \qquad \text{pitch} \propto \cos(\Delta\theta)\,s$$

Positive $h$ lifts the hull upward (`bob`), the combined tilt heels the vessel (`roll`, clamped to $\pm 0.36\text{ rad}$), and steep crossings trigger bow-splash bursts.

On the server (`src/anima/world/rogue_waves.py`), `compute_wave_surfing_push` feeds real swept water displacement into `Ferries` using the alignment $\alpha = \hat{\mathbf{b}} \cdot \hat{\mathbf{f}}$ between ship bow and wave propagation:

- **Stern surfing ($\alpha \ge 0.35$):** riding down a roller’s front face blends 75% wave direction with 25% bow heading so helm inputs steer the surf line, scaled by sail trim and hull agility.

- **Head-on cresting ($\alpha \le -0.35$):** climbing the oncoming face adds modest resistance ($0.16\times$ wave speed), followed by a downhill `crest_surge` along the bow after clearing the peak.

- **Beam-on ($\lvert\alpha\rvert < 0.35$):** catching a roller broadside shoves the hull laterally in `beam_leeway`.

Aggregate push caps at $115\text{ px/s}$ so wave trains stay controllable, and cleanly cresting a rogue wave adds a decaying 2.4 to 2.8 second post-crest glide.

![The Tern riding heavy storm chop and whitecap rollers near Tern Wharf while Vela hails from the pier](/images/borrowed-stars/aethermoor-open-sea.webp)
The same harbor approach during a spring storm: `SeaField` swell and steepness drive whitecap rollers across the channel while Vela calls out from Tern Wharf.

## Navigation without a GPS minimap

When a minimap prints a glowing arrow over every objective, players stop looking at the water. Situational awareness in *Borrowed Stars* comes from deck instruments instead:

- **Mast Spyglass (`world-optics.mjs`):** climbing to the crow’s nest opens a $320 \times 200$ integer-pixel `ImageData` horizon scanline projection inspired by SNES Mode-7, with $2 \times 2$ Bayer dithering and zero WebGL. You scan the horizon for harbors, ships, maelstroms, and leviathan spouts, then mark a bearing onto your chart.

- **Brass Sextant (`tactile-sky.mjs`):** an integer-pixel astronomy instrument with a knurled focus bezel along the rim for focusing stars and taking celestial sights.

- **Ship’s Bell and Lanternback resonance (`marine_entities.py`, `whaling.py`):** underwater creatures render from `WhaleQuarry.surface_depth` across three bands: deep indigo silhouettes with 1 to 2 px dorsal starlight specks (`> 0.65`), dithered mid-depth sprites with coiling tentacle shadows (`0.30` to `0.65`), and surfacing whitecap collars (`< 0.30`). Baitfish shoals bolt outward whenever a large predator passes within $140\text{ px}$. Ringing the mounted `watch_bell` emits `Stimulus(kind="bell", modality="audio", radius_px=720)` on `StimulusBus`. Answering a *Singing Lanternback* earns an escort whose wake feeds $L > 0$ into `SeaField` (calming up to 72% of swell) and triggers a resonant Chorus Surge that forces lurking *Reef Krakens* and *Pale Maws* out of deep dives so they roll exposed at the surface.

- **Unified open-sea Helm Bar:** sail trim (`Furled`, `Reefed`, `Full`), tide phase, hull and wave strain, port/starboard broadsides (`Round`, `Chain`, `Grape`), Spyglass, and helm options now live in one compact bottom-left dock bar so the sea stays clear.

## The Living Portolan Chart (`T` mode)

Pressing `T` (or clicking `Chart`) runs a 320 ms smoothstep crossfade into the $4\times$ fast-travel **Living Portolan Chart** (`src/anima/web/static/portolan-chart.mjs`), complete with `1x`, `2x`, and `4x` pace controls and live encounter interrupts (`Step In` or `Resume 4x`).

The first prototype softened world tiles on the fly using Canvas `ctx.filter` blur shaders. Per-frame blur tanked frame rates on zoomed-out viewports and smeared crisp pixel islands into muddy gray gradients.

Replacing it took a one-time tile baker (`getCartographicTile`) cached in two `WeakMap`s keyed by the source `Image` object (day illuminated vellum and night midnight astrolabe):

1. **Preserve full $256 \times 256$ overview resolution.** Earlier builds downscaled $256\text{ px}$ travel tiles to $64\text{ px}$ before upscaling, which looked blocky. Keeping $256 \times 256$ caps one-time baking under ~3 ms per tile while staying sharp.

2. **Strict 6-tone terrain posterization.** `classifyTerrainPixel` maps RGB pixels into `DEEP_SEA`, `SHOAL_SEA`, `SAND_ROAD`, `PLAINS`, `WOODS`, or `STONE_TOWN`, using strict blue/cyan chroma predicates so cool grey cliffs and dark tree shadows never read as inland lakes.

3. **Border-safe smoothing and shoal bands.** Two interior-only $3 \times 3$ majority passes erase grass grain while leaving tile-border pixels untouched so adjacent tiles meet seamlessly. Deep water within 3 px of land becomes a celadon shoal band.

4. **Marching-Squares vector coastlines.** `buildContourSegments` runs a 16-case Marching Squares pass over the land mask (clamping samples at tile edges so contours join across seams), stroking a 3.2 px shallow-water halo and a 1.25 px sepia (or night-silver) coastline, plus lighter contours around dense woods.

After that one-time bake into an `OffscreenCanvas`, every frame is a single `ctx.drawImage()` call with zero blur shaders.

On top of the parchment tiles, the chart draws live simulation telemetry using reused module-level scratch collections to avoid per-frame allocations:

- **Cartographic framing:** compass rose, rhumb lines, sparse woodblock sea hatches, and a dead-reckoning course trail (up to 56 points).

- **Hydrology and sea hazards:** Trade Wind banners (*The Wool Road*), Tidal Channels (*Windward Narrows*), named Overfalls (*Bellbank Rip*, *Dragon Sounding*), and live “Here Be Dragons” marginalia for *The Pale Maw*, *The Brineknife*, and *Singing Lanternbacks*.

- **Saffron Charter trade telemetry (`trade_economy.py`):** Vesperhold Grand Harbor runs 14 authored vessels (including *The Waxwing Packet*, *The Barley Moon*, *The Seven Scales*, *The Reedglass Runner*, and *The Far Lantern*) tied to a headless trade economy with 48-day seasonal curves, Brineknife raid pressure, and false-flag tariff rules. Harbor pins on the chart display live tariff rates and red scarcity badges (like `! Low Cloth (4/8) · Herring ↓ · Cloth ↑ · 8%` over Windward Harbor), letting you plan trade legs right from the atlas.

## Performance and simulation limits

The maritime stack holds 30 Hz on the server, though several real limits remain:

- **`SeaField` is an analytic point sampler rather than a fluid PDE solver.** Evaluating wind, current, vortices, and depth in $O(1)$ means waves do not diffract around breakwaters or reflect off stone quays.

- **RGB posterization on overview tiles is an interim heuristic.** `classifyTerrainPixel` works cleanly for Aethermoor’s current palette, yet a future biome with slate-blue masonry or teal foliage could trip the water predicate. Baking charts directly from authoritative semantic terrain tile data (zero `getImageData` color heuristics) is the cleaner long-term path.

- **Snapshot and fleet overhead dominate Aethermoor ticks.** On the full continuous surface, shipping loops and serialized chart snapshots take the largest share of server tick time, and underwater creatures still partially bypass land A* navigation when `MarineEntityManager` overwrites `BehaviorAgent` poses.

Even with those shortcuts, putting wind, currents, swell, Lanternback calm, and steepness behind one continuous field paid off. Every nautical feature compounds through the same math, and pairing physical deck motion with a live Portolan atlas turns open-sea crossings into something worth playing.
