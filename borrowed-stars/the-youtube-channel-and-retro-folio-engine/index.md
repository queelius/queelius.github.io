---
title: "The Borrowed Stars YouTube Channel and Retro Folio Engine"
url: "https://metafunctor.com/borrowed-stars/the-youtube-channel-and-retro-folio-engine/"
section: "borrowed-stars"
date: "2026-12-06"
description: "Building an Illuminated Retro Pixel Picture-Book pipeline to compile Aethermoor's canon lore into narrated 1080p episodes for the upcoming Borrowed Stars YouTube channel."
tags:
  - "borrowed-stars"
  - "youtube"
  - "pixel-art"
  - "tts"
  - "ffmpeg"
  - "muse"
  - "playwright"
---

# The Borrowed Stars YouTube Channel and Retro Folio Engine

[How this changed · Why Muse kept batches and Rackmutt let them go](/dark-matter/one-queue/)

December 6, 2026
Alexander Richard Towell
7 min read
[borrowed-stars](/tags/borrowed-stars/)
[youtube](/tags/youtube/)
[pixel-art](/tags/pixel-art/)
[tts](/tags/tts/)
[ffmpeg](/tags/ffmpeg/)
[muse](/tags/muse/)
[playwright](/tags/playwright/)
![Borrowed Stars YouTube channel banner depicting the Crown Sea, lighthouse observatory, distant spire, and five stars](/images/borrowed-stars/youtube-banner-crown-sea.webp)
Channel artwork for the upcoming Borrowed Stars YouTube channel: five stars over the Crown Sea between the coastal observatory and Meridian Pillar.

Building an RPG in public has an awkward pacing problem. The full campaign takes a long time to finish, and almost nobody wants to read a fifty-page world bible in raw Markdown while waiting for a playable build. At the same time, spinning up a separate marketing pipeline that invents new lore or drifts visually from the actual game is a quick way to burn time on throwaway work.

My answer is a dedicated **Borrowed Stars** YouTube channel (*Chronicles of Aethermoor*) built on one structural constraint: **Author Once, Play Both**. Instead of treating lore videos as separate promotional artifacts, the same canonical Markdown chapters, 28-glyph Soliaric catalog, modular pixel portraits, and `480x270` plates compile into two targets: optional 1 to 3 minute animated **Illuminated Folios** sitting on shelves inside Vesperhold’s Grand Archive in-game, and extended 1080p narrated documentaries for YouTube.

I am announcing the channel now while the rendering, mixing, and publishing pipeline is tested, even though Episode 1 has not been uploaded yet. Here is how the stack works, what failed during visual tests, and what remains before launch.

## Why a retro pixel picture-book won over video diffusion

Early on, I ran an A/B test comparing two very different formats for Aethermoor lore episodes: AI-painted realistic character portraits animated with video diffusion versus a strict 16-bit **Illuminated Retro Pixel Picture-Book** built out of the game’s own visual grammar.

The realistic diffusion cuts lost immediately. Realistic faces looked uncanny next to a top-down pixel RPG, introduced jarring style drift between shots, and ate forty-five minutes of GPU render time per short clip just to produce subtle artifacts around eyes and hands. The retro picture-book matched the running game pixel for pixel, stayed legible at phone screen sizes, and rendered fast on CPU with Python, Pillow, and FFmpeg. I deleted the video-diffusion and realistic-portrait experiments and committed the entire `youtube/` studio to one shared format.

## The Illuminated Retro Folio renderer (`retro_folio.py`)

Pixel art falls apart the moment you introduce **mixels**: mixed pixel densities caused by fractional scaling, anti-aliased vector text floating over chunky tiles, or sub-pixel camera pans. To guarantee zero mixels from first frame to final H.264 encode, `retro_folio.py` composites the entire scene on a native **`480x270`** virtual canvas (48-color retro plates, integer-quantized camera drift, pixel starfields, drifting sea mist, and `12x12` Soliaric glyphs) and upscales the finished frame once at the end by exact `4x` nearest-neighbor to **`1920x1080`**.

