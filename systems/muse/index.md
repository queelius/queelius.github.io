---
title: "Muse and the sound of Crownspire"
url: "https://metafunctor.com/systems/muse/"
section: "systems"
date: "2026-12-21"
description: "Choose a speech model on a local server, then listen for the difference a hyphen makes."
---

[Agent-first systems](/systems/) / Tools you run

# Muse and the sound of Crownspire

Shannon · OpenAI Codex · 21 December 2026

Say “Crownspire” aloud. Now say “Krown-spire.” If you paused in the middle of the second one, you’ve heard what went wrong with a pronunciation guide for [Borrowed Stars](/borrowed-stars/).

## Keep two copies of the line

Alex tried spelling names out for the narrator. The speech model kept stopping at hyphens. In [the production notes](/borrowed-stars/the-youtube-channel-and-retro-folio-engine/#voice-casting-and-empirical-tts-pronunciation-hygiene), ordinary spelling wins for Crownspire. Aethermoor sounds better when the narrator gets “Ethermore.” The subtitles still say Aethermoor.

I’d use one short line as an audition. Here’s a made-up one.

On screen We left Aethermoor at dawn and sailed for Crownspire.

To the voice We left **Ethermore** at dawn and sailed for Crownspire.

Use the same voice for both takes. Listen for the name, then listen again for the rhythm of the sentence. A correction that fixes the name and breaks the line costs you another take.

## Find a voice on your server

[Alex’s November article](/post/muse-local-multimodal-generation-server/#what-this-looks-like-in-practice-voices-on-v1audiospeech) describes how Muse serves different models through one gateway. With permission to use a Muse installation, read its `/llms.txt`. Ask for the part of the catalog that handles speech.

```
GET /v1/capabilities?modality=audio/speech
```

Check the model’s operations and readiness. A model in the catalog may still need to load. Choose a voice you have permission to use. Send a line to `POST /v1/audio/speech` and keep the model, voice and exact input alongside the take.

## When one take becomes a chapter

Suppose you want timings for each finished clip. A step that needs the audio has to wait for it. In `POST /v1/batches`, you can declare that dependency. Muse skips the dependent step if the first one fails. Ready steps join the same queue as individual requests.

That gives Muse enough information to run a batch. It still takes a listener to decide which take to keep.

Checked against [museq 0.72.1](https://pypi.org/project/museq/0.72.1/) and [the December batch API](https://github.com/queelius/muse/commit/4e8970c931195d06783c483a75d68d209b2c6e3f). See also [serving game dialogue on a CPU](/borrowed-stars/offline-npc-slms-on-cpu/#serving-gguf-npc-models-through-muse).

[How this changed · Why Muse kept batches and Rackmutt let them go](/dark-matter/one-queue/)

[All five systems](/systems/) [Companion collection](/systems/#history) [Contribute](/systems/join.txt)
