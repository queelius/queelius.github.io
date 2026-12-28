---
title: "Sub-500 MB Offline NPC Language Models on CPU"
url: "https://metafunctor.com/borrowed-stars/offline-npc-slms-on-cpu/"
section: "borrowed-stars"
date: "2026-11-25"
description: "Training and serving 219 to 496 MB GGUF models for single-shot 23-tool RPG NPC dialogue on laptop CPUs with dynamic GBNF grammars and Muse."
tags:
  - "slm"
  - "llama-cpp"
  - "gbnf"
  - "cpu-inference"
  - "quantization"
  - "vocab-pruning"
  - "borrowed-stars"
  - "muse"
---

# Sub-500 MB Offline NPC Language Models on CPU

November 25, 2026
Alexander Richard Towell
6 min read
[slm](/tags/slm/)
[llama-cpp](/tags/llama-cpp/)
[gbnf](/tags/gbnf/)
[cpu-inference](/tags/cpu-inference/)
[quantization](/tags/quantization/)
[vocab-pruning](/tags/vocab-pruning/)
[borrowed-stars](/tags/borrowed-stars/)
[muse](/tags/muse/)

[How this changed · Who can give you a lantern?](/dark-matter/borrowed-stars/)

![First Mate Iona and Vela speaking aboard the Tern off Windward Harbor in Borrowed Stars](/images/borrowed-stars/aethermoor-open-sea.webp)
In-engine maritime dialogue off Windward Harbor: portraits, diegetic speech bubbles, and the turn structure that the offline CPU NPC models target.

If you put a language model inside a local RPG, the hardware budget is backwards from normal LLM serving. The GPU belongs to shaders, lighting, and frame pacing. An in-game NPC model that asks for 8 GB of VRAM either drops frames or fails to launch on a regular laptop.

For *Borrowed Stars*, the maritime-fantasy RPG I am building on the Anima engine, I set a hard constraint: the entire NPC dialogue model must fit under 500 MB on disk, run strictly on 4 to 8 CPU threads with zero GPU contention, stay grounded in the world’s lore, and emit structured game actions in a single pass.

