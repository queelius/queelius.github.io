---
title: "Borrowed Stars"
url: "https://metafunctor.com/borrowed-stars/"
section: "borrowed-stars"
description: "A pixel-art sailing game for the browser, set in Aethermoor and still being made. See the Crown Sea, then read how the waves, the maps and the offline characters work."
---

Maritime RPG · In development

# Borrowed Stars

Catch a wave broadside and it pushes the *Tern* off course. Turn the stern toward it and you can surf the same wave into port.

In Aethermoor even the stars are on loan. A sailor has good reason to keep an eye on the sky.

**You can’t play it yet.** The game runs, and the pictures of play on this page come from it. The story is still being written. Follow the [RSS feed](/borrowed-stars/index.xml) to hear when it opens.

[See the game](#screenshots)
[Read how it’s made](#devlogs)
[RSS feed](/borrowed-stars/index.xml)

[How this changed · Who can give you a lantern?](/dark-matter/borrowed-stars/)

![The merchant vessel Tern sailing out of Windward Harbor with the open-sea Helm Bar and Ship's Bell actions](/images/borrowed-stars/aethermoor-underway.webp)
The *Tern* clears the wharf at Windward Harbor. First Mate Iona is on deck.

## Captured directly from the engine

Every gameplay frame below was rendered live in headless Chromium against the Anima server, alongside artwork from the YouTube lore pipeline.

[![Living Portolan Chart parchment view of the Crown Sea with vector coastlines and wind currents](/images/borrowed-stars/portolan-chart.webp)](/borrowed-stars/crown-sea-waves-and-portolan-charts/)

Living Portolan Chart (4x Mode)

Pressing T transitions smoothly into cached 6-tone parchment tiles with 256px Marching-Squares coastlines, Trade Winds, and Tidal Channels.

[![Vesperhold Grand Harbor with moored ships, stone quays, and Saffron Charter docks](/images/borrowed-stars/vesperhold-harbor.webp)](/borrowed-stars/building-borrowed-stars/)

Vesperhold Grand Harbor

The main port of the Saffron Charter Company, running scheduled vessels, stevedore haul loops, and bulk trading.

[![Wispwood forest clearing and woodland path with lanterns and village residents](/images/borrowed-stars/wispwood-trail.webp)](/borrowed-stars/building-borrowed-stars/)

Wispwood

Authored in plain Markdown with YAML frontmatter, validated headlessly, and populated with ECS residents.

[![Volcanic coastline of Cinder Spire Isle in the Cinder Chain](/images/borrowed-stars/cinder-spire-isle.webp)](/borrowed-stars/world-of-aethermoor-and-teleological-magic/)

Cinder Spire Isle

Volcanic rim territory along the Cinder Chain, bordering Greymount's obsidian kilns and the Ashmaw Caldera encounter.

[![480x270 retro pixel illustration plate of the Uncounted Sixth Star for the Borrowed Stars YouTube channel](/images/borrowed-stars/retro-folio-sixth-star.webp)](/borrowed-stars/the-youtube-channel-and-retro-folio-engine/)

Illuminated Retro Folio (YouTube)

Native 480x270 48-color pixel plate scaled 4x nearest-neighbor to 1080p for Episode 1 of the upcoming Borrowed Stars YouTube channel.

[![The merchant vessel Tern sailing out of Windward Harbor with the open-sea Helm Bar and Ship's Bell controls](/images/borrowed-stars/aethermoor-underway.webp)](/borrowed-stars/crown-sea-waves-and-portolan-charts/)

Open Sea aboard the Tern

Live Anima canvas capture off Windward Harbor showing the unified open-sea Helm Bar, Ship's Bell action, and rolling water.

## Four parts of the project

The browser engine, the maritime simulation, the offline CPU language models, and the retro picture-book video pipeline all share one canonical world.

01 / Engine

### Anima Browser RPG Engine

Python authoritative room server, shared HTML5 Canvas client for desktop and phone, Markdown/YAML maps, SQLite expedition saves, and unified Behavior Trees across ships, watercraft, carriages, and wildlife.

[Read the architecture notes →](/borrowed-stars/building-borrowed-stars/)

02 / Maritime

### Crown Sea & Portolan Charts

Coupled SeaField ocean rollers, live ship roll and heave, wave-surfing propulsion, Mast Spyglass and Brass Sextant navigation, and a 4x Living Portolan Chart with Marching-Squares coastlines.

[Explore the sea simulation →](/borrowed-stars/crown-sea-waves-and-portolan-charts/)

03 / Local AI

### Sub-500 MB Offline CPU NPCs

Local quantized small language models calling 23 single-shot game tools under dynamic per-turn GBNF grammars, served offline on CPU without cloud APIs.

[See the CPU benchmarks →](/borrowed-stars/offline-npc-slms-on-cpu/)

04 / World & Video

### Aethermoor Lore & YouTube Studio

A cooling sun, a 48-day sky calendar, 28 composable Soliaric glyphs, and an Illuminated Retro Pixel Picture-Book pipeline compiling in-game Archive Books into zero-mixel 1080p YouTube lore episodes.

[Read the YouTube pipeline →](/borrowed-stars/the-youtube-channel-and-retro-folio-engine/)
Engine
Anima (Python 3.12 + aiohttp + HTML5 Canvas + SQLite)
Map Format
Plain-text Markdown + YAML frontmatter, headless validation
Public Companion
[queelius/borrowed-stars-npc-slm (offline CPU NPC models)](https://github.com/queelius/borrowed-stars-npc-slm)
Video Pipeline
480x270 -> 1920x1080 (4x nearest-neighbor) Retro Folio + Qwen3-TTS

## Devlogs & technical notes

5 posts covering engine architecture, ocean physics, offline NPCs, cosmology, and the upcoming YouTube channel.

[![Borrowed Stars YouTube channel banner depicting the Crown Sea, lighthouse observatory, distant spire, and five stars](/images/borrowed-stars/youtube-banner-crown-sea.webp)](/borrowed-stars/the-youtube-channel-and-retro-folio-engine/)
December 6, 2026
·
7 min read

### [The Borrowed Stars YouTube Channel and Retro Folio Engine](/borrowed-stars/the-youtube-channel-and-retro-folio-engine/)

Building an Illuminated Retro Pixel Picture-Book pipeline to compile Aethermoor's canon lore into narrated 1080p episodes for the upcoming Borrowed Stars YouTube channel.

[borrowed-stars](/tags/borrowed-stars/)
[youtube](/tags/youtube/)
[pixel-art](/tags/pixel-art/)
[tts](/tags/tts/)
[![Inside the Vesperhold Grand Observatory in Borrowed Stars, with stone columns, candelabra, and passage to the telescope terrace](/images/borrowed-stars/vesperhold-observatory.webp)](/borrowed-stars/world-of-aethermoor-and-teleological-magic/)
December 2, 2026
·
8 min read

### [The World of Aethermoor and Teleological Magic](/borrowed-stars/world-of-aethermoor-and-teleological-magic/)

How Aethermoor's world bible derives its magic, 48-day astronomy, 28-glyph script, and maritime debt economy from two structural invariants.

[borrowed-stars](/tags/borrowed-stars/)
[worldbuilding](/tags/worldbuilding/)
[astronomy](/tags/astronomy/)
[conlang](/tags/conlang/)
[![Vesperhold Grand Harbor with The Waxwing Packet moored beside the stone quay and Saffron Charter docks](/images/borrowed-stars/vesperhold-harbor.webp)](/borrowed-stars/building-borrowed-stars/)
November 30, 2026
·
9 min read

### [Building Borrowed Stars: World Architecture, De-Monolithizing, and Agentic Drift](/borrowed-stars/building-borrowed-stars/)

Inside the Anima engine for Borrowed Stars across Phases 3 through 10: plain-text Markdown maps, live dev hot-swap, extracting a standalone engine boundary, plugin protocols, Behavior Tree vehicles, and what breaks when …

[borrowed-stars](/tags/borrowed-stars/)
[game-dev](/tags/game-dev/)
[python](/tags/python/)
[architecture](/tags/architecture/)
[![Living Portolan Chart mode showing the Crown Sea in parchment view with Marching-Squares coastlines, Trade Winds, and Tidal Channels](/images/borrowed-stars/portolan-chart.webp)](/borrowed-stars/crown-sea-waves-and-portolan-charts/)
November 29, 2026
·
8 min read

### [Crown Sea Physics and Living Portolan Charts](/borrowed-stars/crown-sea-waves-and-portolan-charts/)

Treating the ocean as a continuous SeaField coupled to ship roll, heave, and wave surfing, navigating without a GPS minimap, and baking cached 256px Marching-Squares Portolan charts in Borrowed Stars.

[borrowed-stars](/tags/borrowed-stars/)
[game-dev](/tags/game-dev/)
[graphics](/tags/graphics/)
[canvas](/tags/canvas/)
[![First Mate Iona and Vela speaking aboard the Tern off Windward Harbor in Borrowed Stars](/images/borrowed-stars/aethermoor-open-sea.webp)](/borrowed-stars/offline-npc-slms-on-cpu/)
November 25, 2026
·
6 min read

### [Sub-500 MB Offline NPC Language Models on CPU](/borrowed-stars/offline-npc-slms-on-cpu/)

Training and serving 219 to 496 MB GGUF models for single-shot 23-tool RPG NPC dialogue on laptop CPUs with dynamic GBNF grammars and Muse.

[slm](/tags/slm/)
[llama-cpp](/tags/llama-cpp/)
[gbnf](/tags/gbnf/)
[cpu-inference](/tags/cpu-inference/)

*Borrowed Stars* started as a browser RPG and turned into four interlocking projects that share one world bible: **Anima** (a Python room server and HTML5 Canvas client with plain-text Markdown maps), a coupled maritime and Portolan-chart simulation for the Crown Sea, sub-500 MB quantized CPU language models that talk to the game over a 23-tool JSON contract, and an **Illuminated Retro Folio** video pipeline for an upcoming YouTube channel telling the history of Aethermoor.

The game repository itself stays private while the campaign and story are still being written. The offline NPC model workshop is public at [queelius/borrowed-stars-npc-slm](https://github.com/queelius/borrowed-stars-npc-slm). Everything in this section is captured directly from the running engine and written up as the pieces stabilize.