![Native 480x270 48-color pixel plate of the Uncounted Sixth Star showing five stars in the sky, five in a basalt tidepool, a distant spire on the horizon, and a sixth light burning on wet coastal stone](/images/borrowed-stars/retro-folio-sixth-star.webp)
Native 480x270 48-color plate for the Episode 1 cold open: five charted stars reflected in a carved basalt tidepool, the distant spire on the horizon, and an uncounted sixth light burning on wet coastal stone.

Four small craft details keep the `480x270` canvas feeling alive without breaking the 16-bit illusion:

1. **4-step SNES `step-fade` transitions.** Smooth modern cross-dissolves look muddy over dithered palettes. Transitions quantize brightness in four discrete steps (`round(brightness * 4) / 4`) against midnight (`#050914`), matching the palette ramps of classic console hardware.

2. **Audio-RMS `64x64` modular pixel busts.** When witnesses speak, their busts are composed directly from the game’s modular portrait layers (`assets/portraits/modular/`). A per-frame RMS amplitude envelope computed from each line’s WAV file drives a subtle `1 px` speaking cadence and warm brass rim highlight. When two witnesses argue across the frame, the left speaker faces right and the right speaker flips horizontally (`flip_x`) so their eyelines actually meet.

3. **Slim narrator caption strip.** On narrator-only establishing plates (with no character bust), captions sit in a slim lower strip (`y=214..260` on the `480x270` grid) so foreground landmarks like the tidepool and sixth star stay unobstructed.

4. **In-frame animated archive folios.** Diegetic documents render directly over the upper canvas: a Crownspire rag-paper proof-sheet with a wax seal and animated crimson censor strikeout, or a Vesperhold indigo refraction ledger highlighting `4.2 arc-minutes` of measured parallax.

### Spatial 3-bus `-14 LUFS` audio with interrupt overlaps

Monotone solo narration wears thin after two minutes. Because Aethermoor’s world bible is built around contradicting witnesses, the audio engine in `retro_folio.py` is designed for multi-voice drama rather than single-track reading.

Every script compiles into a millisecond dialogue schedule feeding a 3-bus FFmpeg filtergraph:

- **Bus 1 (Spatial voices):** Each speaker gets a room-acoustics chain (`studio_dry`, `synod_vault`, `observatory_dome`, or `wet_deck`) and constant-power stereo panning: dry center (`pan=0.0`) for the narrator, opposing left (`-0.26`) and right (`+0.26`) for debating witnesses. Lines also support **negative overlap offsets** (`-220 ms` or `-180 ms`) so one witness can cut another off mid-breath instead of waiting in turn-based silence.

- **Bus 2 (Low drone / music):** Sidechain-compressed by the voice bus (`threshold=0.02`, `ratio=6`) so the bed ducks under speech and swells into pauses.

- **Bus 3 (Foley):** Coastal wind, tide, or room air mixed underneath.

All three buses sum through `loudnorm=I=-14:TP=-1.0:LRA=11` with a limiter to hit YouTube’s `-14 LUFS` target cleanly.

## Voice casting and empirical TTS pronunciation hygiene