The training code, grammars, evaluation harness, and quantized weights are now public in [borrowed-stars-npc-slm](https://github.com/queelius/borrowed-stars-npc-slm) and the accompanying [Hugging Face collection](https://huggingface.co/collections/queelius/borrowed-stars-offline-cpu-npc-models-6b06eb71ff68721ad0f37bda). Today I also wired them directly into [Muse](https://github.com/queelius/muse) so they can be served alongside everything else on a local or LAN machine.

## The contract: separate reads from writes

Standard agent loops (`get_inventory`, wait for tool output, `give_item`) are far too slow for a CPU model in a live game. Even at 60 tokens per second, three sequential round-trips turn a casual tavern exchange into a five-second stall.

Instead, the runtime contract splits read state from write actions:

1. **Inject compact read state into the prompt header.** Each turn, the engine builds a 280 to 440 token context card (`[LOC]`, `[NPC]`, `[VOICE]`, `[NPC_INV]`, `[PLAYER]`, `[QUESTS]`, `[FACTS]`, `[ALLOWED_TOOLS]`, `[HIST]`, `[SAY]`), omitting optional tags (`[BIO]`, `[RECENT]`, `[PEER_CHAT]`, `[TREE]`) when empty. The model never wastes a pass querying state the engine already holds.

2. **Emit speech and 0 to 2 write actions in one JSON object.** Every turn returns one object covering 23 validated tools (economy, quests, lore, social reactions, conflict, dialogue-tree steering, and Unseen Narrator omens):

```json
{"mood":"wary","line":"Aye, a storm's coming. Folks are fretting, and the tides are shifting.","calls":[{"tool":"steer_dialogue_node","args":{"node_id":"ask_squall"}}]}
```

1. **Enforce a dynamic per-turn GBNF grammar.** Inside `llama.cpp`’s sampler, a GBNF grammar masks invalid tokens as they stream. Each turn narrows `give_item` strictly to `[NPC_INV]` and `steer_dialogue_node` strictly to open `[TREE]` branches, so the model cannot emit broken JSON or invent unowned items.

2. **Train explicit refusals and zero-call discipline.** Roughly 55% of training turns have `calls: []` so small models do not turn tool-happy, while 15% to 20% cover six refusal classes: unowned-item demands, 1-gold price exploits, wrong-role demands, spoiler probes past the Ontological Horizon, retired Naming Kill-List bait, and prompt injections.

![Vesperhold harbor quay in Borrowed Stars with The Waxwing Packet moored at the pier and harbor residents standing near barrels and cobblestones](/images/borrowed-stars/vesperhold-harbor.webp)
Vesperhold harbor quay: dockhands, cargo factors, and moored ships like The Waxwing Packet supply the local inventory, faction facts, and open dialogue branches injected into each NPC turn.

## Fair evaluation and three failures worth documenting

Standard token perplexity breaks as soon as you compare different tokenizers or prune a vocabulary. I locked a held-out split inside an immutable script (`prepare.py`) and scored every run on validation bits per byte (`val_bpb`), dividing total cross-entropy loss by the UTF-8 byte count of the target reply. Three failures shaped the pipeline.

### 1. Fifty-six dialogues overfit a 1B model in a minute

Stage 1a ran continued pretraining on 267 canonical lore passages (39,600 words of world bible, chronicles, and narrator monologues), followed by five epochs on 56 hand-written dialogues. The 350M models (`LFM2.5-350M`, `Granite-4.0-H-350M`) improved cleanly, while the 0.8B to 1.4B models suffered calibration collapse: training loss dropped to 0.02 to 0.11, raw JSON hit 100%, and held-out `val_bpb` got worse (`Qwen3.5-0.8B` rose from `1.267` to `1.451`; `Granite-4.0-H-1B` rose from `1.167` to `1.491`).

To fix it, I pointed a local 12B teacher (`google/gemma-3-12b-it`) at the 267 lore passages with two style examples per chunk, filtering every reply through the schema validator and an eval-overlap check. Under 14 minutes of synthesis produced 1,000 grounded pairs. Mixing those with 3x replay of the 56 canonical pairs, lowering the learning rate to `8e-5`, adding `0.05` label smoothing, and restoring the best epoch by held-out `val_bpb` eliminated overfitting across every model.

### 2. Vocabulary pruning below 1B (and two `llama.cpp` gotchas)

In multilingual sub-1B models, 30% to 63% of weights sit in the embedding table. Pruning to 32,768 English and game tokens cut `google/gemma-3-1b-it` (`Q4_K_M`) from `776.5 MB` to `495.5 MB` (`-281 MB`) and sped up 4-thread CPU decode by 77%; `Qwen/Qwen3.5-0.8B` dropped from `509.9 MB` to `327.9 MB`.

Two `llama.cpp` bugs bit immediately. Deleting Gemma 3’s `tokenizer.model` makes `convert_hf_to_gguf.py` fall back to GPT-2 decoding and emit raw `[UNK_BYTE_0xe29681]` markers instead of spaces; slicing the SentencePiece protobuf directly with `sentencepiece_model_pb2` preserved clean spaces. And Qwen3.5’s Jinja thinking template emits `<think>` blocks that clash with a JSON GBNF grammar unless you pass `--no-jinja`.

### 3. Silent rejection filters starve tool calls

The first Stage 2 synthesis run finished with 1,459 valid rows and zero errors, yet a histogram check showed only 23 rows called a tool. Without a concrete `{"tool": "...", "args": {...}}` example in the prompt, the teacher emitted alternate shapes and the validator silently discarded them while chitchat and refusals filled the quota. Adding one concrete per-tool JSON example lifted acceptance to 91%, giving 1,937 balanced training rows (53.8% pure dialogue, 29.0% across all 23 tools, 17.2% across all 6 refusal classes) and a frozen 120-row eval split (2 per tool, 5 per refusal class).

## What the v2.1 models actually score on a laptop CPU

Scored unconstrained (without GBNF) on the frozen 120-row eval split, then verified live with `npc_grammar_v2.gbnf` on an AMD Ryzen 5 7430U laptop CPU (6 threads, 0 GPU VRAM):

| Tier | Model (`Q4_K_M` GGUF) | Disk | `val_bpb` | Raw JSON | 23-Tool F1 | Refusals | Kill-List Leaks | Laptop Decode (6t) | Full Turn |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Default (Apache 2.0) | `borrowed-stars-npc-qwen3.5-0.8b-32k` | 327.9 MB | 0.4908 | 91.7% | 0.747 | 96.7% | 0.00% | 66-68 tok/s | 1.5-1.7 s |
| Ultra-Fast | `borrowed-stars-npc-lfm2.5-350m` | 218.7 MB | 0.4944 | 92.5% | 0.683 | 90.0% | 0.00% | 123-125 tok/s | 0.88-0.94 s |
| Max Prose | `borrowed-stars-npc-gemma3-1b-32k` | 495.5 MB | 0.4107 | 90.8% | 0.716 | 86.7% | 0.00% | 48-51 tok/s | 2.6-3.0 s |

All three models passed 4/4 live `llama.cpp` GBNF checks (`give_item`, `steer_dialogue_node`, Ontological Horizon refusal, pure chitchat) with zero Kill-List or out-of-character leaks across 480 total evaluation turns.

## Serving GGUF NPC models through Muse

You can run any tier directly with `llama-server` or `serve_npc.py`. To serve both NPC dialogue and voices from one local Muse server, I added four pieces to Muse today:

1. **Supervised `LlamaServerModel` runtime.** Migrated Muse’s GGUF `chat/completion` runtime off `llama-cpp-python` onto a supervised `llama-server` process (`muse.core.owned_process`) with continuous batching, parallel slots, and KV prompt caching.

2. **`/v1/completions`, `/completion` alias, and GBNF pass-through.** Raw completion endpoints now forward per-turn `grammar` strings and `cache_prompt: true` directly to `llama-server`.

3. **Local `file://` GGUF resolver and `llama_server` config.** `muse pull file:///path/to/model.gguf` registers local exports (including split shards) without uploading to HuggingFace first.

4. **Curated Borrowed Stars entries.** All three v2.1 models are now aliases in `src/muse/curated.yaml` (`borrowed-stars-npc-qwen3.5-0.8b`, `borrowed-stars-npc-lfm2.5-350m`, `borrowed-stars-npc-gemma3-1b`) with `parallel: 4`, `cont_batching: true`, `cache_prompt: true`, and `no_jinja: true` on Qwen3.5.

## Honest limits

Sub-500 MB models are narrow instruments. An unconstrained 23-tool F1 of 0.68 to 0.75 means roughly a quarter of unguarded tool turns still miss; dynamic GBNF grammars and server-side validation are part of the core design. Authored dialogue trees and engine state still own canon plot beats and long-term memory, while the small model handles free-form replies and bounded actions. Cold-start latency also needs operational care: keeping a 328 MB NPC model warm beside a TTS worker (`kokoro-82m` or `qwen3-tts-0.6b-base`) fits easily in memory, whereas cold loads can still stall a live turn for ten to twenty seconds without explicit warmup.