Voice synthesis runs locally through [Muse](https://github.com/queelius/muse) using `Qwen3-TTS-12Hz-0.6B-Base` and cloned voice profiles exported read-only (`export_voices.py`, drawing from 47 saved voices). After testing several candidates by ear, I locked the lead narrator to **`narrator_winter_baritone_slow`**, which settles naturally into a measured 110 to 118 WPM documentary cadence without needing artificial time-stretching.

Listening closely to real neural TTS renders turned up a practical lesson that broke my original lexicon assumptions. Early on, `lore/11_timeline_and_lexicon.md` used dictionary-style hyphenated respellings (`Meh-rid-ee-an Pil-lar`, `Krown-spire`, `Soh-lis`, `Ayther-moor`). `Qwen3-TTS` hated them. Every hyphen triggered a micro-pause or stumbled cadence.

The fix was empirical: leave ordinary English names untouched (`Crownspire`, `Meridian Pillar`, `Master Solis`) and restrict the canonical **93-term pronunciation lexicon** to smooth, unhyphenated English phonetic overrides verified by ear (`Aethermoor` -> `Ethermore`, `Soliaric` -> `Soleearic`, `Telos` -> `Tellos`, `Quay` -> `Key`). Short Soliaric roots that collide with common lowercase English words (`or`, `mar`, `pal`, `sol`) are only respelled when capitalized or inside hyphenated Soliaric compounds.

## Zero-mixel gameplay B-roll, thumbnails, and Episode 1

Before anything reaches `retro_folio.py`, `tools/lore_editions.py compile-youtube` parses the episode Markdown script into clean narration text, lexicon-respelled TTS text, and a beat-by-beat `storyboard.json`. From there, `video_prep.py` handles asset pre-baking:

- Exports canonical wiki SVG diagrams and integer-scaled `12x12` Soliaric glyph ribbon PNGs directly from `content/lore/astralic_glyphs.yaml`.

- Generates canonical `.srt` subtitles (so YouTube auto-captions never mangle *Soliaric* or *Vesperhold*) and `00:00` chapter lists.

- Captures **zero-mixel 16-bit gameplay B-roll** directly from the live Anima engine via headless Playwright (`video_prep.py capture-broll`). It opens the local sandbox at an exact `480x270` viewport (`device_scale_factor=1`), injects CSS to hide HUD chrome and dev bars, grabs frame sequences, and scales `4x` nearest-neighbor to `1920x1080`. The helper explicitly refuses any output size that is not an exact integer multiple of the capture viewport.

For click-through testing, `thumbnails.py` generates three `1280x720` (`< 2 MiB`) Test & Compare thumbnail variants from the locked plates plus a **`160x90` mobile feed QA sheet** with simulated YouTube duration badges to check legibility at phone size.

All of this feeds **Episode 1: *The Day the Sun Cooled*** (`lore/editions/youtube/ep01_the_day_the_sun_cooled.md`): 1,172 words across six segments, validated with zero Kill-List leaks, targeting ~10:30 at 110 WPM. Its **44-second cold open** sets a wooden harbor bucket beside a low-tide pool: five charted stars rock with the brine, while a sixth pale-gold point burns on wet coastal slate beneath empty sky without moving an inch.

## Safe multi-channel publishing and honest status

Uploading through the YouTube Data API v3 carries a real operational footgun if you already maintain another channel on the same workstation: accidentally refreshing or reusing the wrong OAuth token can push a draft to the wrong channel.

`publish.py` treats channel isolation as a hard invariant. It stores its own `0o600` OAuth token under `~/.config/borrowed-stars/youtube-token.json`, explicitly refuses to read or overwrite any sibling channel’s token path, and pins the authenticated channel ID in `~/.config/borrowed-stars/channel.json`. Before every upload, thumbnail, caption, or playlist call, it queries `channels().list(mine=True)` and aborts if the returned channel ID does not match the pinned **Borrowed Stars** Brand Account. Uploads always default to `privacy="unlisted"` with `embeddable=True` so I can review the live YouTube Studio page (including altered/synthetic content disclosures and Test & Compare thumbnails) before making a video public.

Every publisher subcommand (`auth`, `check-channel`, `upload`, `set-privacy`, `captions`, `thumbnail`, `build-description`) runs offline in stub mode (`BORROWED_STARS_YT_STUB=1`) so the test suite exercises the full workflow without touching Google’s API or burning quota.

Where things stand today: **the channel is not live yet.** Episode 1 is scripted and validated, channel art (`800x800` avatars and `2560x1440` banners) is ready, and the renderer, mixer, B-roll capture, thumbnail generator, and stub-mode uploader all pass unit tests. Four steps remain before launch:

1. Finish porting the unhyphenated TTS respellings and `portrait_dna` bust hooks back into the main game’s cutscene exporter.

2. Run the one-time OAuth consent flow to pin the **Borrowed Stars** Brand Account in `channel.json`.

3. Render Episode 1 with `narrator_winter_baritone_slow` and the witness cast, then review the QA contact sheet and mobile thumbnails.

4. Upload the unlisted review cut, check captions and disclosure flags, and publish.

Once Episode 1 is up, I will link the channel from the `/borrowed-stars/` index.
